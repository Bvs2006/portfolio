import { useState, useEffect, useRef, useCallback, ReactNode } from "react";
import { PortfolioSnapshot } from "../utils/portfolioAgentEngine";

interface LittleWorldProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
  data: PortfolioSnapshot;
}

interface SceneChapter {
  name: string;
  tag: string;
  /** Fraction (0..1) of the 16:9 overhead photograph */
  x: number;
  y: number;
  zoom: number;
  heading: string;
  renderBody: (data: PortfolioSnapshot, onOpenResume?: () => void) => ReactNode;
}

const CHAPTERS: SceneChapter[] = [
  {
    name: "Overview",
    tag: "ROOM OVERVIEW",
    x: 0.5,
    y: 0.5,
    zoom: 1,
    heading: "Little World",
    renderBody: () => (
      <p style={{ margin: 0, color: "rgba(243, 231, 218, 0.9)" }}>
        I’m Venkata Srujith, an AI/ML engineer and full-stack developer. Scroll through the room,
        use the chapter rail, or tap any glowing marker on an object to inspect that part of my
        journey.
      </p>
    ),
  },
  {
    name: "About me",
    tag: "SOFA & PERSON",
    x: 0.34,
    y: 0.45,
    zoom: 2.0,
    heading: "About me",
    renderBody: ({ personalInfo }) => (
      <p style={{ margin: 0, color: "rgba(243, 231, 218, 0.9)" }}>
        B.Tech student in Artificial Intelligence &amp; Machine Learning at{" "}
        {personalInfo.university.split(",")[0]} (2024–2028, CGPA {personalInfo.cgpa}). I build
        LLM applications, multi-agent systems, and full-stack web software, and I’m a Red Hat
        Certified System Administrator (RHCSA).
      </p>
    ),
  },
  {
    name: "Projects",
    tag: "LAPTOP",
    x: 0.63,
    y: 0.5,
    zoom: 2.2,
    heading: "Featured projects",
    renderBody: ({ projects }) => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {projects.slice(0, 3).map((p) => (
          <div
            key={p.id}
            style={{
              padding: "10px 12px",
              borderRadius: "12px",
              background: "rgba(243, 231, 218, 0.04)",
              border: "1px solid rgba(243, 231, 218, 0.1)",
            }}
          >
            <div style={{ fontWeight: 600, fontSize: "0.92rem", color: "#fff7ed" }}>
              {p.demoUrl || p.githubUrl ? (
                <a
                  href={p.demoUrl || p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#e0673c", textDecoration: "none" }}
                >
                  {p.name} ↗
                </a>
              ) : (
                p.name
              )}
            </div>
            <div style={{ fontSize: "0.82rem", color: "rgba(243, 231, 218, 0.78)", marginTop: "3px" }}>
              {p.desc}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Tech stack",
    tag: "COFFEE TABLE",
    x: 0.61,
    y: 0.62,
    zoom: 2.1,
    heading: "My toolkit",
    renderBody: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          { label: "Web & APIs", items: ["React", "Next.js", "Tailwind CSS", "FastAPI", "REST APIs"] },
          { label: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Supabase"] },
          { label: "Tools & Infra", items: ["Git", "GitHub", "Linux", "Vercel", "Playwright", "SQLAlchemy"] },
        ].map((group) => (
          <div key={group.label}>
            <div style={{ fontSize: "11px", color: "#e0673c", fontWeight: 600, letterSpacing: "0.06em", marginBottom: "5px" }}>
              {group.label.toUpperCase()}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {group.items.map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: "12px",
                    padding: "3px 10px",
                    borderRadius: "999px",
                    background: "rgba(243, 231, 218, 0.07)",
                    border: "1px solid rgba(243, 231, 218, 0.14)",
                    color: "#f3e7da",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Languages",
    tag: "KEYBOARD",
    x: 0.78,
    y: 0.44,
    zoom: 2.2,
    heading: "Programming languages",
    renderBody: () => (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {["C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"].map((lang) => (
          <span
            key={lang}
            style={{
              fontSize: "13px",
              padding: "5px 12px",
              borderRadius: "999px",
              background: "rgba(224, 103, 60, 0.14)",
              border: "1px solid rgba(224, 103, 60, 0.35)",
              color: "#f3e7da",
            }}
          >
            {lang}
          </span>
        ))}
      </div>
    ),
  },
  {
    name: "ML & AI",
    tag: "ML BOOKS",
    x: 0.25,
    y: 0.72,
    zoom: 2.2,
    heading: "AI, LLMs & agents",
    renderBody: () => (
      <p style={{ margin: 0, color: "rgba(243, 231, 218, 0.9)" }}>
        I focus on LLM API integration, prompt engineering, and multi-agent orchestration with{" "}
        <strong style={{ color: "#fff7ed" }}>LangGraph</strong>,{" "}
        <strong style={{ color: "#fff7ed" }}>Groq</strong>,{" "}
        <strong style={{ color: "#fff7ed" }}>Gemini API</strong>, and{" "}
        <strong style={{ color: "#fff7ed" }}>Ollama</strong> — from privacy-first browser
        automation in WhistleCode to 10-node Telegram supervisors in MarketPilot AI.
      </p>
    ),
  },
  {
    name: "DSA",
    tag: "NOTEBOOK",
    x: 0.67,
    y: 0.72,
    zoom: 2.2,
    heading: "Problem solving",
    renderBody: ({ competitiveStats }) => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <p style={{ margin: 0, color: "rgba(243, 231, 218, 0.9)" }}>
          {competitiveStats.totalSolved}+ algorithmic problems solved across LeetCode, CodeChef,
          Codeforces, HackerRank, and GeeksforGeeks.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
          {[
            { label: "LeetCode", value: `${competitiveStats.leetcode.solved} solved` },
            { label: "CodeChef", value: `${competitiveStats.codechef.solved} solved` },
            { label: "Codeforces", value: `${competitiveStats.codeforces.rank} (${competitiveStats.codeforces.rating})` },
            { label: "GFG & HackerRank", value: `${competitiveStats.geeksforgeeks.solved + competitiveStats.hackerrank.solved} solved` },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                padding: "8px 10px",
                borderRadius: "10px",
                background: "rgba(243, 231, 218, 0.05)",
                border: "1px solid rgba(243, 231, 218, 0.12)",
              }}
            >
              <div style={{ fontSize: "11px", color: "#e0673c", fontWeight: 600 }}>{stat.label}</div>
              <div style={{ fontSize: "13px", color: "#f3e7da", fontWeight: 600 }}>{stat.value}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Experience",
    tag: "HEADPHONES",
    x: 0.23,
    y: 0.35,
    zoom: 2.2,
    heading: "Experience & leadership",
    renderBody: ({ experiences }) => {
      const exp = experiences[0];
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {exp && (
            <div
              style={{
                padding: "10px 12px",
                borderRadius: "12px",
                background: "rgba(243, 231, 218, 0.05)",
                border: "1px solid rgba(243, 231, 218, 0.12)",
              }}
            >
              <div style={{ fontWeight: 600, color: "#fff7ed" }}>{exp.role}</div>
              <div style={{ fontSize: "0.82rem", color: "#e0673c", marginTop: "2px" }}>
                {exp.company} · {exp.period}
              </div>
              <div style={{ fontSize: "0.82rem", color: "rgba(243, 231, 218, 0.8)", marginTop: "4px" }}>
                {exp.highlights[0]}
              </div>
            </div>
          )}
          <div style={{ fontSize: "0.84rem", color: "rgba(243, 231, 218, 0.85)" }}>
            • Qualified for 2nd round of India–Japan Hackathon (Hyderabad)
            <br />• Open-source contributor, GirlScript Summer of Code (GSSoC) 2026
            <br />• Built TORUS AI across 160+ teams at Project Space 2026
          </div>
        </div>
      );
    },
  },
  {
    name: "Certificates",
    tag: "CERTIFICATES",
    x: 0.39,
    y: 0.22,
    zoom: 2.2,
    heading: "Education & certs",
    renderBody: ({ personalInfo, certs }) => (
      <ul style={{ margin: 0, paddingLeft: "18px", color: "rgba(243, 231, 218, 0.9)", fontSize: "0.88rem" }}>
        <li>{personalInfo.degree}, {personalInfo.university.split(",")[0]}</li>
        {certs.map((c) => (
          <li key={c.id}>
            {c.credentialUrl ? (
              <a
                href={c.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#e0673c", textDecoration: "none" }}
              >
                {c.name} ↗
              </a>
            ) : (
              c.name
            )}{" "}
            — {c.issuer}
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: "Contact",
    tag: "SMARTPHONE",
    x: 0.56,
    y: 0.63,
    zoom: 2.3,
    heading: "Say hello",
    renderBody: ({ personalInfo }, onOpenResume) => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <a
          href={`mailto:${personalInfo.email}`}
          style={{
            padding: "10px 12px",
            borderRadius: "12px",
            background: "rgba(224, 103, 60, 0.14)",
            border: "1px solid rgba(224, 103, 60, 0.35)",
            color: "#f3e7da",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "0.88rem",
          }}
        >
          ✉ {personalInfo.email}
        </a>
        <div style={{ display: "flex", gap: "8px" }}>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: 1,
              textAlign: "center",
              padding: "9px",
              borderRadius: "10px",
              background: "rgba(243, 231, 218, 0.06)",
              border: "1px solid rgba(243, 231, 218, 0.16)",
              color: "#e0673c",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.85rem",
            }}
          >
            LinkedIn ↗
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: 1,
              textAlign: "center",
              padding: "9px",
              borderRadius: "10px",
              background: "rgba(243, 231, 218, 0.06)",
              border: "1px solid rgba(243, 231, 218, 0.16)",
              color: "#e0673c",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.85rem",
            }}
          >
            GitHub ↗
          </a>
        </div>
        {onOpenResume && (
          <button
            type="button"
            onClick={onOpenResume}
            style={{
              padding: "9px 12px",
              borderRadius: "10px",
              background: "#e0673c",
              border: "none",
              color: "#fff7ed",
              fontWeight: 600,
              fontSize: "0.85rem",
              cursor: "pointer",
            }}
          >
            View &amp; Download Resume ↗
          </button>
        )}
      </div>
    ),
  },
];

export default function LittleWorld({ isOpen, onClose, onOpenResume, data }: LittleWorldProps) {
  const [cur, setCur] = useState(0);
  const [hoveredDot, setHoveredDot] = useState<number | null>(null);
  const [sceneStyle, setSceneStyle] = useState<{
    width: number;
    height: number;
    transform: string;
    invZoom: number;
  }>({
    width: 1280,
    height: 720,
    transform: "translate(0px, 0px) scale(1)",
    invZoom: 1,
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const aim = useCallback((index: number) => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const mobile = W <= 760;
    const chapter = CHAPTERS[index] || CHAPTERS[0];
    const z = chapter.zoom;

    let w: number;
    let h: number;
    if (index === 0) {
      if (mobile) {
        w = W * 0.94;
        h = w * (9 / 16);
      } else {
        w = Math.min(W * 0.62, H * 0.88 * (16 / 9));
        h = w * (9 / 16);
      }
    } else {
      h = H;
      w = h * (16 / 9);
    }

    const fx = W * (mobile ? 0.5 : index ? 0.34 : 0.34);
    const fy = H * (mobile ? (index ? 0.27 : 0.31) : 0.5);

    setSceneStyle({
      width: w,
      height: h,
      transform: `translate(${fx - chapter.x * w * z}px, ${fy - chapter.y * h * z}px) scale(${z})`,
      invZoom: 1 / z,
    });
  }, []);

  const goToChapter = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, index));
    setCur(clamped);
    sectionRefs.current[clamped]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setCur(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    aim(0);
  }, [isOpen, aim]);

  useEffect(() => {
    if (!isOpen) return;
    aim(cur);
  }, [isOpen, cur, aim]);

  useEffect(() => {
    if (!isOpen) return;
    const handleResize = () => aim(cur);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        goToChapter(cur + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        goToChapter(cur - 1);
      }
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, cur, aim, onClose, goToChapter]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const sectionH = el.clientHeight || window.innerHeight;
    const next = Math.max(
      0,
      Math.min(CHAPTERS.length - 1, Math.round(el.scrollTop / sectionH))
    );
    if (next !== cur) {
      setCur(next);
    }
  };

  if (!isOpen) return null;

  const isMobile = typeof window !== "undefined" && window.innerWidth <= 760;

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleScroll}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 120,
        background: "#141213",
        color: "#f3e7da",
        fontFamily: "'Figtree', system-ui, sans-serif",
        fontSize: "16px",
        lineHeight: 1.6,
        overflowY: "auto",
        scrollSnapType: "y mandatory",
        overscrollBehavior: "contain",
      }}
    >
      {/* Top Exit Pill */}
      <button
        type="button"
        onClick={onClose}
        style={{
          position: "fixed",
          top: "18px",
          left: "20px",
          zIndex: 145,
          background: "rgba(28, 22, 21, 0.88)",
          color: "#f3e7da",
          border: "1px solid rgba(243, 231, 218, 0.25)",
          borderRadius: "999px",
          padding: "7px 15px",
          fontFamily: "'Figtree', system-ui, sans-serif",
          fontSize: "13px",
          fontWeight: 600,
          cursor: "pointer",
          backdropFilter: "blur(14px)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)",
        }}
      >
        ← Back to Portfolio
      </button>

      {/* Right-Edge Chapter Progress Rail */}
      <div
        style={{
          position: "fixed",
          right: isMobile ? "10px" : "20px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 145,
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          padding: "10px 6px",
          borderRadius: "999px",
          background: "rgba(28, 22, 21, 0.72)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(243, 231, 218, 0.12)",
        }}
      >
        {CHAPTERS.map((ch, idx) => {
          const active = idx === cur;
          return (
            <button
              key={ch.name}
              type="button"
              onClick={() => goToChapter(idx)}
              title={ch.name}
              aria-label={`Jump to ${ch.name}`}
              style={{
                width: active ? "10px" : "7px",
                height: active ? "22px" : "7px",
                borderRadius: "999px",
                border: "none",
                padding: 0,
                background: active ? "#e0673c" : "rgba(243, 231, 218, 0.32)",
                boxShadow: active ? "0 0 10px rgba(224, 103, 60, 0.8)" : "none",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            />
          );
        })}
      </div>

      {/* Fixed Overhead Room Camera Stage */}
      <div
        id="little-world-stage"
        style={{
          position: "fixed",
          inset: 0,
          overflow: "hidden",
        }}
      >
        <div
          id="little-world-scene"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: `${sceneStyle.width}px`,
            height: `${sceneStyle.height}px`,
            transformOrigin: "0 0",
            transform: sceneStyle.transform,
            transition: "transform 0.9s cubic-bezier(.22, 1, .36, 1)",
          }}
        >
          <img
            src="/my-little-world.jpg"
            alt="Overhead view of a person resting on an orange sofa among books and gadgets"
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "cover",
              borderRadius: cur === 0 ? "18px" : "0px",
              WebkitMaskImage:
                cur === 0
                  ? "none"
                  : "linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)",
              maskImage:
                cur === 0
                  ? "none"
                  : "linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)",
            }}
          />

          {/* Glowing Interactive Object Dots */}
          {CHAPTERS.map((chapter, idx) => {
            if (idx === 0) return null;
            const active = idx === cur;
            const showLabel = active || hoveredDot === idx;
            return (
              <div
                key={chapter.name}
                style={{
                  position: "absolute",
                  left: `${chapter.x * 100}%`,
                  top: `${chapter.y * 100}%`,
                  width: 0,
                  height: 0,
                }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredDot(idx)}
                  onMouseLeave={() => setHoveredDot(null)}
                  onClick={() => goToChapter(idx)}
                  aria-label={`Inspect ${chapter.name}`}
                  style={{
                    position: "absolute",
                    transform: `translate(-50%, -50%) scale(${sceneStyle.invZoom})`,
                    width: active ? "32px" : "26px",
                    height: active ? "32px" : "26px",
                    borderRadius: "50%",
                    border: "2px solid #f3e7da",
                    background: active ? "#e0673c" : "rgba(224, 103, 60, 0.62)",
                    cursor: "pointer",
                    padding: 0,
                    boxShadow: active
                      ? "0 0 0 6px rgba(224, 103, 60, 0.25), 0 0 20px rgba(224, 103, 60, 0.9)"
                      : "0 4px 12px rgba(0, 0, 0, 0.45)",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "calc(100% + 6px)",
                      transform: "translateX(-50%)",
                      whiteSpace: "nowrap",
                      font: "600 12px Figtree, sans-serif",
                      color: "#f3e7da",
                      background: "rgba(20, 16, 15, 0.92)",
                      border: "1px solid rgba(243, 231, 218, 0.16)",
                      padding: "3px 9px",
                      borderRadius: "6px",
                      opacity: showLabel ? 1 : 0,
                      pointerEvents: "none",
                      transition: "opacity 0.18s ease",
                    }}
                  >
                    {chapter.name}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll-Snap Chapters Overlay */}
      <main
        style={{
          position: "relative",
          pointerEvents: "none",
          zIndex: 130,
        }}
      >
        {CHAPTERS.map((chapter, idx) => (
          <section
            key={chapter.heading}
            ref={(el) => {
              sectionRefs.current[idx] = el;
            }}
            style={{
              minHeight: "100%",
              height: "100vh",
              scrollSnapAlign: "start",
              pointerEvents: "none",
              display: "flex",
              alignItems: isMobile ? "flex-end" : "center",
              justifyContent: isMobile ? "center" : "flex-end",
              padding: isMobile ? "0 34px 18px 14px" : "0 5.5vw 0 6vw",
            }}
          >
            <article
              style={{
                pointerEvents: "auto",
                width: "min(430px, 100%)",
                maxHeight: isMobile ? "46vh" : "80vh",
                overflow: "auto",
                background: "linear-gradient(155deg, rgba(34, 26, 24, 0.92), rgba(20, 16, 15, 0.94))",
                backdropFilter: "blur(24px) saturate(150%)",
                WebkitBackdropFilter: "blur(24px) saturate(150%)",
                padding: isMobile ? "18px" : "24px 26px",
                borderRadius: "20px",
                border: "1px solid rgba(243, 231, 218, 0.14)",
                borderLeft: "4px solid #e0673c",
                boxShadow:
                  "0 28px 70px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(243, 231, 218, 0.12)",
                color: "#f3e7da",
              }}
            >
              {/* Card Header Meta */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "#e0673c",
                    background: "rgba(224, 103, 60, 0.14)",
                    border: "1px solid rgba(224, 103, 60, 0.28)",
                    padding: "2px 9px",
                    borderRadius: "999px",
                  }}
                >
                  {chapter.tag}
                </span>
                <span style={{ fontSize: "12px", color: "rgba(243, 231, 218, 0.55)", fontWeight: 600 }}>
                  {String(idx + 1).padStart(2, "0")} / {CHAPTERS.length}
                </span>
              </div>

              {idx === 0 ? (
                <h1
                  style={{
                    fontFamily: "'Young Serif', Georgia, serif",
                    fontWeight: 400,
                    lineHeight: 1.15,
                    margin: "0 0 12px",
                    fontSize: isMobile ? "1.8rem" : "2.35rem",
                    color: "#f3e7da",
                  }}
                >
                  {chapter.heading}
                </h1>
              ) : (
                <h2
                  style={{
                    fontFamily: "'Young Serif', Georgia, serif",
                    fontWeight: 400,
                    lineHeight: 1.15,
                    margin: "0 0 12px",
                    fontSize: "1.65rem",
                    color: "#f3e7da",
                  }}
                >
                  {chapter.heading}
                </h2>
              )}

              {chapter.renderBody(data, onOpenResume)}

              {/* Card Navigation Footer */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                  marginTop: "16px",
                  paddingTop: "12px",
                  borderTop: "1px solid rgba(243, 231, 218, 0.1)",
                }}
              >
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => goToChapter(idx - 1)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "10px",
                    border: "1px solid rgba(243, 231, 218, 0.16)",
                    background: "rgba(243, 231, 218, 0.05)",
                    color: idx === 0 ? "rgba(243, 231, 218, 0.3)" : "#f3e7da",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: idx === 0 ? "default" : "pointer",
                  }}
                >
                  ← Prev
                </button>
                <span style={{ fontSize: "11px", color: "rgba(243, 231, 218, 0.5)" }}>
                  Scroll or ↑ ↓
                </span>
                <button
                  type="button"
                  disabled={idx === CHAPTERS.length - 1}
                  onClick={() => goToChapter(idx + 1)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "10px",
                    border: "1px solid rgba(224, 103, 60, 0.45)",
                    background:
                      idx === CHAPTERS.length - 1
                        ? "rgba(243, 231, 218, 0.05)"
                        : "rgba(224, 103, 60, 0.24)",
                    color: idx === CHAPTERS.length - 1 ? "rgba(243, 231, 218, 0.3)" : "#fff7ed",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: idx === CHAPTERS.length - 1 ? "default" : "pointer",
                  }}
                >
                  Next →
                </button>
              </div>
            </article>
          </section>
        ))}
      </main>
    </div>
  );
}
