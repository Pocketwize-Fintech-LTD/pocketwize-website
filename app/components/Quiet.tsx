"use client";

import Image from "next/image";
import { useState } from "react";
import Container from "./Container";
import Reveal from "./Reveal";
import logoMark from "../../public/logo-mark.png";

// Pocketwize only speaks up when something actually changed. These are the
// kinds of alerts it would send — tap the top card to dismiss and reveal
// the next.
const insights: string[] = [
  "Your food spending is 22% higher than usual this month.",
  "You saved 44% this month — that's 24 points above your goal.",
  "Net +₦155,000 for June. You earned more than you spent.",
  "Heads up: your rent goal is 4 days from its deadline.",
];

export default function Quiet() {
  const [index, setIndex] = useState(0);

  const dismiss = () => setIndex((v) => Math.min(v + 1, insights.length));

  const done = index >= insights.length;

  // Render each card keyed by its own identity so React keeps the same DOM
  // node across renders — then its slot (pos) changes and CSS transitions the
  // card smoothly into place. We include the just-dismissed card (pos -1) so it
  // can glide up and fade out instead of vanishing.
  const first = Math.max(0, index - 1);
  const last = Math.min(insights.length - 1, index + 2);
  const cards: number[] = [];
  for (let i = first; i <= last; i += 1) cards.push(i);

  return (
    <section
      id="quiet"
      className="relative overflow-hidden border-y border-line bg-cream/40 py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mask-[radial-gradient(70%_60%_at_50%_0%,black,transparent)] pw-grid-bg opacity-50"
      />
      <Container size="default" className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: headline + paragraphs */}
          <Reveal className="flex flex-col">
            <h2 className="pw-display text-[38px] font-medium leading-[1.06] text-ink sm:text-[50px] lg:text-[56px]">
              You shouldn&apos;t have to check your finances every day.
            </h2>
            <p className="mt-7 max-w-md text-[17px] leading-[1.7] text-mute">
              Pocketwize watches the patterns and tells you when something
              changes. No badge spam and no daily guilt trips.
            </p>
            <p className="mt-4 max-w-md text-[17px] leading-[1.7] text-mute">
              If it isn&apos;t worth interrupting you for, we don&apos;t.
            </p>
          </Reveal>

          {/* Right: interactive notification stack */}
          <Reveal delay={120} className="flex flex-col items-center lg:items-start">
            <div className="relative h-[124px] w-full max-w-sm">
              {/* Empty state: every alert cleared. */}
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-line bg-paper/60 text-center transition-opacity duration-300 ${
                  done ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <p className="text-[15px] font-medium text-ink">
                  All caught up. That&apos;s the point.
                </p>
                <button
                  type="button"
                  onClick={() => setIndex(0)}
                  className="mt-3 rounded-full border border-line px-4 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  Show them again
                </button>
              </div>

              {cards.map((i) => {
                const pos = i - index; // -1 = leaving, 0 = top, 1/2 = behind
                const isTop = pos === 0;
                const leaving = pos < 0;
                const text = insights[i];
                // Each slot: how far down, how much smaller, how faded.
                const offsetByPos: Record<number, number> = {
                  [-1]: 38, // dismissed card recedes down, below the stack
                  0: 0,
                  1: 12,
                  2: 24,
                };
                const scale = leaving ? 0.86 : 1 - pos * 0.05;
                const opacity = leaving ? 0 : pos === 0 ? 1 : pos === 1 ? 0.6 : 0.3;

                return (
                  <button
                    key={i}
                    type="button"
                    onClick={isTop ? dismiss : undefined}
                    aria-label={isTop ? "Dismiss notification" : undefined}
                    tabIndex={isTop ? 0 : -1}
                    aria-hidden={!isTop}
                    className={`absolute left-0 right-0 top-0 rounded-2xl border border-line bg-paper p-3.5 text-left ${
                      isTop ? "cursor-pointer" : "pointer-events-none"
                    }`}
                    style={{
                      transform: `translate3d(0, ${offsetByPos[pos] ?? 28}px, 0) scale(${scale})`,
                      opacity,
                      zIndex: leaving ? 0 : 10 - pos, // dismissed card tucks behind
                      boxShadow:
                        pos === 0
                          ? "0 18px 40px -18px rgba(11,15,25,0.28)"
                          : "var(--shadow-soft)",
                      willChange: "transform, opacity",
                      transition:
                        "transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease",
                    }}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-primary-soft">
                        <Image
                          src={logoMark}
                          alt=""
                          aria-hidden
                          sizes="20px"
                          className="h-5 w-5 select-none"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[13px] font-semibold text-ink">
                            Pocketwize
                          </span>
                          <span className="text-[12px] text-mute">now</span>
                        </div>
                        <p className="mt-0.5 text-[13px] leading-[1.45] text-ink-soft">
                          {text}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <p
              className={`mt-3 text-[13px] text-mute transition-opacity duration-300 ${
                done ? "opacity-0" : "opacity-100"
              }`}
            >
              Tap a card to dismiss it.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
