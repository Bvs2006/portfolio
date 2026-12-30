import React, { useState } from "react";

const SLUG_MAP: Record<string, string> = {
  "c++": "cplusplus",
  java: "openjdk",
  python: "python",
  javascript: "javascript",
  typescript: "typescript",
  react: "react",
  "react 19": "react",
  "next.js": "nextdotjs",
  "tailwind css": "tailwindcss",
  fastapi: "fastapi",
  mysql: "mysql",
  mongodb: "mongodb",
  postgresql: "postgresql",
  sqlite: "sqlite",
  supabase: "supabase",
  git: "git",
  github: "github",
  linux: "linux",
  vercel: "vercel",
  ollama: "ollama",
  "gemini api": "googlegemini",
  gemini: "googlegemini",
  sqlalchemy: "sqlalchemy",
  playwright: "playwright",
};

export default function SkillIcon({
  name,
  size = "sm",
}: {
  name: string;
  size?: "sm" | "md";
}) {
  const [failed, setFailed] = useState(false);
  const slug = SLUG_MAP[name.toLowerCase().trim()];
  const sizeClass = size === "md" ? "h-6 w-6" : "h-3.5 w-3.5";

  if (slug && !failed) {
    return (
      <img
        src={`https://cdn.simpleicons.org/${slug}`}
        alt=""
        aria-hidden="true"
        className={`${sizeClass} shrink-0 object-contain`}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${sizeClass} shrink-0 text-zinc-800`}
      aria-hidden="true"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
