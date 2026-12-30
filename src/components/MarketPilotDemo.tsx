import React, { useState, useEffect, useRef } from "react";

interface ChatTurn {
  id: number;
  sender: "user" | "bot";
  time: string;
  text: string;
  buttons?: string[];
}

const DEMO_TURNS: ChatTurn[] = [
  {
    id: 1,
    sender: "user",
    time: "10:42",
    text: "hi",
  },
  {
    id: 2,
    sender: "bot",
    time: "10:42",
    text: "👋 Hello!\n\nHow can I help?\n• Let me know what business topic you'd like to explore.\n• I can offer quick tips, resources, or next-step guidance for your SMB.",
  },
  {
    id: 3,
    sender: "user",
    time: "10:43",
    text: "What tasks should I complete today?",
  },
  {
    id: 4,
    sender: "bot",
    time: "10:43",
    text: "😊 Today's Prioritized Tasks\n\nMedium Priority Tasks\n• Review low-stock items.\n• Review and approve 1 draft marketplace listing.\n\nLow Priority Tasks\n• Review 1 draft marketing post.",
    buttons: ["📦 View Inventory", "📝 Approve Draft"],
  },
  {
    id: 5,
    sender: "user",
    time: "10:44",
    text: "/addproduct",
  },
  {
    id: 6,
    sender: "bot",
    time: "10:44",
    text: "🤝 Product Added Confirmation\n\nProduct Details\n• Name: Rice\n• Quantity: 10 kg\n• Unit Price: ₹60 per kg",
    buttons: ["✅ Confirm", "✏️ Edit"],
  },
  {
    id: 7,
    sender: "user",
    time: "10:45",
    text: "Create a daily business report",
  },
  {
    id: 8,
    sender: "bot",
    time: "10:45",
    text: "📊 Daily Business Report – 2026-12-03\n• Business ID: 1 · Type: Grocery store\n• Location: Kakinada, Andhra Pradesh\n• Preferred Language: English (EN / TE / HI)",
  },
];

export default function MarketPilotDemo({ isDark = false }: { isDark?: boolean }) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [isTyping, setIsTyping] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPlaying) return;

    if (visibleCount >= DEMO_TURNS.length) {
      const resetTimer = setTimeout(() => {
        setVisibleCount(1);
      }, 3200);
      return () => clearTimeout(resetTimer);
    }

    const nextTurn = DEMO_TURNS[visibleCount];
    if (nextTurn.sender === "bot") {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setIsTyping(false);
        setVisibleCount((c) => c + 1);
      }, 1150);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setVisibleCount((c) => c + 1);
      }, 950);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, isPlaying]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [visibleCount, isTyping]);

  const handleReplay = () => {
    setIsTyping(false);
    setVisibleCount(1);
    setIsPlaying(true);
  };

  return (
    <div
      className={`rounded-xl border overflow-hidden shadow-lg ${
        isDark
          ? "border-[#1e2c3a] bg-[#0e1621] text-zinc-100"
          : "border-[#d6dee6] bg-[#dbe6ef] text-zinc-900"
      }`}
    >
      {/* Authentic Telegram Top Bar */}
      <div
        className={`flex items-center justify-between px-4 py-2.5 border-b ${
          isDark
            ? "bg-[#17212b] border-[#0e1621] text-zinc-100"
            : "bg-white border-[#e5e9ed] text-zinc-900"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-[#2aabee] text-white flex items-center justify-center text-xs font-bold shadow-xs">
            M
          </div>
          <div>
            <div className="text-xs font-semibold leading-tight flex items-center gap-1.5">
              <span>MarketPilot AI</span>
              <span className="rounded bg-[#2aabee]/15 px-1.5 py-0.2 text-[9px] font-medium text-[#2aabee]">
                bot
              </span>
            </div>
            <div className="text-[10px] text-[#2aabee] font-medium">
              {isTyping ? "typing..." : "LangGraph Supervisor · 10 nodes"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className={`rounded-md border px-2 py-0.5 text-[10px] font-medium cursor-pointer transition ${
              isDark
                ? "border-zinc-700 hover:bg-zinc-800"
                : "border-zinc-200 hover:bg-zinc-100"
            }`}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className={`rounded-md border px-2 py-0.5 text-[10px] font-medium cursor-pointer transition ${
              isDark
                ? "border-zinc-700 hover:bg-zinc-800"
                : "border-zinc-200 hover:bg-zinc-100"
            }`}
          >
            Replay ↻
          </button>
        </div>
      </div>

      {/* Telegram Chat Canvas */}
      <div
        ref={scrollRef}
        className="h-60 overflow-y-auto p-3.5 space-y-2.5 text-xs"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(circle at 20% 20%, rgba(42,171,238,0.06), transparent 55%)"
            : "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.45), transparent 60%), radial-gradient(circle at 20% 80%, rgba(169,203,168,0.22), transparent 55%)",
        }}
      >
        <div className="flex justify-center">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
              isDark ? "bg-[#182533]/85 text-zinc-300" : "bg-black/20 text-white"
            }`}
          >
            3 December 2026
          </span>
        </div>

        {DEMO_TURNS.slice(0, visibleCount).map((turn) => {
          const isUser = turn.sender === "user";
          return (
            <div
              key={turn.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"} animate-[fadeInUp_0.25s_ease-out]`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3 py-2 shadow-xs whitespace-pre-line leading-relaxed ${
                  isUser
                    ? isDark
                      ? "bg-[#2b5278] text-white rounded-br-xs"
                      : "bg-[#effdde] text-zinc-900 rounded-br-xs"
                    : isDark
                    ? "bg-[#182533] text-zinc-100 rounded-bl-xs"
                    : "bg-white text-zinc-800 rounded-bl-xs"
                }`}
              >
                {!isUser && (
                  <div className="text-[10px] font-semibold text-[#2aabee] mb-0.5">
                    MarketPilot AI
                  </div>
                )}
                <span>{turn.text}</span>
                <span
                  className={`float-right ml-2 mt-1 text-[9px] ${
                    isUser
                      ? isDark
                        ? "text-[#7aa5cc]"
                        : "text-[#5ea34f]"
                      : isDark
                      ? "text-zinc-400"
                      : "text-zinc-400"
                  }`}
                >
                  {turn.time}
                  {isUser ? " ✓✓" : ""}
                </span>
              </div>

              {/* Telegram Inline Keyboard Buttons */}
              {!isUser && turn.buttons && (
                <div className="mt-1 flex flex-wrap gap-1 max-w-[85%]">
                  {turn.buttons.map((btn) => (
                    <span
                      key={btn}
                      className={`rounded-lg px-2.5 py-1 text-[10px] font-medium shadow-2xs ${
                        isDark
                          ? "bg-[#182533]/90 text-[#6ab3f3] border border-[#243447]"
                          : "bg-white/90 text-[#1c8adb] border border-black/5"
                      }`}
                    >
                      {btn}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-start">
            <div
              className={`rounded-2xl rounded-bl-xs px-3 py-2 text-[11px] flex items-center gap-1 shadow-xs ${
                isDark ? "bg-[#182533] text-zinc-300" : "bg-white text-zinc-500"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#2aabee] animate-bounce" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#2aabee] animate-bounce [animation-delay:0.15s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#2aabee] animate-bounce [animation-delay:0.3s]" />
            </div>
          </div>
        )}
      </div>

      {/* Telegram Bottom Composer Bar */}
      <div
        className={`flex items-center justify-between px-3.5 py-2 border-t text-[11px] ${
          isDark
            ? "bg-[#17212b] border-[#0e1621] text-zinc-400"
            : "bg-white border-[#e5e9ed] text-zinc-400"
        }`}
      >
        <div className="flex items-center gap-2">
          <span>📎</span>
          <span>Write a message...</span>
        </div>
        <span className="text-[#2aabee] font-semibold">➤</span>
      </div>
    </div>
  );
}
