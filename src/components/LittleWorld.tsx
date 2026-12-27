import { useState, useEffect, useRef, useCallback, ReactNode } from "react";
import { PortfolioSnapshot } from "../utils/portfolioAgentEngine";

interface LittleWorldProps {
  isOpen: boolean;
  onClose: () => void;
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
  renderBody: (data: PortfolioSnapshot) => ReactNode;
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
        I’m Venkata Srujith, an AI/ML engineer and full-stack developer. Scroll smoothly through
        the room, use the chapter rail, or tap any glowing spot on an object.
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
        B.Tech student in AI &amp; Machine Learning at {personalInfo.university.split(",")[0]} (CGPA{" "}
        {personalInfo.cgpa}). I build AI-powered web apps and open-source tools, and I’m a Red Hat
        Certified System Administrator.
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
    renderBody: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          {
            title: "TORUS AI",
            url: "https://torusai.vercel.app",
            desc: "Turns an idea into a project architecture, stack and build guide. Led a team of 6 in a 7-day hackathon.",
          },
          {
            title: "AgentForge",
            desc: "No-code AI automation with IBM Granite, Langflow and FastAPI.",
          },
          {
            title: "WhistleCode",
            desc: "AI automation platform that records and runs tasks.",
          },
          {
            title: "Emporium",
            desc: "Multi-vendor e-commerce with role-based sign-in.",
          },
        ].map((p) => (
          <div
            key={p.title}
            style={{
              padding: "10px 12px",
              borderRadius: "12px",
              background: "rgba(243, 231, 218, 0.04)",
              border: "1px solid rgba(243, 231, 218, 0.1)",
            }}
          >
            <div style={{ fontWeight: 600, fontSize: "0.92rem", color: "#fff7ed" }}>
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#e0673c", textDecoration: "none" }}
                >
                  {p.title} ↗
                </a>
              ) : (
                p.title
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
          { label: "Frontend & APIs", items: ["Next.js", "React", "Tailwind CSS", "FastAPI", "REST APIs"] },
          { label: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Prisma"] },
          { label: "Infra & Tools", items: ["Linux", "Shell", "Docker", "Git", "Vercel", "Cloud"] },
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
    x: 0.56,
    y: 0.5,
    zoom: 2.4,
    heading: "Languages",
    renderBody: ({ skills }) => {
      const langs = skills["Languages"] || ["Python", "TypeScript", "JavaScript", "HTML", "CSS", "C++", "Java"];
      return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {langs.map((lang) => (
            <span
              key={lang}
              style={{
                fontSize: "13px",
                fontWeight: 600,
                padding: "5px 12px",
                borderRadius: "10px",
                background: "rgba(224, 103, 60, 0.16)",
                border: "1px solid rgba(224, 103, 60, 0.35)",
                color: "#f3e7da",
              }}
            >
              {lang}
            </span>
          ))}
        </div>
      );
    },
  },
  {
    name: "ML & AI",
    tag: "ML BOOKS",
    x: 0.51,
    y: 0.24,
    zoom: 2.3,
    heading: "Machine learning and AI",
    renderBody: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <p style={{ margin: 0, color: "rgba(243, 231, 218, 0.9)" }}>
          I work with LLMs, prompt engineering, MCP and AI agents.
        </p>
        <div
          style={{
            padding: "10px 12px",
            borderRadius: "12px",
            background: "rgba(243, 231, 218, 0.04)",
            border: "1px solid rgba(243, 231, 218, 0.1)",
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "#fff7ed" }}>
            Movie Sentiment Classifier
          </div>
          <div style={{ fontSize: "0.82rem", color: "rgba(243, 231, 218, 0.78)", marginTop: "3px" }}>
            scikit-learn and TF-IDF on IMDb reviews, achieving ~87.5% accuracy.
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "DSA",
    tag: "NOTEBOOK",
    x: 0.5,
    y: 0.76,
    zoom: 2.3,
    heading: "Problem solving",
    renderBody: ({ competitiveStats }) => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ fontSize: "1.35rem", fontWeight: 700, color: "#e0673c" }}>
          {competitiveStats.totalSolved}+ Problems Solved
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
          {[
            { label: "LeetCode", val: `${competitiveStats.leetcode.solved} solved` },
            { label: "CodeChef", val: `${competitiveStats.codechef.solved} solved` },
            { label: "GeeksforGeeks", val: `${competitiveStats.geeksforgeeks.solved} solved` },
            { label: "HackerRank", val: `${competitiveStats.hackerrank.solved} solved` },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                padding: "8px 10px",
                borderRadius: "10px",
                background: "rgba(243, 231, 218, 0.05)",
                border: "1px solid rgba(243, 231, 218, 0.1)",
              }}
            >
              <div style={{ fontSize: "11px", color: "rgba(243, 231, 218, 0.65)" }}>{s.label}</div>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "#f3e7da" }}>{s.val}</div>
            </div>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: "0.84rem", color: "rgba(243, 231, 218, 0.8)" }}>
          Coursework in data structures, operating systems and web technologies.
        </p>
      </div>
    ),
  },
  {
    name: "Experience",
    tag: "HEADPHONES",
    x: 0.6,
    y: 0.77,
    zoom: 2.4,
    heading: "Experience and interests",
    renderBody: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div
          style={{
            padding: "10px 12px",
            borderRadius: "12px",
            background: "rgba(243, 231, 218, 0.05)",
            border: "1px solid rgba(224, 103, 60, 0.3)",
          }}
        >
          <div style={{ fontWeight: 600, color: "#fff7ed" }}>Full Stack Development Intern</div>
          <div style={{ fontSize: "12px", color: "#e0673c", marginTop: "2px" }}>
            Technical Hub · May – June 2026
          </div>
          <div style={{ fontSize: "0.82rem", color: "rgba(243, 231, 218, 0.82)", marginTop: "4px" }}>
            Built apps with Next.js, TypeScript and PostgreSQL, and integrated Claude and Gemini.
          </div>
        </div>
        <p style={{ margin: 0, fontSize: "0.85rem", color: "rgba(243, 231, 218, 0.85)" }}>
          Interests: AI products and open source (GSSoC 2026).
        </p>
      </div>
    ),
  },
  {
    name: "Certificates",
    tag: "CERTIFICATES",
    x: 0.84,
    y: 0.23,
    zoom: 2.2,
    heading: "Education and achievements",
    renderBody: ({ personalInfo }) => (
      <ul
        style={{
          margin: 0,
          paddingLeft: "18px",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "0.86rem",
          color: "rgba(243, 231, 218, 0.88)",
        }}
      >
        <li>{personalInfo.degree}, {personalInfo.university.split(",")[0]}</li>
        <li>RHCSA, Red Hat</li>
        <li>Claude Code and AI workflow, Anthropic / Technical Hub</li>
        <li>Cambridge English B2</li>
        <li>Microsoft Power Platform Fundamentals</li>
        <li>Microsoft Office Specialist, Excel 2019</li>
      </ul>
    ),
  },
  {
    name: "Contact",
    tag: "SMARTPHONE",
    x: 0.56,
    y: 0.63,
    zoom: 2.4,
    heading: "Say hello",
    renderBody: ({ personalInfo }) => (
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
      </div>
    ),
  },
];

export default function LittleWorld({ isOpen, onClose, data }: LittleWorldProps) {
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

    const h = index ? H : H * (mobile ? 0.56 : 0.92);
    const w = h * (16 / 9);

    const fx = W * (mobile ? 0.5 : index ? 0.34 : 0.38);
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
    sectionRefs.current[clamped]?.scrollIntoView({ behavior: "smooth" });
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
        scrollBehavior: "smooth",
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
            transition: "transform 1.05s cubic-bezier(.22, 1, .36, 1)",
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
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)",
              maskImage:
                "linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)",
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
                  style={{
                    position: "absolute",
                    transform: `translate(-50%, -50%) scale(${sceneStyle.invZoom})`,
                    width: active ? "32px" : "26px",
                    height: active ? "32px" : "26px",
                    borderRadius: "50%",
                    border: "2px solid #f3e7da",
                    background: active ? "#e0673c" : "rgba(224, 103, 60, 0.58)",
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

              {chapter.renderBody(data)}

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
