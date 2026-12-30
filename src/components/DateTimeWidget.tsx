import { useState, useEffect } from "react";

export default function DateTimeWidget({
  email,
  isDark = false,
}: {
  email: string;
  isDark?: boolean;
}) {
  const [now, setNow] = useState<Date>(() => new Date());
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const localZone =
    typeof Intl !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : "Local Time";

  const localDate = now.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const localTime = now.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const istTime = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(now);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 font-mono">
      {isOpen && (
        <div
          className={`absolute bottom-[calc(100%+10px)] right-0 w-[min(280px,calc(100vw-24px))] rounded-2xl border p-4 shadow-2xl backdrop-blur-md space-y-3 ${
            isDark
              ? "border-zinc-800 bg-[#111113]/95 text-zinc-100"
              : "border-zinc-300 bg-white/95 text-zinc-900"
          }`}
        >
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <span className="text-[10px] uppercase tracking-wider text-orange-500 font-semibold">
              Your Local Time
            </span>
            <span className="text-[10px] text-zinc-500 truncate max-w-[140px]">
              {localZone}
            </span>
          </div>

          <div>
            <div className="text-lg font-bold tracking-tight">{localTime}</div>
            <div className="text-[11px] text-zinc-500">{localDate}</div>
          </div>

          <div
            className={`rounded-xl border px-3 py-2 text-[11px] flex items-center justify-between ${
              isDark
                ? "border-zinc-800 bg-zinc-900/70 text-zinc-300"
                : "border-zinc-200 bg-zinc-50 text-zinc-700"
            }`}
          >
            <span>My Time (IST)</span>
            <span className="font-semibold text-orange-600 dark:text-orange-400">
              {istTime}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`w-full rounded-xl px-3 py-2 text-xs font-sans font-medium transition cursor-pointer ${
              isDark
                ? "bg-white text-black hover:bg-zinc-200"
                : "bg-black text-white hover:bg-zinc-800"
            }`}
          >
            {copied ? "✓ Email Copied" : `Copy ${email}`}
          </button>
        </div>
      )}

      {/* Compact Live Clock Pill (Orange) */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        title={`Local time (${localZone})`}
        aria-label="Toggle local time and date details"
        className="flex items-center gap-2 rounded-2xl border border-orange-400/70 bg-[#f95738] px-3 py-2 sm:px-3.5 sm:py-2.5 text-white shadow-lg hover:bg-[#ea4c2d] transition cursor-pointer"
      >
        <span className="h-2 w-2 rounded-full bg-white animate-pulse shrink-0" />
        <div className="text-left leading-tight">
          <div className="text-[11px] sm:text-xs font-semibold tabular-nums text-white">
            {localTime}
          </div>
          <div className="text-[9px] sm:text-[10px] text-white/85">
            {localDate}
          </div>
        </div>
      </button>
    </div>
  );
}
