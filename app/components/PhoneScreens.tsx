"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Real screenshots of the Pocketwize app (made with a demo account and example data),
// one per tab, in light and dark mode. Files live in public/screens/<key>-<mode>.webp.
// The status bar is cut from the screenshots; the frame draws its own so all match.

export type ScreenKey = "dashboard" | "coach" | "goals" | "budgets" | "insights";
export type Mode = "light" | "dark";

// Colour of the app's top bar on each screen, so the frame's status bar blends in.
const STATUS_BG: Record<Mode, Partial<Record<ScreenKey, string>> & { default: string }> = {
  dark: { default: "#1a1d24", dashboard: "#0d0f14", coach: "#000000" },
  light: { default: "#ffffff" },
};

export function IPhone({
  children,
  className = "",
  statusBg = "#000",
  mode = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  statusBg?: string;
  mode?: Mode;
}) {
  const ink = mode === "dark" ? "#ffffff" : "#0b0b0d";
  return (
    <div
      className={`relative aspect-[600/1290] rounded-[2.6rem] bg-[#0b0b0d] p-[9px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/10 ${className}`}
    >
      <div
        className="relative flex h-full w-full flex-col overflow-hidden rounded-[2.1rem] transition-colors duration-700"
        style={{ backgroundColor: statusBg }}
      >
        {/* Dynamic Island */}
        <div className="absolute top-2 left-1/2 z-20 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        <div
          className="flex h-[30px] shrink-0 items-center justify-between px-6 pt-1 text-[10px] font-semibold transition-colors duration-700"
          style={{ color: ink }}
        >
          <span>9:41</span>
          <span className="flex items-center gap-1" aria-hidden>
            <svg width="14" height="9" viewBox="0 0 14 9" fill="currentColor">
              <rect x="0" y="6" width="2.4" height="3" rx="0.6" />
              <rect x="3.8" y="4" width="2.4" height="5" rx="0.6" />
              <rect x="7.6" y="2" width="2.4" height="7" rx="0.6" />
              <rect x="11.4" y="0" width="2.4" height="9" rx="0.6" />
            </svg>
            <span
              className="relative h-[8px] w-[16px] rounded-[2.5px] border"
              style={{ borderColor: ink }}
            >
              <span className="absolute inset-[1px] rounded-[1px]" style={{ backgroundColor: ink }} />
            </span>
          </span>
        </div>
        <div className="relative min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

/** One app screen, light and dark stacked; the one for `mode` fades in. */
export function PhoneScreen({
  screen,
  mode,
  priority = false,
}: {
  screen: ScreenKey;
  mode: Mode;
  priority?: boolean;
}) {
  return (
    <>
      {(["light", "dark"] as const).map((m) => (
        <Image
          key={m}
          src={`/screens/${screen}-${m}.webp`}
          alt=""
          width={600}
          height={1222}
          priority={priority}
          sizes="(min-width: 1024px) 285px, 260px"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
            m === mode ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}

/** Light ↔ dark on a loop; tapping the switch picks one and keeps the loop going from there. */
export function useModeLoop(everyMs = 4000) {
  const [mode, setMode] = useState<Mode>("light");
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setMode((m) => (m === "light" ? "dark" : "light")), everyMs);
    return () => clearInterval(t);
  }, [everyMs, tick]);
  const pick = (m: Mode) => {
    setMode(m);
    setTick((n) => n + 1);
  };
  return { mode, pick };
}

export function statusBgFor(screen: ScreenKey, mode: Mode) {
  return STATUS_BG[mode][screen] ?? STATUS_BG[mode].default;
}

/** Real app phone: frame + screen, with the light/dark loop built in. */
export function AppPhone({
  screen,
  className = "",
  mode,
  priority,
}: {
  screen: ScreenKey;
  className?: string;
  mode: Mode;
  priority?: boolean;
}) {
  return (
    <IPhone className={className} statusBg={statusBgFor(screen, mode)} mode={mode}>
      <PhoneScreen screen={screen} mode={mode} priority={priority} />
    </IPhone>
  );
}

export function ModeSwitch({
  mode,
  onPick,
  tone = "dark",
}: {
  mode: Mode;
  onPick: (m: Mode) => void;
  tone?: "dark" | "light";
}) {
  const base =
    tone === "dark"
      ? "border-white/15 bg-white/[0.06] text-white/70"
      : "border-line bg-paper text-mute";
  const on = tone === "dark" ? "bg-white text-brand" : "bg-ink text-paper";
  return (
    <div
      role="group"
      aria-label="App appearance"
      className={`inline-flex rounded-full border p-1 text-[12px] font-medium ${base}`}
    >
      {(["light", "dark"] as const).map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={mode === m}
          onClick={() => onPick(m)}
          className={`rounded-full px-3 py-1 capitalize transition-colors ${mode === m ? on : ""}`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}

/** A real app phone that loops light ↔ dark by itself, with the switch under it. */
export function LoopingPhone({
  screen,
  className = "",
  tone = "light",
}: {
  screen: ScreenKey;
  className?: string;
  tone?: "dark" | "light";
}) {
  const { mode, pick } = useModeLoop();
  return (
    <div className="flex flex-col items-center gap-5">
      <AppPhone screen={screen} mode={mode} className={className} />
      <ModeSwitch mode={mode} onPick={pick} tone={tone} />
    </div>
  );
}
