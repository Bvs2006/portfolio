import React, { useState, useEffect, useCallback, useRef } from "react";

interface SectionGuide {
  id: string;
  label: string;
  message: string;
  offsetY: number;
}

const SECTION_GUIDES: SectionGuide[] = [
  {
    id: "hero",
    label: "Hero",
    message: "Hi! I'm Srujith's guide. Explore Little World, CV, or scroll down!",
    offsetY: 0,
  },
  {
    id: "work",
    label: "Selected Work",
    message: "TORUS AI, WhistleCode & MarketPilot AI — click Architecture to inspect the flow!",
    offsetY: -10,
  },
  {
    id: "certificates",
    label: "Certificates",
    message: "Verified credentials including Red Hat RHCSA & Technical Hub Internship.",
    offsetY: -18,
  },
  {
    id: "about",
    label: "About & Skills",
    message: "Aditya University AI/ML, GSSoC 2026, Technical Skills & GitHub Streak.",
    offsetY: -24,
  },
  {
    id: "contact",
    label: "Contact",
    message: "Let's build together! Reach out via email, LinkedIn, or GitHub.",
    offsetY: -8,
  },
];

export default function AvatarGuideBot({ isDark }: { isDark: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [bubbleOpen, setBubbleOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 640 : true
  );
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const lastSpokenIdx = useRef<number>(-1);

  const speakMessage = useCallback((text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/&/g, "and");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "en-IN";

    const voices = window.speechSynthesis.getVoices();
    const isFemale = (name: string) =>
      /heera|neerja|veena|lekha|kavya|swara|kalpana|priya|zira|aria|jenny|samantha|victoria|female|woman/i.test(
        name
      );
    const maleIndianVoice =
      voices.find(
        (v) =>
          (v.lang.toLowerCase() === "en-in" || /india|indian/i.test(v.name)) &&
          /ravi|prabhat|rishi|madhur|arjun|male/i.test(v.name)
      ) ||
      voices.find(
        (v) =>
          (v.lang.toLowerCase() === "en-in" || /india|indian/i.test(v.name)) &&
          !isFemale(v.name)
      ) ||
      voices.find(
        (v) =>
          v.lang.toLowerCase().startsWith("en") &&
          /ravi|prabhat|rishi|david|mark|guy|george|daniel|ryan|male/i.test(v.name)
      ) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en") && !isFemale(v.name)) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en"));

    if (maleIndianVoice) {
      utterance.voice = maleIndianVoice;
      utterance.lang = maleIndianVoice.lang || "en-IN";
    }
    utterance.rate = 0.98;
    utterance.pitch = 0.88;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.getVoices();
    const handleVoices = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener("voiceschanged", handleVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", handleVoices);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const ids = ["work", "certificates", "about", "contact"];
      let current = 0;

      for (let i = 0; i < ids.length; i++) {
        const el = document.getElementById(ids[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.45) {
          current = i + 1;
        }
      }

      if (scrollY < 160) current = 0;
      setActiveIdx(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!voiceEnabled) return;
    if (lastSpokenIdx.current !== activeIdx) {
      lastSpokenIdx.current = activeIdx;
      const guide = SECTION_GUIDES[activeIdx] || SECTION_GUIDES[0];
      speakMessage(guide.message);
    }
  }, [activeIdx, voiceEnabled, speakMessage]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const current = SECTION_GUIDES[activeIdx] || SECTION_GUIDES[0];

  const toggleVoice = () => {
    if (voiceEnabled) {
      setVoiceEnabled(false);
      setIsSpeaking(false);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } else {
      setVoiceEnabled(true);
      lastSpokenIdx.current = activeIdx;
      speakMessage(current.message);
    }
  };

  const jumpTo = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed bottom-2.5 left-2.5 sm:bottom-5 sm:left-5 z-40 max-w-[calc(100vw-20px)] flex items-end gap-2 sm:gap-2.5 pointer-events-none select-none transition-transform duration-500 ease-out"
      style={{
        transform: `translate3d(0, ${current.offsetY}px, 0)`,
      }}
    >
      {/* 3D Pointing Avatar */}
      <button
        type="button"
        onClick={() => setBubbleOpen((o) => !o)}
        title="Toggle Srujith Bot"
        aria-label="Toggle Srujith Bot"
        className="pointer-events-auto group relative shrink-0 cursor-pointer focus:outline-none"
      >
        <img
          src="/srujith-bot.png"
          alt="Srujith 3D Guide Bot"
          className={`h-16 w-16 sm:h-28 sm:w-28 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105 ${
            isSpeaking ? "animate-pulse" : ""
          }`}
        />
      </button>

      {/* Section-Aware Speech Bubble */}
      {bubbleOpen && (
        <div
          className={`pointer-events-auto mb-2 sm:mb-5 max-w-[215px] sm:max-w-[265px] rounded-2xl border p-2.5 sm:p-3.5 shadow-xl transition-all duration-300 ${
            isDark
              ? "border-zinc-800 bg-[#111113]/95 text-zinc-100 backdrop-blur-md"
              : "border-zinc-300 bg-white/95 text-zinc-900 backdrop-blur-md"
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-orange-500">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-orange-500 ${
                  isSpeaking ? "animate-ping" : "animate-pulse"
                }`}
              />
              {isSpeaking ? "Speaking..." : current.label}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleVoice}
                title={voiceEnabled ? "Mute bot voice" : "Enable bot voice"}
                aria-label={voiceEnabled ? "Mute bot voice" : "Enable bot voice"}
                className={`rounded-md border px-1.5 py-0.5 text-[10px] font-medium cursor-pointer transition ${
                  voiceEnabled
                    ? "border-orange-500 bg-orange-500 text-white"
                    : isDark
                    ? "border-zinc-700 text-zinc-300 hover:border-orange-500"
                    : "border-zinc-300 text-zinc-700 hover:border-orange-500"
                }`}
              >
                {voiceEnabled ? "🔊 Voice On" : "🔇 Voice"}
              </button>
              <button
                type="button"
                onClick={() => setBubbleOpen(false)}
                aria-label="Minimize bot message"
                className="text-[11px] opacity-60 hover:opacity-100 cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
          <p className="text-xs leading-relaxed">{current.message}</p>

          {/* Quick Section Dots */}
          <div className="mt-2.5 flex items-center gap-1.5">
            {SECTION_GUIDES.map((sec, idx) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpTo(sec.id)}
                title={`Jump to ${sec.label}`}
                aria-label={`Jump to ${sec.label}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIdx
                    ? "w-5 bg-orange-500"
                    : "w-1.5 bg-zinc-400/50 hover:bg-orange-400"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
