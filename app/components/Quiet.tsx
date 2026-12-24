"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Container from "./Container";
import Reveal from "./Reveal";
import logoMark from "../../public/logo-mark.png";

// The kind of alerts Pocketwize sends, shown as phone notifications that keep arriving
// on a loop: the newest drops in on top and the oldest fades away. Example figures only.
const alerts: { title: string; body: string }[] = [
  { title: "Budget alert", body: "Your food spending is 22% higher than usual this month." },
  { title: "Savings win", body: "You kept 42% of what came in this month. Nice one." },
  { title: "Goal progress", body: "Rent 2027 is 60% funded. ₦360,000 to go." },
  { title: "Heads up", body: "Your DStv renewal of ₦15,700 is due on Friday." },
  { title: "Money in", body: "Salary of ₦455,000 landed in your UBA account." },
];

const EVERY_MS = 2800;
const SHOWN = 3; // cards visible in the stack

export default function Quiet() {
  // Grows forever; card n shows alerts[n % length], so the loop never ends.
  const [count, setCount] = useState(SHOWN - 1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setCount((c) => c + 1), EVERY_MS);
    return () => clearInterval(t);
  }, [paused]);

  // Newest first; one extra at the end so it can fade out instead of vanishing.
  const ids: number[] = [];
  for (let n = count; n > count - SHOWN - 1 && n >= 0; n -= 1) ids.push(n);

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
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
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

          <div
            className="relative mx-auto h-[370px] w-full max-w-[460px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-live="off"
          >
            {ids.map((n) => {
              const pos = count - n; // 0 = newest on top
              const leaving = pos >= SHOWN;
              const alert = alerts[n % alerts.length];
              return (
                <div
                  key={n}
                  aria-hidden={pos !== 0}
                  className={`absolute inset-x-0 top-0 ${pos === 0 && count >= SHOWN ? "pw-notif-in" : ""}`}
                  style={{
                    transform: `translate3d(0, ${Math.min(pos, SHOWN) * 118}px, 0) scale(${1 - Math.min(pos, SHOWN) * 0.04})`,
                    opacity: leaving ? 0 : 1 - pos * 0.22,
                    zIndex: 10 - pos,
                    transition: "transform 0.7s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease",
                  }}
                >
                  <div className="pw-notif-card rounded-[26px] border p-5 backdrop-blur-xl">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[13px] bg-brand">
                        <Image
                          src={logoMark}
                          alt=""
                          aria-hidden
                          sizes="28px"
                          className="h-7 w-7 select-none brightness-0 invert"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-medium uppercase tracking-[0.06em] text-mute">
                            Pocketwize
                          </span>
                          <span className="text-[13px] text-mute">{pos === 0 ? "now" : `${pos * 2}m ago`}</span>
                        </div>
                        <p className="mt-1 text-[17px] font-semibold leading-snug text-ink">{alert.title}</p>
                        <p className="mt-0.5 text-[15.5px] leading-[1.45] text-ink-soft">{alert.body}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
