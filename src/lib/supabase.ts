import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || "";
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || "";

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

export interface CloudFetchResult<T> {
  ok: boolean;
  data: T | null;
  updatedAt?: string;
}

export async function fetchFromSupabase<T>(key: string): Promise<CloudFetchResult<T>> {
  if (!supabase) {
    return { ok: false, data: null };
  }

  try {
    const { data, error } = await supabase
      .from("portfolio_content")
      .select("data, updated_at")
      .eq("key", key)
      .maybeSingle();

    if (error) {
      return { ok: false, data: null };
    }

    if (!data || data.data === null || data.data === undefined) {
      return { ok: true, data: null };
    }

    return {
      ok: true,
      data: data.data as T,
      updatedAt: typeof data.updated_at === "string" ? data.updated_at : undefined,
    };
  } catch {
    return { ok: false, data: null };
  }
}

export async function getFromSupabase<T>(key: string, fallback: T): Promise<T> {
  const res = await fetchFromSupabase<T>(key);
  if (!res.ok || res.data === null) {
    return fallback;
  }
  if (typeof fallback === "object" && fallback !== null && !Array.isArray(fallback)) {
    return { ...fallback, ...res.data };
  }
  return res.data;
}

export async function saveToSupabase<T>(key: string, data: T): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  try {
    const { error } = await supabase
      .from("portfolio_content")
      .upsert(
        { key, data, updated_at: new Date().toISOString() },
        { onConflict: "key" }
      );

    if (error) {
      console.warn("Supabase upsert error:", error);
      return false;
    }
    return true;
  } catch (err) {
    console.warn("Supabase save exception:", err);
    return false;
  }
}
