import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://zmlbijflvrukttlrfhlo.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InptbGJpamZsdnJ1a3R0bHJmaGxvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUzODg1NzEsImV4cCI6MjEwMDk2NDU3MX0.YXMDV-vgBL37ZDCitUBqxVcv5uR-1HFCV7FP-kInbA0";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface CloudFetchResult<T> {
  ok: boolean;
  data: T | null;
  updatedAt?: string;
}

export async function fetchFromSupabase<T>(key: string): Promise<CloudFetchResult<T>> {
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
