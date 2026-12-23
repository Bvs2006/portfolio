import { useState, useEffect, useRef, useCallback, FormEvent } from "react";
import {
  PortfolioSnapshot,
  AgentReply,
  RobotForm,
  GUIDED_TOUR_STEPS,
  answerPortfolioQuery,
} from "../utils/portfolioAgentEngine";

interface PortfolioRobotAgentProps {
  data: PortfolioSnapshot;
  isDark: boolean;
}

const QUICK_TOPICS = [
  { label: "Intro", query: "Introduce Srujith" },
  { label: "Experience", query: "Tell me about his experience" },
  { label: "Projects", query: "Explain his projects" },
  { label: "Skills", query: "What are his skills?" },
  { label: "Live Stats", query: "Show competitive programming stats" },
  { label: "Certifications", query: "List certifications" },
  { label: "Contact", query: "How to contact Srujith?" },
];

const FORM_LABELS: Record<RobotForm, string> = {
  scout: "SCOUT FORM",
  scholar: "SCHOLAR CORE",
  mecha: "MECHA BUILDER",
  architect: "ARCHITECT CUBE",
  matrix: "MATRIX NODE",
  sentinel: "SENTINEL SHIELD",
  trophy: "CHAMPION V-FIN",
  comms: "COMMS SATELLITE",
  guard: "GUARD LOCK",
};

function RobotSvg({
  form,
  isSpeaking,
  accentColor,
  isDark,
  size = 44,
}: {
  form: RobotForm;
  isSpeaking: boolean;
  accentColor: string;
  isDark: boolean;
  size?: number;
}) {
  const shellFill = isDark ? "#0b1914" : "#f8fafc";
  const earFill = isDark ? "#1e293b" : "#cbd5e1";

  const renderFormBackdrop = () => {
    switch (form) {
      case "scholar":
        return (
          <circle
            cx="32"
            cy="33"
            r="27"
            stroke={accentColor}
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.65"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 32 33"
              to="360 32 33"
              dur="14s"
              repeatCount="indefinite"
            />
          </circle>
        );
      case "matrix":
        return (
          <g fill={accentColor} opacity="0.85">
            <circle cx="8" cy="14" r="2.3" />
            <circle cx="56" cy="14" r="2.3" />
            <circle cx="8" cy="52" r="2.3" />
            <circle cx="56" cy="52" r="2.3" />
            <line x1="8" y1="14" x2="17" y2="20" stroke={accentColor} strokeWidth="1" opacity="0.5" />
            <line x1="56" y1="14" x2="47" y2="20" stroke={accentColor} strokeWidth="1" opacity="0.5" />
            <line x1="8" y1="52" x2="17" y2="46" stroke={accentColor} strokeWidth="1" opacity="0.5" />
            <line x1="56" y1="52" x2="47" y2="46" stroke={accentColor} strokeWidth="1" opacity="0.5" />
          </g>
        );
      case "comms":
        return (
          <g stroke={accentColor} strokeWidth="1.5" fill="none" opacity="0.75">
            <path d="M22 9 Q32 2 42 9">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="1.4s" repeatCount="indefinite" />
            </path>
            <path d="M17 13 Q32 4 47 13">
              <animate attributeName="opacity" values="0.15;0.85;0.15" dur="1.4s" begin="0.3s" repeatCount="indefinite" />
            </path>
          </g>
        );
      default:
        return null;
    }
  };

  const renderAntenna = () => {
    if (form === "trophy") {
      return (
        <g stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M32 14 L22 5 L27 14" />
          <path d="M32 14 L42 5 L37 14" />
          <circle cx="32" cy="11" r="2.2" fill={accentColor} />
        </g>
      );
    }
    if (form === "comms") {
      return (
        <g stroke={accentColor} strokeWidth="2" strokeLinecap="round">
          <line x1="23" y1="14" x2="19" y2="6" />
          <circle cx="19" cy="6" r="2.3" fill={accentColor} />
          <line x1="41" y1="14" x2="45" y2="6" />
          <circle cx="45" cy="6" r="2.3" fill={accentColor} />
        </g>
      );
    }
    if (form === "sentinel") {
      return (
        <polygon
          points="32,4 37,11 32,15 27,11"
          fill={accentColor}
          opacity="0.9"
        />
      );
    }
    return (
      <g>
        <line x1="32" y1="6" x2="32" y2="14" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="5.5" r="3" fill={accentColor}>
          <animate
            attributeName="opacity"
            values="1;0.35;1"
            dur={isSpeaking ? "0.55s" : "1.8s"}
            repeatCount="indefinite"
          />
        </circle>
      </g>
    );
  };

  const renderChassis = () => {
    switch (form) {
      case "architect":
        return (
          <polygon
            points="16,14 48,14 54,24 54,44 48,52 16,52 10,44 10,24"
            fill={shellFill}
            stroke={accentColor}
            strokeWidth="2"
          />
        );
      case "mecha":
        return (
          <g>
            <path
              d="M12 20 L20 14 L44 14 L52 20 L54 46 L45 52 L19 52 L10 46 Z"
              fill={shellFill}
              stroke={accentColor}
              strokeWidth="2.2"
            />
            <rect x="6" y="42" width="8" height="10" rx="2" fill={earFill} stroke={accentColor} strokeWidth="1.4" />
            <rect x="50" y="42" width="8" height="10" rx="2" fill={earFill} stroke={accentColor} strokeWidth="1.4" />
          </g>
        );
      case "sentinel":
        return (
          <path
            d="M12 16 Q32 11 52 16 L51 39 Q50 49 32 54 Q14 49 13 39 Z"
            fill={shellFill}
            stroke={accentColor}
            strokeWidth="2.2"
          />
        );
      case "guard":
        return (
          <polygon
            points="14,15 50,15 54,32 48,51 16,51 10,32"
            fill={shellFill}
            stroke={accentColor}
            strokeWidth="2.4"
          />
        );
      case "matrix":
        return (
          <polygon
            points="32,12 52,22 52,44 32,54 12,44 12,22"
            fill={shellFill}
            stroke={accentColor}
            strokeWidth="2"
          />
        );
      default:
        return (
          <rect
            x="11"
            y="14"
            width="42"
            height="38"
            rx={form === "scholar" ? "19" : "12"}
            fill={shellFill}
            stroke={accentColor}
            strokeWidth="2"
          />
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", transition: "all 0.35s ease" }}
    >
      {renderFormBackdrop()}
      {renderAntenna()}

      {/* Side Ear Pods (for non-mecha/sentinel forms) */}
      {form !== "mecha" && form !== "sentinel" && (
        <>
          <rect x="6" y="25" width="5" height="16" rx="2.5" fill={earFill} stroke={accentColor} strokeWidth="1.4" />
          <rect x="53" y="25" width="5" height="16" rx="2.5" fill={earFill} stroke={accentColor} strokeWidth="1.4" />
        </>
      )}

      {renderChassis()}

      {/* Inner Visor Screen */}
      <rect
        x="16"
        y="21"
        width="32"
        height="22"
        rx={form === "architect" || form === "mecha" ? "4" : "7"}
        fill="#050b09"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
      />

      {/* Blinking LED Eyes (angular when guard/mecha) */}
      {form === "guard" ? (
        <g fill={accentColor}>
          <polygon points="21,26 28,28 27,32 21,31" />
          <polygon points="43,26 36,28 37,32 43,31" />
        </g>
      ) : (
        <>
          <rect x="22" y="26" width="5" height="6" rx={form === "architect" ? "1" : "2.5"} fill={accentColor}>
            <animate
              attributeName="height"
              values="6;6;1;6;6"
              keyTimes="0;0.88;0.92;0.96;1"
              dur="4s"
              repeatCount="indefinite"
            />
          </rect>
          <rect x="37" y="26" width="5" height="6" rx={form === "architect" ? "1" : "2.5"} fill={accentColor}>
            <animate
              attributeName="height"
              values="6;6;1;6;6"
              keyTimes="0;0.88;0.92;0.96;1"
              dur="4s"
              repeatCount="indefinite"
            />
          </rect>
        </>
      )}

      {/* Voice Equalizer Mouth */}
      {isSpeaking ? (
        <g fill={accentColor}>
          <rect x="23" y="36" width="2.5" height="4" rx="1">
            <animate attributeName="height" values="2;6;2" dur="0.35s" repeatCount="indefinite" />
            <animate attributeName="y" values="37;35;37" dur="0.35s" repeatCount="indefinite" />
          </rect>
          <rect x="27.5" y="35" width="2.5" height="6" rx="1">
            <animate attributeName="height" values="6;2;6" dur="0.28s" repeatCount="indefinite" />
            <animate attributeName="y" values="35;37;35" dur="0.28s" repeatCount="indefinite" />
          </rect>
          <rect x="32" y="36" width="2.5" height="4" rx="1">
            <animate attributeName="height" values="3;7;3" dur="0.32s" repeatCount="indefinite" />
            <animate attributeName="y" values="36.5;34.5;36.5" dur="0.32s" repeatCount="indefinite" />
          </rect>
          <rect x="36.5" y="35" width="2.5" height="6" rx="1">
            <animate attributeName="height" values="5;2;5" dur="0.4s" repeatCount="indefinite" />
            <animate attributeName="y" values="35.5;37;35.5" dur="0.4s" repeatCount="indefinite" />
          </rect>
        </g>
      ) : (
        <line
          x1="25"
          y1="38"
          x2="39"
          y2="38"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
      )}

      {/* Neck Base */}
      <rect x="24" y="54" width="16" height="3.5" rx="1.75" fill={accentColor} opacity="0.6" />
    </svg>
  );
}

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

export default function PortfolioRobotAgent({ data, isDark }: PortfolioRobotAgentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [query, setQuery] = useState("");
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [lastQuery, setLastQuery] = useState<string>("System Ready");
  const [dockTargetId, setDockTargetId] = useState<string | null>(null);
  const [dockPos, setDockPos] = useState<{ left: number; top: number } | null>(null);
  const [highlightBox, setHighlightBox] = useState<RectBox | null>(null);

  const [reply, setReply] = useState<AgentReply>(() => ({
    text: `Hello! I'm Srujith's Portfolio Agent. Click any topic or ask about a specific project—I'll glide right to the card, morph my chassis, and explain it aloud.`,
    speechText: `Hello! I am Srujith's Portfolio Agent. Ask me anything about his portfolio.`,
    sectionId: "about",
    robotForm: "scout",
    sectionLabel: "View About",
  }));

  const inputRef = useRef<HTMLInputElement>(null);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      if (!voiceEnabled) {
        setIsSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.03;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en/i.test(v.lang) && /natural|google|microsoft|zira|aria/i.test(v.name)) ||
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) utterance.voice = preferred;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [voiceEnabled]
  );

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  // Compute docked viewport position next to the active card or section
  const updateDockCoordinates = useCallback(() => {
    if (!dockTargetId || !isOpen) {
      setDockPos(null);
      setHighlightBox(null);
      return;
    }

    const el = document.getElementById(dockTargetId);
    if (!el) {
      setDockPos(null);
      setHighlightBox(null);
      return;
    }

    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const panelWidth = Math.min(380, vw - 24);
    const panelHeight = 395;

    // Highlight box only when targeting a specific card (or compact element)
    if (dockTargetId.startsWith("project-card-")) {
      setHighlightBox({
        top: rect.top - 6,
        left: rect.left - 6,
        width: rect.width + 12,
        height: rect.height + 12,
      });
    } else {
      setHighlightBox(null);
    }

    // Place HUD beside the card if room exists, otherwise anchor cleanly inside viewport
    let targetLeft = rect.right + 18;
    if (targetLeft + panelWidth > vw - 16) {
      targetLeft = rect.left - panelWidth - 18;
    }
    if (targetLeft < 16) {
      targetLeft = Math.max(16, Math.min(vw - panelWidth - 16, rect.left + 12));
    }

    let targetTop = rect.top + 16;
    if (dockTargetId.startsWith("project-card-")) {
      targetTop = rect.top + rect.height / 2 - panelHeight / 2;
    }
    targetTop = Math.max(76, Math.min(vh - panelHeight - 20, targetTop));

    setDockPos({ left: targetLeft, top: targetTop });
  }, [dockTargetId, isOpen]);

  useEffect(() => {
    updateDockCoordinates();
    if (!dockTargetId || !isOpen) return;

    const handleUpdate = () => updateDockCoordinates();
    window.addEventListener("scroll", handleUpdate, { passive: true });
    window.addEventListener("resize", handleUpdate);
    const timer = setInterval(handleUpdate, 180);

    return () => {
      window.removeEventListener("scroll", handleUpdate);
      window.removeEventListener("resize", handleUpdate);
      clearInterval(timer);
    };
  }, [dockTargetId, isOpen, updateDockCoordinates]);

  const scrollToTarget = (targetId?: string) => {
    if (!targetId) return;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: targetId.startsWith("project-card-") ? "center" : "start",
      });
    }
  };

  const applyReply = (nextReply: AgentReply, label: string) => {
    setLastQuery(label);
    setReply(nextReply);
    if (nextReply.targetId) {
      setDockTargetId(nextReply.targetId);
      scrollToTarget(nextReply.targetId);
    }
    speakText(nextReply.speechText);
  };

  const runQuery = (textQuery: string) => {
    setTourIndex(null);
    const nextReply = answerPortfolioQuery(textQuery, data);
    applyReply(nextReply, textQuery);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    runQuery(trimmed);
    setQuery("");
  };

  const runTourStep = (index: number) => {
    const step = GUIDED_TOUR_STEPS[index];
    if (!step) return;
    setTourIndex(index);
    const nextReply = step.buildReply(data);
    applyReply(nextReply, `Tour · ${step.title}`);
  };

  const dockHome = () => {
    setDockTargetId(null);
    setDockPos(null);
    setHighlightBox(null);
    setTourIndex(null);
    setReply((prev) => ({ ...prev, robotForm: "scout" }));
  };

  const toggleVoice = () => {
    if (voiceEnabled) {
      stopSpeech();
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
    }
  };

  const accent = reply.outOfScope
    ? "#f59e0b"
    : reply.accentColor || (isDark ? "#10b981" : "#4f46e5");

  const panelBg = isDark ? "rgba(6, 18, 13, 0.94)" : "rgba(255, 255, 255, 0.96)";
  const panelBorder = reply.outOfScope
    ? "rgba(245, 158, 11, 0.5)"
    : `${accent}55`;
  const textMain = isDark ? "#ecfdf5" : "#0f172a";
  const textMuted = isDark ? "#94a3b8" : "#475569";

  // Default resting corner (bottom-left) when not docked to a card
  const defaultLeft = 24;
  const defaultTop =
    typeof window !== "undefined"
      ? Math.max(76, window.innerHeight - (isOpen ? 420 : 82))
      : 600;

  const activeLeft = dockPos ? dockPos.left : defaultLeft;
  const activeTop = dockPos ? dockPos.top : defaultTop;

  return (
    <>
      {/* ── Target Card Highlight Ring ── */}
      {isOpen && highlightBox && (
        <div
          style={{
            position: "fixed",
            top: highlightBox.top,
            left: highlightBox.left,
            width: highlightBox.width,
            height: highlightBox.height,
            borderRadius: "30px",
            border: `2px solid ${accent}`,
            boxShadow: `0 0 35px ${accent}44, inset 0 0 20px ${accent}1a`,
            pointerEvents: "none",
            zIndex: 80,
            transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "-11px",
              left: "20px",
              background: accent,
              color: "#ffffff",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.62rem",
              fontWeight: 800,
              padding: "2px 8px",
              borderRadius: "999px",
              letterSpacing: "0.06em",
            }}
          >
            BOT LOCKED · {FORM_LABELS[reply.robotForm]}
          </span>
        </div>
      )}

      {/* ── Moving Robot & HUD Container ── */}
      <div
        style={{
          position: "fixed",
          left: `${activeLeft}px`,
          top: `${activeTop}px`,
          zIndex: 85,
          fontFamily: "'Inter', sans-serif",
          transition:
            "left 0.65s cubic-bezier(0.22, 1, 0.36, 1), top 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* ── Robot HUD Console ── */}
        {isOpen && (
          <div
            style={{
              width: "min(380px, calc(100vw - 2rem))",
              marginBottom: "0.7rem",
              borderRadius: "18px",
              background: panelBg,
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              border: `1px solid ${panelBorder}`,
              boxShadow: isDark
                ? `0 24px 60px rgba(0,0,0,0.8), 0 0 32px ${accent}28`
                : `0 24px 50px rgba(15, 23, 42, 0.18), 0 0 24px ${accent}22`,
              overflow: "hidden",
              animation: "widgetPop 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {/* HUD Top Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.7rem 0.85rem",
                borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"}`,
                background: `${accent}14`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                <RobotSvg
                  form={reply.robotForm}
                  isSpeaking={isSpeaking}
                  accentColor={accent}
                  isDark={isDark}
                  size={34}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.84rem",
                      color: textMain,
                      lineHeight: 1.1,
                    }}
                  >
                    SRUJITH-BOT
                  </div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6rem",
                      color: accent,
                      letterSpacing: "0.04em",
                      marginTop: "2px",
                    }}
                  >
                    {isSpeaking ? "● SPEAKING" : `● ${FORM_LABELS[reply.robotForm]}`}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                {dockPos && (
                  <button
                    type="button"
                    onClick={dockHome}
                    title="Return robot to home corner"
                    style={{
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.14)"}`,
                      background: "transparent",
                      color: textMain,
                      borderRadius: "8px",
                      padding: "0.28rem 0.48rem",
                      fontSize: "0.66rem",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    ⌂ DOCK
                  </button>
                )}

                <button
                  type="button"
                  onClick={toggleVoice}
                  title={voiceEnabled ? "Mute robot voice" : "Enable robot voice"}
                  style={{
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)"}`,
                    background: voiceEnabled ? `${accent}22` : "transparent",
                    color: voiceEnabled ? accent : textMuted,
                    borderRadius: "8px",
                    padding: "0.28rem 0.48rem",
                    fontSize: "0.66rem",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {voiceEnabled ? "🔊 ON" : "🔇"}
                </button>

                <button
                  type="button"
                  onClick={() => runTourStep(0)}
                  title="Start guided portfolio tour"
                  style={{
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)"}`,
                    background: tourIndex !== null ? `${accent}22` : "transparent",
                    color: tourIndex !== null ? accent : textMain,
                    borderRadius: "8px",
                    padding: "0.28rem 0.48rem",
                    fontSize: "0.66rem",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  ▶ TOUR
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setIsOpen(false);
                    dockHome();
                  }}
                  aria-label="Close robot console"
                  style={{
                    border: "none",
                    background: "transparent",
                    color: textMuted,
                    fontSize: "1.1rem",
                    lineHeight: 1,
                    cursor: "pointer",
                    padding: "0.2rem 0.3rem",
                  }}
                >
                  ×
                </button>
              </div>
            </div>

            {/* Readout Screen */}
            <div style={{ padding: "0.8rem 0.85rem" }}>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.64rem",
                  color: textMuted,
                  marginBottom: "0.42rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>QUERY // {lastQuery.toUpperCase()}</span>
                {isSpeaking ? (
                  <button
                    type="button"
                    onClick={stopSpeech}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#f43f5e",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.64rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    ■ STOP
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => speakText(reply.speechText)}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: accent,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.64rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    🔊 SPEAK
                  </button>
                )}
              </div>

              <div
                style={{
                  background: isDark ? "rgba(0, 0, 0, 0.35)" : "rgba(241, 245, 249, 0.85)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(15,23,42,0.08)"}`,
                  borderRadius: "12px",
                  padding: "0.7rem 0.8rem",
                  color: textMain,
                  fontSize: "0.8rem",
                  lineHeight: 1.52,
                  maxHeight: "135px",
                  overflowY: "auto",
                }}
              >
                {reply.text}
              </div>

              {/* Section Jump & Guided Tour Controls */}
              {(reply.targetId || tourIndex !== null) && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                    marginTop: "0.55rem",
                    flexWrap: "wrap",
                  }}
                >
                  {reply.targetId && (
                    <button
                      type="button"
                      onClick={() => scrollToTarget(reply.targetId)}
                      style={{
                        border: `1px solid ${accent}44`,
                        background: `${accent}18`,
                        color: accent,
                        borderRadius: "8px",
                        padding: "0.28rem 0.6rem",
                        fontSize: "0.68rem",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {reply.sectionLabel || "Focus Card"} ⌖
                    </button>
                  )}

                  {tourIndex !== null && (
                    <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginLeft: "auto" }}>
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.64rem",
                          color: textMuted,
                        }}
                      >
                        {tourIndex + 1}/{GUIDED_TOUR_STEPS.length}
                      </span>
                      <button
                        type="button"
                        disabled={tourIndex === 0}
                        onClick={() => runTourStep(tourIndex - 1)}
                        style={{
                          border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)"}`,
                          background: "transparent",
                          color: tourIndex === 0 ? textMuted : textMain,
                          opacity: tourIndex === 0 ? 0.45 : 1,
                          borderRadius: "7px",
                          padding: "0.24rem 0.5rem",
                          fontSize: "0.68rem",
                          cursor: tourIndex === 0 ? "default" : "pointer",
                        }}
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          tourIndex < GUIDED_TOUR_STEPS.length - 1
                            ? runTourStep(tourIndex + 1)
                            : dockHome()
                        }
                        style={{
                          border: `1px solid ${accent}55`,
                          background: `${accent}22`,
                          color: accent,
                          borderRadius: "7px",
                          padding: "0.24rem 0.55rem",
                          fontSize: "0.68rem",
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {tourIndex < GUIDED_TOUR_STEPS.length - 1 ? "NEXT →" : "DONE ✓"}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Quick Explain Chips */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.32rem",
                  marginTop: "0.65rem",
                }}
              >
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => runQuery(topic.query)}
                    style={{
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.1)"}`,
                      background: isDark ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.04)",
                      color: textMain,
                      borderRadius: "999px",
                      padding: "0.24rem 0.58rem",
                      fontSize: "0.68rem",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              {/* Command Input */}
              <form
                onSubmit={handleSubmit}
                style={{
                  display: "flex",
                  gap: "0.4rem",
                  marginTop: "0.65rem",
                }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask about Srujith or any project..."
                  style={{
                    flex: 1,
                    background: isDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.04)",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.14)"}`,
                    borderRadius: "10px",
                    padding: "0.48rem 0.68rem",
                    color: textMain,
                    fontSize: "0.76rem",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    border: "none",
                    background: accent,
                    color: "#ffffff",
                    borderRadius: "10px",
                    padding: "0.48rem 0.8rem",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    fontSize: "0.7rem",
                    cursor: "pointer",
                  }}
                >
                  ASK
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ── Floating Morphing Robot Launcher ── */}
        <button
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setTimeout(() => inputRef.current?.focus(), 80);
          }}
          aria-label="Toggle Srujith Portfolio Robot Agent"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            padding: "0.45rem 0.85rem 0.45rem 0.5rem",
            borderRadius: "999px",
            background: isDark ? "rgba(10, 24, 18, 0.92)" : "rgba(255, 255, 255, 0.94)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: `1px solid ${panelBorder}`,
            boxShadow: isDark
              ? `0 12px 35px rgba(0, 0, 0, 0.65), 0 0 22px ${accent}38`
              : `0 12px 30px rgba(99, 102, 241, 0.18), 0 0 18px ${accent}22`,
            cursor: "pointer",
            animation: "floatSubtle 4s ease-in-out infinite",
            transition: "all 0.25s ease",
          }}
        >
          <RobotSvg
            form={reply.robotForm}
            isSpeaking={isSpeaking}
            accentColor={accent}
            isDark={isDark}
            size={38}
          />
          <div style={{ textAlign: "left" }}>
            <div
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: "0.78rem",
                color: textMain,
                lineHeight: 1.1,
              }}
            >
              {isOpen ? "Hide Agent" : "Ask Srujith-Bot"}
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.58rem",
                color: accent,
                letterSpacing: "0.04em",
                marginTop: "2px",
              }}
            >
              {isSpeaking ? "SPEAKING..." : FORM_LABELS[reply.robotForm]}
            </div>
          </div>
        </button>
      </div>
    </>
  );
}
