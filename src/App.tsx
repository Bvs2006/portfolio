import React, { useState, useEffect } from "react";
import { usePortfolioStore, ProjectItem, CertItem } from "./hooks/usePortfolioStore";
import { useTheme } from "./hooks/useTheme";
import AdminDashboard from "./components/AdminDashboard";
import AdminAuthModal from "./components/AdminAuthModal";
import LittleWorld from "./components/LittleWorld";
import ResumeModal from "./components/ResumeModal";
import MarketPilotDemo from "./components/MarketPilotDemo";
import SkillIcon from "./components/SkillIcon";
import AvatarGuideBot from "./components/AvatarGuideBot";
import DateTimeWidget from "./components/DateTimeWidget";

function isLittleWorldRoute(): boolean {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = window.location.search.toLowerCase();
  return (
    path.includes("/littleworld") ||
    path.includes("/little-world") ||
    hash.includes("littleworld") ||
    search.includes("littleworld=true")
  );
}

function isResumeRoute(): boolean {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return path.includes("/resume") || path.includes("/cv") || hash.includes("resume");
}

function getDriveFileId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/\/file\/d\/([^/]+)/i) || url.match(/[?&]id=([^&]+)/i);
  return match ? match[1] : null;
}

const SOFT_BACKDROPS = ["#fff7ed", "#f4f4f5", "#ffedd5", "#fafafa", "#fff7ed", "#f4f4f5"];

export default function App() {
  const store = usePortfolioStore();
  const { isDark, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<"overview" | "architecture">("overview");
  const [selectedCert, setSelectedCert] = useState<CertItem | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [showLittleWorld, setShowLittleWorld] = useState(() => isLittleWorldRoute());
  const [showResume, setShowResume] = useState(() => isResumeRoute());

  // Stealth URL-only Admin routing (/admin or #admin)
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const search = window.location.search.toLowerCase();
    return path.includes("/admin") || hash.includes("admin") || search.includes("admin=true");
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem("portfolio_admin_auth") === "true";
  });

  useEffect(() => {
    const handleUrlChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const search = window.location.search.toLowerCase();
      setIsAdmin(path.includes("/admin") || hash.includes("admin") || search.includes("admin=true"));
      setShowLittleWorld(isLittleWorldRoute());
      setShowResume(isResumeRoute());
    };

    window.addEventListener("popstate", handleUrlChange);
    window.addEventListener("hashchange", handleUrlChange);
    return () => {
      window.removeEventListener("popstate", handleUrlChange);
      window.removeEventListener("hashchange", handleUrlChange);
    };
  }, []);

  const handleExitAdmin = () => {
    setIsAdmin(false);
    if (window.location.hash.includes("admin")) {
      window.location.hash = "";
    } else {
      window.history.pushState(null, "", "/");
    }
  };

  const handleOpenLittleWorld = () => {
    setShowLittleWorld(true);
    if (!isLittleWorldRoute()) {
      window.history.pushState(null, "", "/littleworld");
    }
  };

  const handleCloseLittleWorld = () => {
    setShowLittleWorld(false);
    if (window.location.hash.toLowerCase().includes("littleworld")) {
      window.location.hash = "";
    } else if (isLittleWorldRoute()) {
      window.history.pushState(null, "", "/");
    }
  };

  const handleOpenResume = () => {
    const resumeUrl = store.personalInfo.resumeUrl?.trim();
    if (resumeUrl && resumeUrl.startsWith("http")) {
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setShowResume(true);
    if (!isResumeRoute()) {
      window.history.pushState(null, "", "/resume");
    }
  };

  const handleCloseResume = () => {
    setShowResume(false);
    if (window.location.hash.toLowerCase().includes("resume")) {
      window.location.hash = "";
    } else if (isResumeRoute()) {
      window.history.pushState(null, "", "/");
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(store.personalInfo.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  if (isAdmin) {
    if (!isAdminAuthenticated) {
      return (
        <AdminAuthModal
          onSuccess={() => setIsAdminAuthenticated(true)}
          onCancel={handleExitAdmin}
        />
      );
    }
    return <AdminDashboard onExit={handleExitAdmin} />;
  }

  const { personalInfo, projects, experiences, certs, skills, competitiveStats } = store;
  const displayedProjects = showAllProjects ? projects : projects.slice(0, 3);
  const allSkillTags = Object.values(skills).flat().slice(0, 10);

  // Minimalist Orange / Black / White theme tokens
  const pageBg = isDark ? "bg-[#050506] text-zinc-100" : "bg-[#f4f4f5] text-zinc-900";
  const cardBg = isDark
    ? "bg-[#111113] border-zinc-800"
    : "bg-white border-zinc-300/80";
  const subtleCardBg = isDark
    ? "bg-[#161618] border-zinc-800"
    : "bg-[#fafafa] border-zinc-300/80";
  const mutedText = isDark ? "text-zinc-400" : "text-zinc-600";
  const pillBtn = isDark
    ? "border-zinc-800 bg-[#141416] text-zinc-200 hover:bg-zinc-800 hover:border-zinc-700"
    : "border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100";

  return (
    <div className={`relative min-h-screen transition-colors duration-200 ${pageBg}`}>
      {/* ── Top Minimalist Pill Navigation ── */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b ${
          isDark
            ? "bg-[#050506]/90 border-zinc-800/80"
            : "bg-[#f4f4f5]/90 border-zinc-200/70"
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`rounded-lg border px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-medium tracking-wider uppercase cursor-pointer transition truncate ${pillBtn}`}
            >
              {personalInfo.name.split(" ").slice(0, 2).join(" ")} / AI &amp; FULL-STACK
            </button>

            <div className="flex items-center gap-1.5 sm:hidden">
              <button
                type="button"
                onClick={handleOpenLittleWorld}
                className="rounded-lg border border-orange-400/60 bg-orange-500 px-2.5 py-1.5 text-[10px] font-semibold tracking-wider uppercase text-white"
              >
                WORLD
              </button>
              <button
                type="button"
                onClick={handleOpenResume}
                className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-semibold tracking-wider uppercase ${
                  isDark
                    ? "border-zinc-100 bg-zinc-100 text-zinc-950"
                    : "border-zinc-900 bg-zinc-900 text-white"
                }`}
              >
                CV
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-medium ${pillBtn}`}
              >
                {isDark ? "Light" : "Dark"}
              </button>
            </div>
          </div>

          <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 sm:pb-0">
            {[
              { label: "PROJECTS", id: "work" },
              { label: "CERTIFICATES", id: "certificates" },
              { label: "ABOUT", id: "about" },
              { label: "CONTACT", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`shrink-0 rounded-lg border px-3 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-xs font-medium tracking-wider uppercase cursor-pointer transition ${pillBtn}`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleOpenLittleWorld}
              className="hidden sm:inline-flex shrink-0 rounded-lg border border-orange-400/60 bg-orange-500 px-3.5 py-2 text-xs font-semibold tracking-wider uppercase text-white hover:bg-orange-600 transition cursor-pointer"
            >
              LITTLE WORLD
            </button>

            <button
              type="button"
              onClick={handleOpenResume}
              className={`hidden sm:inline-flex shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase cursor-pointer transition ${
                isDark
                  ? "border-zinc-100 bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
                  : "border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800"
              }`}
            >
              CV
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={isDark ? "Switch to minimalist light mode" : "Switch to minimalist dark mode"}
              className={`hidden sm:inline-flex shrink-0 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition ${pillBtn}`}
            >
              {isDark ? "Light" : "Dark"}
            </button>
          </nav>
        </div>
      </header>

      {/* ── Main Bento Container ── */}
      <main className="relative z-10 mx-auto max-w-[1240px] px-4 py-5 sm:px-6 space-y-6">
        {/* 1. HERO BENTO GRID */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Column (4 cols): Hero Identity + Expertises */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${cardBg}`}>
              {/* Subtle Gradient Header + Avatar */}
              <div
                className="relative h-44 w-full p-4 sm:p-5 flex flex-col justify-between"
                style={{
                  background: isDark
                    ? "radial-gradient(circle at 20% 20%, rgba(249,115,22,0.34), transparent 55%), radial-gradient(circle at 80% 30%, rgba(234,88,12,0.2), transparent 60%), #141416"
                    : "radial-gradient(circle at 18% 20%, #fed7aa 0%, transparent 55%), radial-gradient(circle at 82% 28%, #ffedd5 0%, transparent 60%), #fafafa",
                }}
              >
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/95 dark:bg-zinc-900/95 px-3 py-1 text-[11px] font-medium text-zinc-900 dark:text-zinc-100 border border-black/10 dark:border-white/10 shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                  <span>Open to AI &amp; Full-Stack Roles</span>
                </div>
                <img
                  src="/profile-hero.jpg"
                  alt={personalInfo.name}
                  className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover border-3 border-white shadow-md"
                />
              </div>
              <div className="p-5">
                <h1 className="text-2xl sm:text-[28px] font-medium leading-[1.15] tracking-tight">
                  {personalInfo.name}
                </h1>
                <p className={`mt-1.5 text-sm ${mutedText}`}>{personalInfo.title}</p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer transition ${pillBtn}`}
                  >
                    {emailCopied ? "✓ Copied" : "Copy Email"}
                  </button>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${pillBtn}`}
                  >
                    GitHub @Bvs2006 ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Expertises Card */}
            <div className={`rounded-2xl border p-5 ${subtleCardBg}`}>
              <div className={`text-xs font-medium uppercase tracking-wider mb-3 ${mutedText}`}>
                Expertises
              </div>
              <div className="flex flex-wrap gap-2">
                {allSkillTags.map((tag) => (
                  <span
                    key={tag}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                      isDark
                        ? "border-zinc-700 bg-zinc-900 text-zinc-200"
                        : "border-zinc-300 bg-white text-zinc-800"
                    }`}
                  >
                    <SkillIcon name={tag} />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column (4 cols): About + Competitive & Academic Snapshot */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className={`rounded-2xl border p-5 flex flex-col justify-between flex-1 ${subtleCardBg}`}>
              <div className="space-y-3">
                <div className={`flex items-center justify-between pb-2.5 border-b ${isDark ? "border-zinc-800" : "border-zinc-200"}`}>
                  <span className={`text-xs font-medium uppercase tracking-wider ${mutedText}`}>
                    About
                  </span>
                  <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-orange-600 dark:text-orange-400">
                    B.Tech AI &amp; ML · &apos;28
                  </span>
                </div>

                <div>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold leading-snug tracking-tight">
                    Engineering AI agents &amp; full-stack software that ship.
                  </h2>
                  <p className={`mt-1.5 text-xs sm:text-[13px] leading-relaxed ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                    {personalInfo.bio1}
                  </p>
                </div>

                <div className="space-y-2 pt-1 text-xs">
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span className={isDark ? "text-zinc-300" : "text-zinc-700"}>
                      <strong>AI &amp; Agents:</strong> TORUS AI, WhistleCode &amp; MarketPilot AI
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span className={isDark ? "text-zinc-300" : "text-zinc-700"}>
                      <strong>Full-Stack Intern:</strong> Next.js, TypeScript &amp; PostgreSQL
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span className={isDark ? "text-zinc-300" : "text-zinc-700"}>
                      <strong>Verified:</strong> Red Hat RHCSA · GSSoC 2026 Contributor
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => scrollTo("work")}
                  className={`col-span-2 flex items-center justify-between rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isDark
                      ? "bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
                      : "bg-zinc-900 text-white hover:bg-zinc-800"
                  }`}
                >
                  <span>View My Work</span>
                  <span>↗</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("about")}
                  className={`flex items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-medium transition cursor-pointer ${pillBtn}`}
                >
                  More ↓
                </button>
              </div>
            </div>

            {/* Clean Visual Metrics Card */}
            <div
              className={`rounded-2xl border p-5 flex flex-col justify-between ${
                isDark
                  ? "border-zinc-800 bg-gradient-to-br from-orange-950/30 via-zinc-900 to-zinc-900"
                  : "border-orange-200/80 bg-gradient-to-br from-orange-50 via-white to-zinc-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-medium uppercase tracking-wider ${mutedText}`}>
                  Engineering Snapshot
                </span>
                <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">
                  CGPA {personalInfo.cgpa}
                </span>
              </div>
                <div className="my-3.5 grid grid-cols-2 gap-3 font-mono">
                <div className={`rounded-xl border p-3 ${cardBg}`}>
                  <div className="text-2xl font-bold tracking-tight">
                    {competitiveStats.totalSolved}+
                  </div>
                  <div className={`text-[11px] font-sans mt-0.5 ${mutedText}`}>DSA Problems Solved</div>
                </div>
                <div className={`rounded-xl border p-3 ${cardBg}`}>
                  <div className="text-2xl font-bold tracking-tight">160+</div>
                  <div className={`text-[11px] font-sans mt-0.5 ${mutedText}`}>Teams @ Project Space</div>
                </div>
              </div>
              <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${mutedText}`}>
                <a
                  href={personalInfo.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline font-medium"
                >
                  LeetCode ({competitiveStats.leetcode.solved}) ↗
                </a>
                <span>·</span>
                <a
                  href={personalInfo.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline font-medium"
                >
                  CodeChef ({competitiveStats.codechef.solved}) ↗
                </a>
                <span>·</span>
                <a
                  href={personalInfo.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline font-medium"
                >
                  Codeforces ({competitiveStats.codeforces.rank}) ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Little World + CV + Experience + Socials */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Orange Accent Card -> Little World */}
              <button
                type="button"
                onClick={handleOpenLittleWorld}
                className="group rounded-2xl bg-[#f95738] p-4 sm:p-5 text-left text-white flex flex-col justify-between min-h-[150px] hover:bg-[#ea4c2d] transition cursor-pointer"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[11px] font-semibold uppercase tracking-wider opacity-90">
                    Interactive
                  </span>
                  <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </div>
                <div>
                  <div className="text-lg font-semibold leading-snug">Little World</div>
                  <div className="text-xs opacity-90 mt-1">Explore my room scene</div>
                </div>
              </button>

              {/* CV Card -> Resume Modal */}
              <div className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between min-h-[150px] ${subtleCardBg}`}>
                <div className="text-4xl sm:text-5xl font-normal tracking-tight leading-none">CV</div>
                <button
                  type="button"
                  onClick={handleOpenResume}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-medium transition cursor-pointer ${pillBtn}`}
                >
                  <span>Download</span>
                  <span>↓</span>
                </button>
              </div>
            </div>

            {/* Experience / Highlight Card */}
            <div className={`rounded-2xl border p-5 flex-1 flex flex-col justify-between gap-3 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-medium uppercase tracking-wider ${mutedText}`}>
                  Latest Experience
                </span>
                <span className="rounded-full bg-orange-500/15 px-2.5 py-0.5 text-[11px] font-medium text-orange-600 dark:text-orange-400">
                  2026
                </span>
              </div>
              {experiences[0]?.certificateUrl && (
                <a
                  href={experiences[0].certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-xl bg-white"
                >
                  <img
                    src="/certificates/internship-banner.png"
                    alt="Technical Hub Certificate of Internship"
                    className="w-full h-32 object-cover object-center transition duration-300 group-hover:scale-[1.02]"
                  />
                </a>
              )}
              {experiences[0] && (
                <div>
                  <div className="text-base font-semibold">{experiences[0].role}</div>
                  <div className={`text-xs mt-0.5 ${mutedText}`}>
                    {experiences[0].company} · {experiences[0].period}
                  </div>
                  <p className={`text-xs mt-2 leading-relaxed ${mutedText}`}>
                    {experiences[0].highlights[0]}
                  </p>
                  {experiences[0].certificateUrl && (
                    <a
                      href={experiences[0].certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline"
                    >
                      Internship Certificate ↗
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Social Links Bar (Real Icons Only) */}
            <div className={`rounded-2xl border px-4 py-3 flex items-center justify-around ${subtleCardBg}`}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="rounded-lg p-2 hover:opacity-75 transition"
              >
                <img
                  src={isDark ? "https://cdn.simpleicons.org/github/ffffff" : "https://cdn.simpleicons.org/github"}
                  alt="GitHub"
                  className="h-5 w-5 object-contain"
                />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="rounded-lg p-2 hover:opacity-75 transition"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#0A66C2">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                title="LeetCode"
                aria-label="LeetCode"
                className="rounded-lg p-2 hover:opacity-75 transition"
              >
                <img
                  src="https://cdn.simpleicons.org/leetcode"
                  alt="LeetCode"
                  className="h-5 w-5 object-contain"
                />
              </a>

              <a
                href={personalInfo.codechef}
                target="_blank"
                rel="noopener noreferrer"
                title="CodeChef"
                aria-label="CodeChef"
                className="rounded-lg p-2 hover:opacity-75 transition"
              >
                <img
                  src={isDark ? "https://cdn.simpleicons.org/codechef/ffffff" : "https://cdn.simpleicons.org/codechef"}
                  alt="CodeChef"
                  className="h-5 w-5 object-contain"
                />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                title={emailCopied ? "Email Copied!" : "Copy Email"}
                aria-label="Copy Email"
                className="rounded-lg p-2 hover:opacity-75 transition cursor-pointer"
              >
                <img
                  src="https://cdn.simpleicons.org/gmail"
                  alt="Email"
                  className="h-5 w-5 object-contain"
                />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 2. SELECTED WORK FULL-BLEED ORANGE SECTION */}
      <section
        id="work"
        className={`relative z-10 mt-6 w-full py-12 px-4 sm:px-6 ${
          isDark ? "bg-[#e8502c]" : "bg-[#f95738]"
        }`}
      >
        <div className="mx-auto max-w-[1240px] space-y-5">
          <div className="flex items-center justify-between">
            <span className="inline-block rounded-lg border border-white/35 bg-black/15 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-white">
              Projects
            </span>
            {projects.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllProjects((v) => !v)}
                className="rounded-lg border border-white/40 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-100 cursor-pointer transition"
              >
                {showAllProjects ? "Show Top 3" : `View All (${projects.length})`}
              </button>
            )}
          </div>

          <div className="space-y-5">
            {displayedProjects.map((project, idx) => {
              const backdrop = SOFT_BACKDROPS[idx % SOFT_BACKDROPS.length];
              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch"
                >
                  {/* Left Metadata Column */}
                  <div className="lg:col-span-4 flex flex-col justify-between gap-3">
                    <div className={`rounded-2xl border p-6 flex-1 flex flex-col justify-between ${subtleCardBg}`}>
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className="h-9 w-9 rounded-lg flex items-center justify-center text-white text-sm font-bold bg-orange-500"
                          >
                            {project.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h2 className="text-lg font-medium leading-tight">{project.name}</h2>
                            <div className={`text-xs ${mutedText}`}>{project.tag}</div>
                          </div>
                        </div>
                        <p className={`text-sm leading-relaxed ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                          {project.desc}
                        </p>
                      </div>

                      <div className={`mt-6 grid grid-cols-2 border-t pt-4 gap-3 text-xs ${isDark ? "border-zinc-800" : "border-zinc-200"}`}>
                        <div>
                          <div className={mutedText}>Stack</div>
                          <div className="font-medium mt-0.5 truncate">
                            {project.stack.slice(0, 3).join(", ")}
                          </div>
                        </div>
                        <div>
                          <div className={mutedText}>Repository</div>
                          <div className="font-medium mt-0.5 truncate">
                            {project.githubUrl ? "github.com/Bvs2006" : "Private"}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setModalTab("overview");
                          setSelectedProject(project);
                        }}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-xs font-medium transition cursor-pointer ${pillBtn}`}
                      >
                        <span>Case Study</span>
                        <span>↗</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setModalTab("architecture");
                          setSelectedProject(project);
                        }}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-xs font-medium transition cursor-pointer ${
                          isDark
                            ? "border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                            : "border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800"
                        }`}
                      >
                        <span>Architecture</span>
                        <span>⤢</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Visual Preview Column (Full-Bleed Single Showcase) */}
                  <div
                    className="lg:col-span-8 rounded-2xl border border-zinc-300/60 dark:border-zinc-800 flex items-stretch justify-center overflow-hidden min-h-[220px] sm:min-h-[320px]"
                    style={{
                      backgroundColor: isDark ? "#18181b" : backdrop,
                    }}
                  >
                    {project.id === "proj-3" || project.name.toLowerCase().includes("marketpilot") ? (
                      <div className="w-full h-full p-3 sm:p-6 flex items-center">
                        <div className="w-full shadow-xl rounded-xl overflow-hidden">
                          <MarketPilotDemo isDark={isDark} />
                        </div>
                      </div>
                    ) : (
                      <img
                        src={project.img}
                        alt={project.alt}
                        className="w-full h-56 sm:h-full sm:min-h-[320px] object-cover object-top"
                      />
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2.5 VISIBLE CERTIFICATES BENTO GRID */}
      <section id="certificates" className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 pt-10 space-y-5">
          <div className="flex items-center justify-between">
            <span className={`inline-block rounded-lg border px-3 py-1.5 text-xs font-medium uppercase tracking-wider ${pillBtn}`}>
              Certificates &amp; Credentials
            </span>
            <button
              type="button"
              onClick={handleOpenResume}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition ${pillBtn}`}
            >
              Open in Resume ↗
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ...(experiences[0]?.certificateUrl
                ? [
                    {
                      id: "exp-cert-1",
                      name: `${experiences[0].role} — Internship Certificate`,
                      issuer: experiences[0].company,
                      year: "2026",
                      icon: "💼",
                      color: "#10b981",
                      bg: "rgba(16, 185, 129, 0.12)",
                      credentialUrl: experiences[0].certificateUrl,
                      imageUrl: "/certificates/internship.png",
                    } as CertItem,
                  ]
                : []),
              ...certs,
            ].map((cert) => {
              const thumbUrl = cert.imageUrl || null;
              const hasLink = Boolean(cert.credentialUrl && cert.credentialUrl.trim().length > 0);
              return (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedCert(cert);
                    }
                  }}
                  className={`group rounded-2xl border overflow-hidden flex flex-col justify-between cursor-pointer transition hover:-translate-y-0.5 ${cardBg}`}
                >
                  {/* Certificate Image Preview */}
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden border-b ${
                      isDark ? "border-zinc-800 bg-zinc-900" : "border-zinc-200 bg-zinc-100"
                    }`}
                  >
                    {thumbUrl ? (
                      <img
                        src={thumbUrl}
                        alt={`${cert.name} certificate preview`}
                        loading="lazy"
                        className="h-full w-full object-contain bg-white p-1.5 transition duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                        <div
                          className="h-12 w-12 rounded-2xl flex items-center justify-center text-2xl"
                          style={{ backgroundColor: cert.bg, color: cert.color }}
                        >
                          {cert.icon}
                        </div>
                        <span className={`text-[11px] font-medium ${mutedText}`}>
                          {cert.issuer} Credential
                        </span>
                      </div>
                    )}
                    <span className="absolute top-2.5 right-2.5 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-mono font-medium text-white backdrop-blur-sm">
                      {cert.year}
                    </span>
                  </div>

                  {/* Certificate Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="inline-block h-2 w-2 rounded-full bg-orange-500" />
                        <span className={`text-[11px] font-medium uppercase tracking-wider ${mutedText}`}>
                          {cert.issuer}
                        </span>
                      </div>
                      <h3 className="text-base font-medium leading-snug">{cert.name}</h3>
                    </div>

                    <div
                      className={`flex items-center justify-between border-t pt-3 text-xs font-medium ${
                        isDark ? "border-zinc-800" : "border-zinc-200"
                      }`}
                    >
                      <span>Preview Certificate</span>
                      {hasLink ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-orange-600 dark:text-orange-400 hover:underline"
                        >
                          Open Drive ↗
                        </a>
                      ) : (
                        <span className={mutedText}>Details →</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      {/* 3. EDUCATION, ACHIEVEMENTS, SKILLS & GITHUB STREAK (ORANGE, BLACK, WHITE) */}
      <section id="about" className="relative z-10 mt-10 bg-black py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-[1240px] space-y-6">
          {/* Row 1: Education + Achievements & Leadership */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Education Card */}
            <div
              className={`lg:col-span-6 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between ${
                isDark
                  ? "border-zinc-800 bg-[#111113] text-zinc-100"
                  : "border-zinc-200 bg-white text-zinc-950"
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-lg border px-3 py-1 text-xs font-medium uppercase tracking-wider mb-5 ${
                    isDark
                      ? "border-zinc-700 bg-zinc-900 text-zinc-200"
                      : "border-zinc-300 bg-zinc-100 text-zinc-800"
                  }`}
                >
                  Education
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight mb-3">
                  {personalInfo.university}
                </h2>
                <p className={`text-sm font-semibold ${isDark ? "text-orange-400" : "text-orange-600"}`}>
                  {personalInfo.degree} · CGPA {personalInfo.cgpa}
                </p>
                <p className={`text-xs mt-3 leading-relaxed ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                  Relevant Coursework: Machine Learning, Artificial Intelligence, Data Structures,
                  Web Technologies, Cloud Computing, Operating Systems.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenResume}
                className={`mt-6 flex w-full items-center justify-between rounded-xl px-4 py-3 text-xs font-medium transition cursor-pointer ${
                  isDark
                    ? "bg-white text-black hover:bg-zinc-200"
                    : "bg-black text-white hover:bg-zinc-800"
                }`}
              >
                <span>Open Full Resume PDF</span>
                <span>↗</span>
              </button>
            </div>

            {/* Achievements & Leadership Card */}
            <div
              className={`lg:col-span-6 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between ${
                isDark
                  ? "border-orange-500/40 bg-[#1b110c] text-zinc-100"
                  : "border-orange-500 bg-[#f95738] text-white"
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-lg border px-3 py-1 text-xs font-medium uppercase tracking-wider mb-5 ${
                    isDark
                      ? "border-orange-500/40 bg-orange-500/15 text-orange-300"
                      : "border-white/30 bg-black/15 text-white"
                  }`}
                >
                  Achievements &amp; Leadership
                </span>
                <ul className="space-y-3 text-sm">
                  <li
                    className={`rounded-xl border px-4 py-3 ${
                      isDark
                        ? "border-orange-500/20 bg-black/40 text-zinc-200"
                        : "border-white/20 bg-black/15 text-white"
                    }`}
                  >
                    Built and deployed <strong>TORUS AI</strong> at Technical Hub Project Space 2026
                    (7-day hackathon, <strong>900+ students across 160+ teams</strong>).
                  </li>
                  <li
                    className={`rounded-xl border px-4 py-3 ${
                      isDark
                        ? "border-orange-500/20 bg-black/40 text-zinc-200"
                        : "border-white/20 bg-black/15 text-white"
                    }`}
                  >
                    Qualified for the <strong>second round</strong> of the India–Japan Hackathon in
                    Hyderabad as part of a team.
                  </li>
                  <li
                    className={`rounded-xl border px-4 py-3 ${
                      isDark
                        ? "border-orange-500/20 bg-black/40 text-zinc-200"
                        : "border-white/20 bg-black/15 text-white"
                    }`}
                  >
                    Open-source contributor,{" "}
                    <strong>GirlScript Summer of Code (GSSoC) 2026</strong> &amp; team leader for
                    graded academic projects.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Row 2: Technical Skills + GitHub Streak */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Technical Skills Card */}
            <div
              className={`lg:col-span-6 rounded-2xl border p-6 sm:p-8 ${
                isDark
                  ? "border-zinc-800 bg-[#111113] text-zinc-100"
                  : "border-orange-200 bg-[#fff7ed] text-zinc-950"
              }`}
            >
              <span
                className={`inline-block rounded-lg border px-3 py-1 text-xs font-medium uppercase tracking-wider mb-5 ${
                  isDark
                    ? "border-orange-500/35 bg-orange-500/10 text-orange-300"
                    : "border-orange-300 bg-white text-orange-700"
                }`}
              >
                Technical Skills
              </span>
              <div className="space-y-4">
                {Object.entries(skills).map(([group, items]) => (
                  <div key={group}>
                    <div
                      className={`text-[11px] font-mono uppercase tracking-wider mb-2 ${
                        isDark ? "text-orange-400/90" : "text-orange-700/90"
                      }`}
                    >
                      {group}
                    </div>
                    <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2">
                      {items.map((item) => (
                        <div
                          key={item}
                          className={`flex sm:min-w-[78px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 sm:px-3 py-2.5 text-center transition ${
                            isDark
                              ? "border-zinc-800 bg-[#1b1b1f] text-zinc-100 hover:border-orange-500/40"
                              : "border-orange-200 bg-white text-zinc-900 shadow-2xs"
                          }`}
                        >
                          <SkillIcon name={item} size="md" />
                          <span className="text-[11px] font-medium leading-tight">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* GitHub Streak Card (Black & Orange) */}
            <div className="lg:col-span-6 rounded-2xl border border-zinc-800 bg-[#09090b] text-zinc-100 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-block rounded-lg border border-zinc-700 px-3 py-1 text-xs font-medium uppercase tracking-wider text-zinc-200">
                    GitHub Streak &amp; Activity
                  </span>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-orange-400 hover:underline"
                  >
                    @Bvs2006 ↗
                  </a>
                </div>

                <div className="space-y-4">
                  <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black p-2">
                    <img
                      src="https://github-readme-streak-stats.herokuapp.com/?user=Bvs2006&theme=dark&hide_border=true&background=000000&ring=f97316&fire=f97316&currStreakLabel=f97316"
                      alt="GitHub Streak Stats for Bvs2006"
                      loading="lazy"
                      className="w-full h-auto rounded-lg"
                    />
                  </div>
                  <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black p-3">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                      Contribution Graph
                    </div>
                    <img
                      src="https://ghchart.rshah.org/f97316/Bvs2006"
                      alt="GitHub Contribution Chart for Bvs2006"
                      loading="lazy"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between rounded-xl border border-orange-500/50 bg-orange-500/10 px-4 py-3 text-xs font-medium text-orange-300 hover:bg-orange-500/20 transition"
              >
                <span>View GitHub Profile</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 AI RESEARCH ROADMAP (BEFORE CONTACT) */}
      <section id="roadmap" className="relative z-10 mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
        <div
          className={`rounded-3xl border overflow-hidden ${
            isDark
              ? "border-zinc-800 bg-[#111113] text-zinc-100"
              : "border-orange-200/80 bg-[#fffaf5] text-zinc-950"
          }`}
        >
          {/* Top Scenic Header + Orange Mountain Trail SVG */}
          <div
            className={`relative grid grid-cols-1 lg:grid-cols-12 items-center border-b ${
              isDark ? "border-zinc-800" : "border-orange-200/70"
            }`}
          >
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-3 relative z-10">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-orange-500" />
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400 font-semibold">
                  THE COURSE / WHAT LIES AHEAD
                </span>
              </div>

              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-[1.05] tracking-tight">
                The Road to{" "}
                <span className="italic text-[#f95738]">AI Inquiry</span>
              </h2>

              <p className={`text-sm sm:text-base max-w-xl leading-relaxed ${mutedText}`}>
                A course for the years ahead to lay strong foundations, publish meaningful
                research, and grow into a high-impact engineer.
              </p>
            </div>

            {/* Minimalist Orange / Black / White Mountain Trail Illustration */}
            <div className="lg:col-span-5 h-44 sm:h-52 lg:h-full relative overflow-hidden">
              <svg
                viewBox="0 0 420 220"
                preserveAspectRatio="xMidYMax slice"
                className="h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={isDark ? "#27272a" : "#fed7aa"} />
                    <stop offset="100%" stopColor={isDark ? "#111113" : "#ffedd5"} />
                  </linearGradient>
                  <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={isDark ? "#ea580c" : "#f97316"} stopOpacity="0.85" />
                    <stop offset="100%" stopColor={isDark ? "#18181b" : "#fb923c"} stopOpacity="0.35" />
                  </linearGradient>
                </defs>
                {/* Soft Sun Glow */}
                <circle
                  cx="320"
                  cy="68"
                  r="48"
                  fill={isDark ? "rgba(249,115,22,0.16)" : "rgba(249,115,22,0.2)"}
                />
                {/* Back Ridge */}
                <path
                  d="M0 190 Q95 140 185 158 T320 68 L420 128 L420 220 L0 220 Z"
                  fill="url(#hillBack)"
                />
                {/* Front Ridge */}
                <path
                  d="M40 220 Q155 155 245 170 T420 115 L420 220 Z"
                  fill="url(#hillFront)"
                />
                {/* Winding Road to Summit */}
                <path
                  d="M165 218 C220 190, 295 182, 275 154 C258 132, 325 118, 318 76"
                  fill="none"
                  stroke={isDark ? "#ffffff" : "#fffaf5"}
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.92"
                />
                {/* Summit Flag */}
                <line
                  x1="320"
                  y1="68"
                  x2="320"
                  y2="34"
                  stroke={isDark ? "#ffffff" : "#18181b"}
                  strokeWidth="2.5"
                />
                <path d="M320 35 L344 42 L320 49 Z" fill="#f95738" />
              </svg>
            </div>
          </div>

          {/* Bottom 4-Stage Future Goal Roadmap */}
          <div className="p-6 sm:p-10">
            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Connecting Horizontal Line (Desktop) */}
              <div
                aria-hidden="true"
                className={`hidden lg:block absolute top-4 left-6 right-6 h-px ${
                  isDark ? "bg-zinc-800" : "bg-orange-200"
                }`}
              />

              {[
                {
                  act: "STAGE 01 / 2024–2028",
                  title: "B.Tech in AI & ML",
                  sub: "Aditya University",
                  desc: "Mastering core computer science, machine learning foundations, algorithms, and full-stack software engineering.",
                  active: true,
                },
                {
                  act: "STAGE 02 / RESEARCH",
                  title: "AI Research & Papers",
                  sub: "Original Inquiry",
                  desc: "Investigating open problems, running rigorous experiments, and publishing peer-reviewed AI research papers.",
                  active: false,
                },
                {
                  act: "STAGE 03 / EXPERIENCE",
                  title: "Industry Internships",
                  sub: "Production Software",
                  desc: "Collaborating with engineering teams to design, test, and ship scalable products used by real users.",
                  active: false,
                },
                {
                  act: "STAGE 04 / FUTURE GOAL",
                  title: "Software & Systems Engineer",
                  sub: "Full-Time Career",
                  desc: "Stepping into a high-impact engineering role, building resilient technology at scale, and growing as a leader.",
                  active: false,
                },
              ].map((step) => (
                <div key={step.act} className="relative flex flex-col gap-3">
                  {/* Timeline Node */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`relative z-10 h-8 w-8 rounded-full border-2 flex items-center justify-center ${
                        step.active
                          ? "border-[#f95738] bg-[#f95738]/15"
                          : isDark
                          ? "border-zinc-700 bg-[#111113]"
                          : "border-orange-300 bg-[#fffaf5]"
                      }`}
                    >
                      <span
                        className={`h-3 w-3 rounded-full ${
                          step.active
                            ? "bg-[#f95738]"
                            : isDark
                            ? "bg-zinc-600"
                            : "bg-orange-200"
                        }`}
                      />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-orange-600 dark:text-orange-400 font-semibold">
                      {step.act}
                    </span>
                  </div>

                  {/* Act Card */}
                  <div
                    className={`flex-1 rounded-2xl border p-5 transition ${
                      step.active
                        ? isDark
                          ? "border-orange-500/45 bg-[#1b110c]"
                          : "border-orange-300 bg-white shadow-sm"
                        : isDark
                        ? "border-zinc-800 bg-[#161618]"
                        : "border-orange-200/70 bg-white/75"
                    }`}
                  >
                    <h3 className="font-editorial text-2xl font-semibold leading-tight">
                      {step.title}
                    </h3>
                    <div className={`text-xs font-medium mt-1 ${isDark ? "text-orange-300" : "text-orange-700"}`}>
                      {step.sub}
                    </div>
                    <p className={`text-xs mt-2.5 leading-relaxed ${mutedText}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Motto */}
            <div className="mt-8 flex items-center gap-4">
              <span className={`h-px flex-1 ${isDark ? "bg-zinc-800" : "bg-orange-200"}`} />
              <span className="text-xs text-[#f95738]">✦</span>
              <span className={`h-px flex-1 ${isDark ? "bg-zinc-800" : "bg-orange-200"}`} />
            </div>
            <p className="mt-4 text-center font-editorial italic text-xl sm:text-2xl text-[#f95738]">
              Learn → Research → Ship → Lead
            </p>
          </div>
        </div>
      </section>

      {/* 4. MINIMALIST FOOTER */}
      <footer
        id="contact"
        className={`relative z-10 w-full py-12 px-4 sm:px-6 ${
          isDark ? "bg-[#e8502c]" : ""
        }`}
      >
        <div className="mx-auto max-w-[1240px] space-y-5">
        <div className={`rounded-2xl border p-6 sm:p-8 ${cardBg}`}>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight">
            Let&apos;s Create Something Exceptional Together
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Quick Links (White / Charcoal) */}
          <div
            className={`rounded-2xl border p-5 space-y-2.5 ${
              isDark
                ? "border-zinc-800 bg-[#111113] text-zinc-100"
                : "border-zinc-300/80 bg-white text-zinc-900"
            }`}
          >
            <div className={`text-xs font-medium uppercase tracking-wider mb-3 ${mutedText}`}>
              Quick Links
            </div>
            {[
              { label: "Projects", action: () => scrollTo("work") },
              { label: "About & Experience", action: () => scrollTo("about") },
              { label: "Little World", action: handleOpenLittleWorld },
              { label: "Resume / CV", action: handleOpenResume },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition cursor-pointer ${pillBtn}`}
              >
                <span>{item.label}</span>
                <span>↗</span>
              </button>
            ))}
          </div>

          {/* Contact (Orange) */}
          <div
            className={`rounded-2xl border p-5 space-y-2.5 ${
              isDark
                ? "border-orange-500/40 bg-[#1b110c] text-zinc-100"
                : "border-orange-500 bg-[#f95738] text-white"
            }`}
          >
            <div
              className={`text-xs font-medium uppercase tracking-wider mb-3 ${
                isDark ? "text-orange-300" : "text-white/90"
              }`}
            >
              Contact
            </div>
            {[
              { label: personalInfo.email, href: `mailto:${personalInfo.email}`, external: false },
              { label: "+91 83318 93625", href: "tel:+918331893625", external: false },
              { label: "LinkedIn", href: personalInfo.linkedin, external: true },
              { label: "GitHub", href: personalInfo.github, external: true },
            ].map((row) => (
              <a
                key={row.label}
                href={row.href}
                target={row.external ? "_blank" : undefined}
                rel={row.external ? "noopener noreferrer" : undefined}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                  isDark
                    ? "border-orange-500/25 bg-black/40 text-zinc-100 hover:bg-black/60"
                    : "border-white/25 bg-black/15 text-white hover:bg-black/25"
                }`}
              >
                <span className="truncate">{row.label}</span>
                <span>↗</span>
              </a>
            ))}
          </div>

          {/* Coding Profiles (Black) */}
          <div className="rounded-2xl border border-zinc-800 bg-[#09090b] text-zinc-100 p-5 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="text-xs font-medium uppercase tracking-wider mb-3 text-zinc-400">
                Coding Profiles
              </div>
              {[
                { label: "LeetCode", url: personalInfo.leetcode },
                { label: "CodeChef", url: personalInfo.codechef },
                { label: "Codeforces", url: personalInfo.codeforces },
              ].map((profile) => (
                <a
                  key={profile.label}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2.5 text-xs font-medium text-zinc-100 hover:border-orange-500/50 hover:text-orange-300 transition"
                >
                  <span>{profile.label}</span>
                  <span>↗</span>
                </a>
              ))}
            </div>
            <div className="pt-4 text-[11px] text-zinc-500">
              © {new Date().getFullYear()} {personalInfo.name}.
            </div>
          </div>
        </div>
        </div>
      </footer>

      {/* ── Project Case Study Modal ── */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl ${cardBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            {selectedProject.id === "proj-3" || selectedProject.name.toLowerCase().includes("marketpilot") ? (
              <div className="p-4 pb-0">
                <MarketPilotDemo isDark={isDark} />
              </div>
            ) : (
              <img
                src={selectedProject.img}
                alt={selectedProject.alt}
                className="w-full h-56 object-cover"
              />
            )}
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className={`text-xs font-medium uppercase tracking-wider ${mutedText}`}>
                    {selectedProject.tag}{selectedProject.role ? ` · ${selectedProject.role}` : ""}
                  </div>
                  <h3 className="text-2xl font-semibold mt-1">{selectedProject.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium cursor-pointer ${pillBtn}`}
                >
                  Close ✕
                </button>
              </div>

              {/* Modal View Tabs */}
              <div className={`flex gap-2 border-b pb-3 ${isDark ? "border-zinc-800" : "border-zinc-200"}`}>
                <button
                  type="button"
                  onClick={() => setModalTab("overview")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition ${
                    modalTab === "overview"
                      ? isDark
                        ? "bg-zinc-100 text-zinc-950"
                        : "bg-zinc-900 text-white"
                      : pillBtn
                  }`}
                >
                  Case Study
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("architecture")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition ${
                    modalTab === "architecture"
                      ? isDark
                        ? "bg-zinc-100 text-zinc-950"
                        : "bg-zinc-900 text-white"
                      : pillBtn
                  }`}
                >
                  Architecture Flow
                </button>
              </div>

              {modalTab === "architecture" ? (
                <div className="space-y-3">
                  {/* Visual Step-by-Step Pipeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                    {[
                      {
                        step: "01 · Input",
                        label: "Trigger / UI",
                        detail: selectedProject.stack[0] || "Client",
                      },
                      {
                        step: "02 · Core",
                        label: "Processing",
                        detail: selectedProject.stack[1] || "Engine",
                      },
                      {
                        step: "03 · Data",
                        label: "State & Guardrails",
                        detail: selectedProject.stack[2] || "Storage",
                      },
                      {
                        step: "04 · Output",
                        label: "Delivery",
                        detail: selectedProject.stack[3] || "Production",
                      },
                    ].map((node, i) => (
                      <div
                        key={node.step}
                        className={`relative rounded-xl border p-3 ${subtleCardBg}`}
                      >
                        <div className="text-[10px] font-mono uppercase tracking-wider text-orange-600 dark:text-orange-400">
                          {node.step}
                        </div>
                        <div className="font-semibold mt-0.5">{node.label}</div>
                        <div className={`text-[11px] mt-0.5 ${mutedText}`}>{node.detail}</div>
                        {i < 3 && (
                          <span className="hidden sm:inline-block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-xs font-bold text-zinc-400">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className={`rounded-xl border p-3.5 ${subtleCardBg}`}>
                    <div className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${mutedText}`}>
                      Architecture &amp; Engineering Decisions
                    </div>
                    <p className="text-xs leading-relaxed">
                      {selectedProject.architecture || selectedProject.details || selectedProject.desc}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                    {selectedProject.details || selectedProject.desc}
                  </p>
                  {selectedProject.problem && (
                    <div className="grid grid-cols-1 gap-3 pt-1">
                      <div className={`rounded-xl border p-3.5 ${subtleCardBg}`}>
                        <div className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${mutedText}`}>
                          Problem &amp; Constraints
                        </div>
                        <p className="text-xs leading-relaxed">{selectedProject.problem}</p>
                      </div>
                      <div className={`rounded-xl border p-3.5 ${subtleCardBg}`}>
                        <div className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${mutedText}`}>
                          Impact
                        </div>
                        <p className="text-xs leading-relaxed">{selectedProject.impact}</p>
                      </div>
                    </div>
                  )}
                </>
              )}
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${pillBtn}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 px-4 py-2 text-xs font-semibold"
                  >
                    Live Demo ↗
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold ${pillBtn}`}
                  >
                    GitHub Repository ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Certificate Credential Modal ── */}
      {selectedCert && (() => {
        const driveId = getDriveFileId(selectedCert.credentialUrl);
        return (
          <div
            className="fixed inset-0 z-[115] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className={`w-full ${driveId ? "max-w-3xl" : "max-w-md"} rounded-2xl border p-6 space-y-4 shadow-2xl ${cardBg}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className="h-11 w-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ backgroundColor: selectedCert.bg, color: selectedCert.color }}
                  >
                    {selectedCert.icon}
                  </div>
                  <div>
                    <div className={`text-xs font-medium uppercase tracking-wider ${mutedText}`}>
                      {selectedCert.issuer} · {selectedCert.year}
                    </div>
                    <h3 className="text-lg font-semibold leading-snug mt-0.5">
                      {selectedCert.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium cursor-pointer ${pillBtn}`}
                >
                  ✕
                </button>
              </div>

              {driveId ? (
                <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
                  <iframe
                    src={`https://drive.google.com/file/d/${driveId}/preview`}
                    title={selectedCert.name}
                    className="h-[420px] sm:h-[480px] w-full border-0"
                    allow="autoplay"
                  />
                </div>
              ) : (
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  {selectedCert.credentialUrl
                    ? "Click below to open the verified certificate in a new tab."
                    : "Verified credential listed on resume. Attach your Google Drive / Credly certificate link in /admin to enable live preview."}
                </p>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                {selectedCert.credentialUrl ? (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 px-4 py-2 text-xs font-semibold"
                  >
                    Open Full Certificate ↗
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer ${pillBtn}`}
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── Resume / CV Modal ── */}
      <ResumeModal
        isOpen={showResume}
        onClose={handleCloseResume}
        onSelectCert={(c) => setSelectedCert(c)}
        data={{
          personalInfo,
          projects,
          experiences,
          certs,
          skills,
          competitiveStats,
        }}
      />

      {/* ── 3D Avatar Guide Bot (bottom-left, moves per section) ── */}
      {!showLittleWorld && !showResume && <AvatarGuideBot isDark={isDark} />}

      {/* ── Live Visitor Time & Date Widget (bottom-right) ── */}
      {!showLittleWorld && !showResume && (
        <DateTimeWidget email={personalInfo.email} isDark={isDark} />
      )}

      {/* ── Little World Overhead Room Experience ── */}
      <LittleWorld
        isOpen={showLittleWorld}
        onClose={handleCloseLittleWorld}
        onOpenResume={() => {
          handleCloseLittleWorld();
          handleOpenResume();
        }}
        data={{
          personalInfo,
          projects,
          experiences,
          certs,
          skills,
          competitiveStats,
        }}
      />
    </div>
  );
}
