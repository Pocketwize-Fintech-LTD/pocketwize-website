"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Container from "./Container";
import Reveal from "./Reveal";
import logoMark from "../../public/logo-mark.png";

// The kind of alerts Pocketwize sends, as a stack of phone notifications. The top card
// flies away (by itself every few seconds, or when tapped or swiped) and the next one
// rises; it loops forever. Example figures only.
const alerts: { title: string; body: string }[] = [
  { title: "Budget alert", body: "Your food spending is 22% higher than usual this month." },
  { title: "Savings win", body: "You kept 42% of what came in this month. Nice one." },
  { title: "Goal progress", body: "Rent 2027 is 60% funded. ₦360,000 to go." },
  { title: "Heads up", body: "Your DStv renewal of ₦15,700 is due on Friday." },
  { title: "Money in", body: "Salary of ₦455,000 landed in your UBA account." },
];

const EVERY_MS = 3200;
const FLY_MS = 480;
const BEHIND = 2; // cards peeking out under the top one

export default function Quiet() {
  // Grows forever; card n shows alerts[n % length], so the loop never ends.
  const [top, setTop] = useState(0);
  const [fly, setFly] = useState<{ id: number; dir: 1 | -1 } | null>(null);
  const [drag, setDrag] = useState(0);
  const [hover, setHover] = useState(false);
  const start = useRef<number | null>(null);
  const [timerKey, setTimerKey] = useState(0);

  const dismiss = useCallback(
    (dir: 1 | -1) => {
      if (fly) return;
      setFly({ id: top, dir });
      setDrag(0);
      window.setTimeout(() => {
        setTop((t) => t + 1);
        setFly(null);
      }, FLY_MS);
    },
    [fly, top],
  );

  // Moves on by itself; touching a card restarts the wait so it never jumps under a finger.
  useEffect(() => {
    if (hover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => dismiss(-1), EVERY_MS);
    return () => window.clearInterval(t);
  }, [hover, dismiss, timerKey]);

  const onDown = (e: React.PointerEvent) => {
    start.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (start.current !== null) setDrag(e.clientX - start.current);
  };
  const onUp = () => {
    if (start.current === null) return;
    const dx = drag;
    start.current = null;
    setTimerKey((k) => k + 1);
    if (Math.abs(dx) > 70) dismiss(dx > 0 ? 1 : -1);
    else if (Math.abs(dx) < 6) dismiss(-1); // a tap
    else setDrag(0); // not far enough: spring back
  };

  const ids: number[] = [];
  for (let n = top; n <= top + BEHIND + 1; n += 1) ids.push(n);

  return (
    <section
      id="quiet"
      className="relative overflow-hidden border-y border-line bg-cream/40 py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mask-[radial-gradient(70%_60%_at_50%_0%,black,transparent)] pw-grid-bg opacity-50"
      />
      <Container size="wide" className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal className="flex flex-col">
            <h2 className="pw-display text-[36px] font-medium leading-[1.06] text-ink sm:text-[50px] lg:text-[56px]">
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

          <div className="flex flex-col items-center">
            <div
              className="relative h-[190px] w-full max-w-[480px] select-none sm:h-[200px] lg:h-[230px] lg:max-w-[580px]"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              {ids.map((n) => {
                const pos = n - top; // 0 = top card
                const flying = fly?.id === n;
                const isTop = pos === 0;
                const alert = alerts[n % alerts.length];
                const hidden = pos > BEHIND;
                // Behind cards peek out below, smaller and fainter; the hidden one waits there.
                const y = Math.min(pos, BEHIND) * 16;
                const scale = 1 - Math.min(pos, BEHIND) * 0.05;
                let transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
                if (flying) transform = `translate3d(${fly.dir * 130}%, -40px, 0) rotate(${fly.dir * 14}deg)`;
                else if (isTop && drag) transform = `translate3d(${drag}px, 0, 0) rotate(${drag / 22}deg)`;
                return (
                  <div
                    key={n}
                    role={isTop ? "button" : undefined}
                    tabIndex={isTop ? 0 : -1}
                    aria-hidden={!isTop}
                    aria-label={isTop ? `${alert.title}: ${alert.body}. Tap for the next alert.` : undefined}
                    onPointerDown={isTop ? onDown : undefined}
                    onPointerMove={isTop ? onMove : undefined}
                    onPointerUp={isTop ? onUp : undefined}
                    onPointerCancel={
                      isTop
                        ? () => {
                            start.current = null;
                            setDrag(0);
                          }
                        : undefined
                    }
                    onKeyDown={
                      isTop
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              dismiss(-1);
                            }
                          }
                        : undefined
                    }
                    className={`absolute inset-x-0 top-0 touch-pan-y ${isTop ? "cursor-grab active:cursor-grabbing" : ""}`}
                    style={{
                      transform,
                      opacity: flying || hidden ? 0 : 1 - pos * 0.25,
                      zIndex: 10 - pos,
                      transformOrigin: "50% 100%",
                      transition:
                        isTop && drag && !flying
                          ? "none"
                          : `transform ${flying ? FLY_MS : 600}ms cubic-bezier(0.22,1,0.36,1), opacity ${flying ? FLY_MS : 500}ms ease`,
                    }}
                  >
                    <div className="pw-notif-card min-h-[132px] rounded-[26px] border p-5 backdrop-blur-xl sm:min-h-[140px] sm:p-6 lg:min-h-[168px] lg:rounded-[30px] lg:p-7">
                      {/* Cards underneath show only their edge, never their words. */}
                      <div
                        className="flex items-start gap-4 transition-opacity duration-300 lg:gap-5"
                        style={{ opacity: isTop ? 1 : 0 }}
                      >
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[13px] bg-brand lg:h-14 lg:w-14 lg:rounded-[15px]">
                          <Image
                            src={logoMark}
                            alt=""
                            aria-hidden
                            sizes="32px"
                            draggable={false}
                            className="h-7 w-7 select-none brightness-0 invert lg:h-8 lg:w-8"
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-mute lg:text-[13.5px]">
                              Pocketwize
                            </span>
                            <span className="text-[12.5px] text-mute lg:text-[13.5px]">now</span>
                          </div>
                          <p className="mt-1 text-[16.5px] font-semibold leading-snug text-ink lg:text-[19px]">
                            {alert.title}
                          </p>
                          <p className="mt-0.5 text-[15px] leading-[1.45] text-ink-soft lg:text-[17px]">
                            {alert.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-[13px] text-mute">Tap or swipe a card</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
