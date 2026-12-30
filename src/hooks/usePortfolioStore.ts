import { useSyncExternalStore } from "react";
import { supabase, fetchFromSupabase, saveToSupabase } from "../lib/supabase";

export interface ProjectItem {
  id: string;
  name: string;
  tag: string;
  desc: string;
  details?: string;
  year?: string;
  role?: string;
  problem?: string;
  architecture?: string;
  impact?: string;
  stack: string[];
  accent: string;
  img: string;
  alt: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface CertItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  icon: string;
  color: string;
  bg: string;
  credentialUrl?: string;
  imageUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  status: "Completed" | "Current" | "Upcoming";
  type: string;
  accent: string;
  badge?: string;
  certificateUrl?: string;
  highlights: string[];
  skills: string[];
}

export interface CompetitiveStats {
  totalSolved: number;
  leetcode: {
    handle: string;
    solved: number;
    rating: number;
    ranking: number;
    easy: number;
    medium: number;
    hard: number;
  };
  codechef: {
    handle: string;
    solved: number;
    rating: number;
    stars: string;
  };
  codeforces: {
    handle: string;
    rating: number;
    maxRating: number;
    rank: string;
  };
  hackerrank: {
    handle: string;
    solved: number;
    badges: string;
  };
  geeksforgeeks: {
    handle: string;
    solved: number;
    score: number;
  };
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  bio1: string;
  bio2: string;
  cgpa: string;
  problemsCount: string;
  projectsCount: string;
  university: string;
  degree: string;
  class12: string;
  class12Score: string;
  email: string;
  github: string;
  linkedin: string;
  leetcode: string;
  codechef: string;
  codeforces: string;
  hackerrank: string;
  geeksforgeeks: string;
  resumeUrl: string;
}

export const DEFAULT_PERSONAL_INFO: PersonalInfo = {
  name: "Venkata Srujith Bellamkonda",
  title: "AI/ML Engineer & Full-Stack Developer",
  tagline: "LLM Applications & Web Development — building intelligent AI systems, multi-agent workflows, and scalable full-stack products.",
  bio1: "I'm Venkata Srujith, a B.Tech AI & Machine Learning student at Aditya University (2024–2028, CGPA 8.36). I design and ship end-to-end LLM applications, human-in-the-loop automation platforms, and full-stack web software.",
  bio2: "Full Stack Development Intern at Technical Hub Pvt. Ltd., Red Hat Certified System Administrator (RHCSA), GSSoC 2026 open-source contributor, and competitive programmer with 678+ problems solved.",
  cgpa: "8.36",
  problemsCount: "678",
  projectsCount: "3",
  university: "Aditya University, Surampalem, Andhra Pradesh",
  degree: "B.Tech in AI & Machine Learning · 2024–2028",
  class12: "Narayana Jr. College · 95.8%",
  class12Score: "95.8%",
  email: "venkatasrujithb@gmail.com",
  github: "https://github.com/Bvs2006",
  linkedin: "https://linkedin.com/in/venkata-srujith-bellamkonda-b78626336/",
  leetcode: "https://leetcode.com/srujithcoder",
  codechef: "https://www.codechef.com/users/bvs_coder",
  codeforces: "https://codeforces.com/profile/Bvs2006",
  hackerrank: "https://www.hackerrank.com/profile/srujith7780",
  geeksforgeeks: "https://www.geeksforgeeks.org/user/bvs2006/",
  resumeUrl: "https://drive.google.com/file/d/1ITMHEsw86COx9uJPtebgvMyxu5ghxxpw/view?usp=sharing",
};

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Full Stack Development Intern",
    company: "Technical Hub Pvt. Ltd.",
    location: "On-site, Andhra Pradesh",
    period: "May 2026 – June 2026",
    status: "Completed",
    type: "Internship",
    accent: "#111827",
    badge: "Internship Certificate",
    certificateUrl: "https://drive.google.com/file/d/1UUJQKefSqmOE-Xf9zrJSkEwsOdq3XU3G/view?usp=drive_link",
    highlights: [
      "Developed and maintained full-stack web applications using Next.js, TypeScript, and PostgreSQL.",
      "Collaborated with mentors and senior developers to deliver production-ready features and UI components using Agile workflows.",
      "Applied Git/GitHub for version control, code reviews, and collaborative development.",
      "Integrated AI-powered APIs and tools (Claude, Gemini) to improve user experience and developer productivity.",
    ],
    skills: ["Next.js", "TypeScript", "PostgreSQL", "Claude", "Gemini", "Git & GitHub", "Agile"],
  },
];

export const DEFAULT_COMPETITIVE_STATS: CompetitiveStats = {
  totalSolved: 678,
  leetcode: {
    handle: "srujithcoder",
    solved: 364,
    rating: 1412,
    ranking: 372561,
    easy: 231,
    medium: 129,
    hard: 4,
  },
  codechef: {
    handle: "bvs_coder",
    solved: 208,
    rating: 1247,
    stars: "1★ / Div 4",
  },
  codeforces: {
    handle: "Bvs2006",
    rating: 1240,
    maxRating: 1240,
    rank: "Pupil",
  },
  hackerrank: {
    handle: "srujith7780",
    solved: 48,
    badges: "5 Badges (Problem Solving Gold ★, 3★ Java, 3★ SQL, 3★ C)",
  },
  geeksforgeeks: {
    handle: "bvs2006",
    solved: 58,
    score: 162,
  },
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    name: "TORUS AI",
    tag: "AI Platform · 2026",
    year: "2026",
    role: "Team Lead (6-member team)",
    desc: "AI-Powered Project Planning Platform turning a user's idea into complete project architecture, tech stack recommendations, and step-by-step build guidance.",
    details: "Built an end-to-end AI platform that turns a user's idea into a complete project architecture, technology stack recommendations, and step-by-step development guidance with AI-generated prompts. Integrated SearXNG for real-time research and deployed on Vercel with a Supabase backend. Led a 6-member team and shipped a live product during a 7-day hackathon (Project Space 2026).",
    problem: "Developers and students spend hours piecing together architectures, choosing compatible tech stacks, and writing initial build prompts before writing a single line of code.",
    architecture: "Combined Groq & Gemini APIs for fast structured reasoning with SearXNG real-time web research, backed by Supabase persistence and deployed on Vercel.",
    impact: "Shipped a live production app in 7 days across 160+ competing teams (900+ students) at Technical Hub Project Space 2026, cutting early-stage project planning time.",
    stack: ["Groq", "Gemini API", "SearXNG", "Supabase", "Vercel"],
    accent: "#6366f1",
    img: "/projects/torus-ai.jpg",
    alt: "TORUS AI live web application screenshot",
    demoUrl: "https://torusai.vercel.app",
    githubUrl: "https://github.com/Bvs2006/TorusAi",
  },
  {
    id: "proj-2",
    name: "WhistleCode",
    tag: "AI Automation · 2026",
    year: "2026",
    role: "Creator & Full-Stack Architect",
    desc: "Human-in-the-Loop AI Automation Platform turning demonstrations or prompts into editable, structured workflows with domain whitelisting and HMAC-signed approvals.",
    details: "Built a privacy-first automation platform that turns demonstrations or prompts into editable, structured workflows. Enforced domain whitelisting, risk assessment, and HMAC-signed plan approval before execution, with a step-by-step state machine supporting pause, confirmation, and safe-stop controls.",
    problem: "Autonomous browser agents often execute unverified actions on arbitrary sites, creating security risks and brittle, opaque automation runs.",
    architecture: "React 19 + TypeScript UI paired with a FastAPI & Playwright backend, SQLite state, multi-provider LLM support (Gemini, Groq, Ollama), domain whitelisting, and HMAC-signed plan approval before execution.",
    impact: "Delivered a deterministic, inspectable state machine with pause, confirmation, and safe-stop controls for privacy-first workflow automation.",
    stack: ["React 19", "TypeScript", "FastAPI", "Playwright", "SQLite", "Gemini", "Groq", "Ollama"],
    accent: "#ea580c",
    img: "/projects/whistlecode.jpg",
    alt: "WhistleCode human-in-the-loop AI automation platform screenshot",
    githubUrl: "https://github.com/Bvs2006/Whistlecode",
  },
  {
    id: "proj-3",
    name: "MarketPilot AI",
    tag: "Multi-Agent · 2026",
    year: "2026",
    role: "AI Agent Engineer",
    desc: "Telegram Business Operations Agent powered by a LangGraph supervisor routing requests to 10 specialist nodes across inventory, pricing, and marketing.",
    details: "Built a LangGraph supervisor that routes requests to 10 specialist nodes including inventory, pricing, and marketing. Supported English, Telugu, and Hindi with confirmation prompts before destructive actions.",
    problem: "Small business operators need instant inventory, pricing, and marketing assistance inside familiar chat apps across regional languages without risking accidental data changes.",
    architecture: "Python + LangGraph supervisor orchestrating 10 specialist nodes over FastAPI, SQLAlchemy, SQLite, Groq inference, and Telegram Bot API with safety confirmation prompts.",
    impact: "Enabled multilingual business operations in English, Telugu, and Hindi with guardrails before destructive database mutations.",
    stack: ["Python", "LangGraph", "Groq", "FastAPI", "SQLAlchemy", "SQLite", "Telegram Bot API"],
    accent: "#0d9488",
    img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=520&fit=crop&auto=format",
    alt: "MarketPilot AI Telegram multi-agent system",
    githubUrl: "https://github.com/Bvs2006/Markpilot_Agent",
  },
];

export const DEFAULT_CERTS: CertItem[] = [
  {
    id: "cert-1",
    name: "Red Hat Certified System Administrator (RHCSA)",
    issuer: "Red Hat",
    year: "2025",
    icon: "🎓",
    color: "#ef4444",
    bg: "rgba(239, 68, 68, 0.1)",
    credentialUrl: "https://drive.google.com/file/d/152ho30DtqUs98QjWnENezQXwGLuqpasi/view?usp=drive_link",
    imageUrl: "/certificates/rhcsa.png",
  },
  {
    id: "cert-2",
    name: "AI Agents Fundamentals",
    issuer: "Hugging Face",
    year: "2026",
    icon: "🤖",
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.1)",
    credentialUrl: "https://drive.google.com/file/d/1yuL3hh9dKnhxxR4HOxb7Ggz7Js1YjsKL/view?usp=sharing",
    imageUrl: "/certificates/ai-agents.png",
  },
  {
    id: "cert-3",
    name: "Claude Code & AI Development Workflow Certifications",
    issuer: "Anthropic / Technical Hub",
    year: "2026",
    icon: "⚡",
    color: "#ea580c",
    bg: "rgba(234, 88, 12, 0.1)",
  },
  {
    id: "cert-4",
    name: "Cambridge English Empower B2 Level",
    issuer: "Cambridge Assessment",
    year: "2025",
    icon: "🌐",
    color: "#2563eb",
    bg: "rgba(37, 99, 235, 0.1)",
    credentialUrl: "https://drive.google.com/file/d/16K4DKXfQj0-xoy5y1exJv6nS0BeL6Qgt/view?usp=drive_link",
    imageUrl: "/certificates/cambridge.png",
  },
  {
    id: "cert-5",
    name: "Power Platform Fundamentals",
    issuer: "Microsoft",
    year: "2024",
    icon: "🧩",
    color: "#7c3aed",
    bg: "rgba(124, 58, 237, 0.1)",
    credentialUrl: "https://drive.google.com/file/d/1cidJuev96rSaAjZrLq7DWusSxM5spchy/view?usp=drive_link",
    imageUrl: "/certificates/power-platform.png",
  },
  {
    id: "cert-6",
    name: "Microsoft Office Specialist: Excel 2019 Associate",
    issuer: "Microsoft",
    year: "2024",
    icon: "📊",
    color: "#0284c7",
    bg: "rgba(2, 132, 199, 0.1)",
    credentialUrl: "https://drive.google.com/file/d/17jVhh2krvYE3NRebFWsJkAQVo_4AS77M/view?usp=drive_link",
    imageUrl: "/certificates/excel.png",
  },
];

export const DEFAULT_SKILLS: Record<string, string[]> = {
  Languages: ["C++", "Java", "Python", "JavaScript", "TypeScript"],
  Web: ["React", "Next.js", "Tailwind CSS", "FastAPI", "REST APIs"],
  Databases: ["MySQL", "MongoDB", "PostgreSQL", "SQLite", "Supabase"],
  AI: ["LLM API Integration", "Prompt Engineering", "LangGraph", "Gemini API", "Groq", "Ollama"],
  Tools: ["Git", "GitHub", "Linux", "Vercel", "Playwright", "SQLAlchemy"],
};

export const STORAGE_KEYS = {
  PERSONAL: "personal_info",
  PROJECTS: "projects_data",
  EXPERIENCES: "experience_data",
  CERTS: "certs_data",
  SKILLS: "skills_data",
  COMPETITIVE: "competitive_data",
};

export interface PortfolioState {
  personalInfo: PersonalInfo;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  certs: CertItem[];
  skills: Record<string, string[]>;
  competitiveStats: CompetitiveStats;
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(`portfolio_${key}_v14`);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved);
    if (typeof fallback === "object" && fallback !== null && !Array.isArray(fallback)) {
      return { ...fallback, ...parsed };
    }
    if (Array.isArray(fallback)) {
      return (Array.isArray(parsed) ? parsed : fallback) as unknown as T;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, val: T): void {
  try {
    localStorage.setItem(`portfolio_${key}_v14`, JSON.stringify(val));
  } catch {
    // ignore
  }
}

const DIRTY_STORAGE_KEY = "portfolio_dirty_keys_v14";

function getDirtyKeys(): Set<string> {
  try {
    const raw = localStorage.getItem(DIRTY_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr) : new Set();
  } catch {
    return new Set();
  }
}

function markKeyDirty(key: string): void {
  try {
    const dirty = getDirtyKeys();
    dirty.add(key);
    localStorage.setItem(DIRTY_STORAGE_KEY, JSON.stringify([...dirty]));
  } catch {
    // ignore
  }
}

function clearKeyDirty(key: string): void {
  try {
    const dirty = getDirtyKeys();
    if (dirty.delete(key)) {
      localStorage.setItem(DIRTY_STORAGE_KEY, JSON.stringify([...dirty]));
    }
  } catch {
    // ignore
  }
}

async function saveToDiskApi<T>(key: string, data: T): Promise<boolean> {
  try {
    const res = await fetch("/__portfolio-api/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, data }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function loadFromDiskApi(): Promise<Record<string, unknown> | null> {
  for (const url of ["/__portfolio-api/load", "/portfolio-data.json"]) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json && typeof json === "object") {
          return json as Record<string, unknown>;
        }
      }
    } catch {
      // try next source
    }
  }
  return null;
}

function applyRecordToState(
  record: Record<string, unknown>,
  skipKeys: Set<string> = new Set()
): void {
  const updated: Partial<PortfolioState> = {};

  if (!skipKeys.has(STORAGE_KEYS.PERSONAL) && record[STORAGE_KEYS.PERSONAL]) {
    updated.personalInfo = {
      ...DEFAULT_PERSONAL_INFO,
      ...(record[STORAGE_KEYS.PERSONAL] as Partial<PersonalInfo>),
    };
    writeLocal(STORAGE_KEYS.PERSONAL, updated.personalInfo);
  }
  if (!skipKeys.has(STORAGE_KEYS.PROJECTS) && Array.isArray(record[STORAGE_KEYS.PROJECTS])) {
    updated.projects = record[STORAGE_KEYS.PROJECTS] as ProjectItem[];
    writeLocal(STORAGE_KEYS.PROJECTS, updated.projects);
  }
  if (!skipKeys.has(STORAGE_KEYS.EXPERIENCES) && Array.isArray(record[STORAGE_KEYS.EXPERIENCES])) {
    updated.experiences = record[STORAGE_KEYS.EXPERIENCES] as ExperienceItem[];
    writeLocal(STORAGE_KEYS.EXPERIENCES, updated.experiences);
  }
  if (!skipKeys.has(STORAGE_KEYS.CERTS) && Array.isArray(record[STORAGE_KEYS.CERTS])) {
    updated.certs = record[STORAGE_KEYS.CERTS] as CertItem[];
    writeLocal(STORAGE_KEYS.CERTS, updated.certs);
  }
  if (
    !skipKeys.has(STORAGE_KEYS.SKILLS) &&
    record[STORAGE_KEYS.SKILLS] &&
    typeof record[STORAGE_KEYS.SKILLS] === "object"
  ) {
    updated.skills = {
      ...DEFAULT_SKILLS,
      ...(record[STORAGE_KEYS.SKILLS] as Record<string, string[]>),
    };
    writeLocal(STORAGE_KEYS.SKILLS, updated.skills);
  }
  if (!skipKeys.has(STORAGE_KEYS.COMPETITIVE) && record[STORAGE_KEYS.COMPETITIVE]) {
    updated.competitiveStats = {
      ...DEFAULT_COMPETITIVE_STATS,
      ...(record[STORAGE_KEYS.COMPETITIVE] as Partial<CompetitiveStats>),
    };
    writeLocal(STORAGE_KEYS.COMPETITIVE, updated.competitiveStats);
  }

  if (Object.keys(updated).length > 0) {
    updateGlobalState(updated);
  }
}

function persistKey<K extends keyof PortfolioState>(
  storageKey: string,
  stateField: K,
  value: PortfolioState[K]
): void {
  writeLocal(storageKey, value);
  markKeyDirty(storageKey);
  updateGlobalState({ [stateField]: value } as Partial<PortfolioState>);
  Promise.all([saveToDiskApi(storageKey, value), saveToSupabase(storageKey, value)]).then(
    ([diskOk, cloudOk]) => {
      if (diskOk || cloudOk) clearKeyDirty(storageKey);
    }
  );
}

// ── Singleton Global Store ───────────────────────────────────────────────────
let globalState: PortfolioState = {
  personalInfo: readLocal(STORAGE_KEYS.PERSONAL, DEFAULT_PERSONAL_INFO),
  projects: readLocal(STORAGE_KEYS.PROJECTS, DEFAULT_PROJECTS),
  experiences: readLocal(STORAGE_KEYS.EXPERIENCES, DEFAULT_EXPERIENCES),
  certs: readLocal(STORAGE_KEYS.CERTS, DEFAULT_CERTS),
  skills: readLocal(STORAGE_KEYS.SKILLS, DEFAULT_SKILLS),
  competitiveStats: readLocal(STORAGE_KEYS.COMPETITIVE, DEFAULT_COMPETITIVE_STATS),
};

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function updateGlobalState(partial: Partial<PortfolioState>) {
  globalState = { ...globalState, ...partial };
  notify();
}

let hasInitializedCloud = false;

function initCloudSync() {
  if (hasInitializedCloud) return;
  hasInitializedCloud = true;

  const syncFromDisk = () => {
    const dirtyKeys = getDirtyKeys();
    loadFromDiskApi().then((diskRecord) => {
      if (diskRecord) {
        applyRecordToState(diskRecord, dirtyKeys);
      }
    });
  };

  syncFromDisk();

  const dirtyKeys = getDirtyKeys();
  const pushDirty = (key: string, val: unknown) => {
    Promise.all([saveToDiskApi(key, val), saveToSupabase(key, val)]).then(([diskOk, cloudOk]) => {
      if (diskOk || cloudOk) clearKeyDirty(key);
    });
  };

  // Initial load from Supabase (only apply non-null cloud rows for non-dirty keys)
  Promise.all([
    fetchFromSupabase<PersonalInfo>(STORAGE_KEYS.PERSONAL),
    fetchFromSupabase<ProjectItem[]>(STORAGE_KEYS.PROJECTS),
    fetchFromSupabase<ExperienceItem[]>(STORAGE_KEYS.EXPERIENCES),
    fetchFromSupabase<CertItem[]>(STORAGE_KEYS.CERTS),
    fetchFromSupabase<Record<string, string[]>>(STORAGE_KEYS.SKILLS),
    fetchFromSupabase<CompetitiveStats>(STORAGE_KEYS.COMPETITIVE),
  ])
    .then(([cloudPersonal, cloudProjects, cloudExperiences, cloudCerts, cloudSkills, cloudCompetitive]) => {
      const updated: Partial<PortfolioState> = {};

      if (dirtyKeys.has(STORAGE_KEYS.PERSONAL)) {
        pushDirty(STORAGE_KEYS.PERSONAL, globalState.personalInfo);
      } else if (cloudPersonal.ok && cloudPersonal.data) {
        const merged = { ...DEFAULT_PERSONAL_INFO, ...cloudPersonal.data };
        if (merged.cgpa === "8.87") merged.cgpa = "8.36";
        if (merged.bio1?.includes("8.87")) merged.bio1 = merged.bio1.replace(/8\.87/g, "8.36");
        updated.personalInfo = merged;
        writeLocal(STORAGE_KEYS.PERSONAL, updated.personalInfo);
      }

      if (dirtyKeys.has(STORAGE_KEYS.PROJECTS)) {
        pushDirty(STORAGE_KEYS.PROJECTS, globalState.projects);
      } else if (cloudProjects.ok && Array.isArray(cloudProjects.data)) {
        updated.projects = cloudProjects.data;
        writeLocal(STORAGE_KEYS.PROJECTS, cloudProjects.data);
      }

      if (dirtyKeys.has(STORAGE_KEYS.EXPERIENCES)) {
        pushDirty(STORAGE_KEYS.EXPERIENCES, globalState.experiences);
      } else if (cloudExperiences.ok && Array.isArray(cloudExperiences.data)) {
        updated.experiences = cloudExperiences.data;
        writeLocal(STORAGE_KEYS.EXPERIENCES, cloudExperiences.data);
      }

      if (dirtyKeys.has(STORAGE_KEYS.CERTS)) {
        pushDirty(STORAGE_KEYS.CERTS, globalState.certs);
      } else if (cloudCerts.ok && Array.isArray(cloudCerts.data)) {
        updated.certs = cloudCerts.data;
        writeLocal(STORAGE_KEYS.CERTS, cloudCerts.data);
      }

      if (dirtyKeys.has(STORAGE_KEYS.SKILLS)) {
        pushDirty(STORAGE_KEYS.SKILLS, globalState.skills);
      } else if (cloudSkills.ok && cloudSkills.data && typeof cloudSkills.data === "object") {
        updated.skills = { ...DEFAULT_SKILLS, ...cloudSkills.data };
        writeLocal(STORAGE_KEYS.SKILLS, updated.skills);
      }

      if (dirtyKeys.has(STORAGE_KEYS.COMPETITIVE)) {
        pushDirty(STORAGE_KEYS.COMPETITIVE, globalState.competitiveStats);
      } else if (cloudCompetitive.ok && cloudCompetitive.data) {
        updated.competitiveStats = { ...DEFAULT_COMPETITIVE_STATS, ...cloudCompetitive.data };
        writeLocal(STORAGE_KEYS.COMPETITIVE, updated.competitiveStats);
      }

      if (Object.keys(updated).length > 0) {
        updateGlobalState(updated);
      }
    })
    .catch((err) => console.warn("Supabase fetch warning:", err));

  // Sync across tabs & across different Chrome profiles when focusing the window
  if (typeof window !== "undefined") {
    window.addEventListener("focus", syncFromDisk);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") syncFromDisk();
    });
    window.addEventListener("storage", (e) => {
      if (!e.key || !e.newValue) return;
      if (e.key === `portfolio_${STORAGE_KEYS.PERSONAL}_v5`) {
        updateGlobalState({ personalInfo: readLocal(STORAGE_KEYS.PERSONAL, DEFAULT_PERSONAL_INFO) });
      } else if (e.key === `portfolio_${STORAGE_KEYS.PROJECTS}_v5`) {
        updateGlobalState({ projects: readLocal(STORAGE_KEYS.PROJECTS, DEFAULT_PROJECTS) });
      } else if (e.key === `portfolio_${STORAGE_KEYS.EXPERIENCES}_v5`) {
        updateGlobalState({ experiences: readLocal(STORAGE_KEYS.EXPERIENCES, DEFAULT_EXPERIENCES) });
      } else if (e.key === `portfolio_${STORAGE_KEYS.CERTS}_v5`) {
        updateGlobalState({ certs: readLocal(STORAGE_KEYS.CERTS, DEFAULT_CERTS) });
      } else if (e.key === `portfolio_${STORAGE_KEYS.SKILLS}_v5`) {
        updateGlobalState({ skills: readLocal(STORAGE_KEYS.SKILLS, DEFAULT_SKILLS) });
      } else if (e.key === `portfolio_${STORAGE_KEYS.COMPETITIVE}_v5`) {
        updateGlobalState({ competitiveStats: readLocal(STORAGE_KEYS.COMPETITIVE, DEFAULT_COMPETITIVE_STATS) });
      }
    });
  }

  // Supabase Realtime Listener
  if (supabase) {
    try {
      supabase
        .channel("portfolio_global_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "portfolio_content" },
        (payload) => {
          const row = payload.new as { key?: string; data?: unknown };
          if (row?.key && row?.data) {
            const updated: Partial<PortfolioState> = {};
            if (row.key === STORAGE_KEYS.PERSONAL) {
              updated.personalInfo = { ...DEFAULT_PERSONAL_INFO, ...(row.data as object) };
              writeLocal(STORAGE_KEYS.PERSONAL, updated.personalInfo);
            } else if (row.key === STORAGE_KEYS.PROJECTS && Array.isArray(row.data)) {
              updated.projects = row.data as ProjectItem[];
              writeLocal(STORAGE_KEYS.PROJECTS, updated.projects);
            } else if (row.key === STORAGE_KEYS.EXPERIENCES && Array.isArray(row.data)) {
              updated.experiences = row.data as ExperienceItem[];
              writeLocal(STORAGE_KEYS.EXPERIENCES, updated.experiences);
            } else if (row.key === STORAGE_KEYS.CERTS && Array.isArray(row.data)) {
              updated.certs = row.data as CertItem[];
              writeLocal(STORAGE_KEYS.CERTS, updated.certs);
            } else if (row.key === STORAGE_KEYS.SKILLS && typeof row.data === "object") {
              updated.skills = { ...DEFAULT_SKILLS, ...(row.data as object) };
              writeLocal(STORAGE_KEYS.SKILLS, updated.skills);
            } else if (row.key === STORAGE_KEYS.COMPETITIVE && typeof row.data === "object") {
              updated.competitiveStats = { ...DEFAULT_COMPETITIVE_STATS, ...(row.data as object) };
              writeLocal(STORAGE_KEYS.COMPETITIVE, updated.competitiveStats);
            }
            updateGlobalState(updated);
          }
        }
      )
      .subscribe();
  } catch (err) {
    console.warn("Supabase realtime subscription warning:", err);
  }
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  initCloudSync();
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): PortfolioState {
  return globalState;
}

export function usePortfolioStore() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const updatePersonalInfo = (info: Partial<PersonalInfo>) => {
    const next = { ...globalState.personalInfo, ...info };
    persistKey(STORAGE_KEYS.PERSONAL, "personalInfo", next);
  };

  const updateCompetitiveStats = (stats: Partial<CompetitiveStats>) => {
    const next = { ...globalState.competitiveStats, ...stats };
    persistKey(STORAGE_KEYS.COMPETITIVE, "competitiveStats", next);
  };

  const addProject = (project: Omit<ProjectItem, "id">) => {
    const newProject: ProjectItem = {
      ...project,
      id: `proj-${Date.now()}`,
    };
    const next = [newProject, ...globalState.projects];
    persistKey(STORAGE_KEYS.PROJECTS, "projects", next);
  };

  const updateProject = (id: string, project: Partial<ProjectItem>) => {
    const next = globalState.projects.map((p) => (p.id === id ? { ...p, ...project } : p));
    persistKey(STORAGE_KEYS.PROJECTS, "projects", next);
  };

  const deleteProject = (id: string) => {
    const next = globalState.projects.filter((p) => p.id !== id);
    persistKey(STORAGE_KEYS.PROJECTS, "projects", next);
  };

  const addExperience = (exp: Omit<ExperienceItem, "id">) => {
    const newExp: ExperienceItem = {
      ...exp,
      id: `exp-${Date.now()}`,
    };
    const next = [newExp, ...(globalState.experiences || [])];
    persistKey(STORAGE_KEYS.EXPERIENCES, "experiences", next);
  };

  const updateExperience = (id: string, exp: Partial<ExperienceItem>) => {
    const next = (globalState.experiences || []).map((e) => (e.id === id ? { ...e, ...exp } : e));
    persistKey(STORAGE_KEYS.EXPERIENCES, "experiences", next);
  };

  const deleteExperience = (id: string) => {
    const next = (globalState.experiences || []).filter((e) => e.id !== id);
    persistKey(STORAGE_KEYS.EXPERIENCES, "experiences", next);
  };

  const addCert = (cert: Omit<CertItem, "id">) => {
    const newCert: CertItem = {
      ...cert,
      id: `cert-${Date.now()}`,
    };
    const next = [newCert, ...globalState.certs];
    persistKey(STORAGE_KEYS.CERTS, "certs", next);
  };

  const updateCert = (id: string, cert: Partial<CertItem>) => {
    const next = globalState.certs.map((c) => (c.id === id ? { ...c, ...cert } : c));
    persistKey(STORAGE_KEYS.CERTS, "certs", next);
  };

  const deleteCert = (id: string) => {
    const next = globalState.certs.filter((c) => c.id !== id);
    persistKey(STORAGE_KEYS.CERTS, "certs", next);
  };

  const updateSkillCategory = (category: string, items: string[]) => {
    const next = { ...globalState.skills, [category]: items };
    persistKey(STORAGE_KEYS.SKILLS, "skills", next);
  };

  const deleteSkillCategory = (category: string) => {
    const next = { ...globalState.skills };
    delete next[category];
    persistKey(STORAGE_KEYS.SKILLS, "skills", next);
  };

  const resetToDefaults = () => {
    persistKey(STORAGE_KEYS.PERSONAL, "personalInfo", DEFAULT_PERSONAL_INFO);
    persistKey(STORAGE_KEYS.PROJECTS, "projects", DEFAULT_PROJECTS);
    persistKey(STORAGE_KEYS.EXPERIENCES, "experiences", DEFAULT_EXPERIENCES);
    persistKey(STORAGE_KEYS.CERTS, "certs", DEFAULT_CERTS);
    persistKey(STORAGE_KEYS.SKILLS, "skills", DEFAULT_SKILLS);
    persistKey(STORAGE_KEYS.COMPETITIVE, "competitiveStats", DEFAULT_COMPETITIVE_STATS);
  };

  const exportAllData = () => {
    return JSON.stringify(
      {
        personalInfo: state.personalInfo,
        projects: state.projects,
        experiences: state.experiences,
        certs: state.certs,
        skills: state.skills,
        competitiveStats: state.competitiveStats,
        exportedAt: new Date().toISOString(),
      },
      null,
      2
    );
  };

  const importAllData = (jsonStr: string) => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.personalInfo) {
        persistKey(STORAGE_KEYS.PERSONAL, "personalInfo", {
          ...DEFAULT_PERSONAL_INFO,
          ...data.personalInfo,
        });
      }
      if (data.projects && Array.isArray(data.projects)) {
        persistKey(STORAGE_KEYS.PROJECTS, "projects", data.projects);
      }
      if (data.experiences && Array.isArray(data.experiences)) {
        persistKey(STORAGE_KEYS.EXPERIENCES, "experiences", data.experiences);
      }
      if (data.certs && Array.isArray(data.certs)) {
        persistKey(STORAGE_KEYS.CERTS, "certs", data.certs);
      }
      if (data.skills && typeof data.skills === "object") {
        persistKey(STORAGE_KEYS.SKILLS, "skills", { ...DEFAULT_SKILLS, ...data.skills });
      }
      if (data.competitiveStats) {
        persistKey(STORAGE_KEYS.COMPETITIVE, "competitiveStats", {
          ...DEFAULT_COMPETITIVE_STATS,
          ...data.competitiveStats,
        });
      }
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: (err as Error).message };
    }
  };

  return {
    ...state,
    updatePersonalInfo,
    updateCompetitiveStats,
    addProject,
    updateProject,
    deleteProject,
    addExperience,
    updateExperience,
    deleteExperience,
    addCert,
    updateCert,
    deleteCert,
    updateSkillCategory,
    deleteSkillCategory,
    resetToDefaults,
    exportAllData,
    importAllData,
  };
}
