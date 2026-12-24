"use client";

import { useState } from "react";

// Light/dark switch for the app screens in the showcase. The screens themselves are real
// screenshots of the app inside the hero's iPhone: public/screens/phone-<screen>-<mode>.webp.

export type Mode = "light" | "dark";

/** Light or dark, changed only when the visitor taps the switch (owner, 24 Dec 2026). */
export function useAppMode(initial: Mode = "light") {
  const [mode, pick] = useState<Mode>(initial);
  return { mode, pick };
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
