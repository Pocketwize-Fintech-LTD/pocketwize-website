"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import Container from "./Container";
import heroImgLight from "../../public/iphone-16-light-hd.webp";
import heroImgDark from "../../public/iphone-16-dark-hd.webp";

type TabKey = "dashboard" | "coach" | "goals" | "budgets";

type Tab = {
  key: TabKey;
  tab: string;
  title: string;
  body: string;
  imgLight: StaticImageData;
  imgDark: StaticImageData;
  alt: string;
};

// Placeholder: every tab uses the hero phone image for now — swap in a
// per-screen image later by changing imgLight / imgDark on each tab.
const tabs: Tab[] = [
  {
    key: "dashboard",
    tab: "Dashboard",
    title: "Where did my money go?",
    body: "Pocketwize puts every account and transaction on one calm screen, already sorted. See your true balance and exactly where your money went — no spreadsheets, no manual entry.",
    imgLight: heroImgLight,
    imgDark: heroImgDark,
    alt: "Pocketwize dashboard screen",
  },
  {
    key: "coach",
    tab: "AI Coach",
    title: "Ask about your money, in plain words.",
    body: "No charts to decode. Ask a question the way you'd ask a friend — “Can I afford this?” — and get a clear answer calibrated to your real finances.",
    imgLight: heroImgLight,
    imgDark: heroImgDark,
    alt: "Pocketwize AI coach screen",
  },
  {
    key: "goals",
    tab: "Goals",
    title: "Stay on track toward every goal.",
    body: "From annual rent to a new laptop, set savings goals and watch real progress with clear timelines and milestones that actually fit your life.",
    imgLight: heroImgLight,
    imgDark: heroImgDark,
    alt: "Pocketwize savings goals screen",
  },
  {
    key: "budgets",
    tab: "Budgets",
    title: "Budgets that fit real life.",
    body: "Create monthly limits per category in seconds — flexible budgets that adapt to how you actually live instead of fighting you.",
    imgLight: heroImgLight,
    imgDark: heroImgDark,
    alt: "Pocketwize budgets screen",
  },
];

export default function Showcase() {
  const [active, setActive] = useState<TabKey>("dashboard");
  const [dir, setDir] = useState<"left" | "right">("right");
  const activeIndex = tabs.findIndex((t) => t.key === active);
  const current = tabs[activeIndex] ?? tabs[0];
  const slideClass = dir === "left" ? "pw-slide-from-left" : "pw-slide-from-right";

  const select = (key: TabKey, index: number) => {
    if (key === active) return;
    setDir(index < activeIndex ? "left" : "right");
    setActive(key);
  };

  return (
    <section id="screens" className="relative overflow-hidden bg-brand">
      <Container size="wide" className="relative">
        <div className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
          {/* Left: tabs → headline → paragraph */}
          <div className="flex flex-col justify-center">
            <div
              role="tablist"
              aria-label="App screens"
              className="flex max-w-full gap-1 self-center overflow-x-auto rounded-full border border-white/10 bg-white/[0.06] p-1.5 lg:self-start"
            >
              {tabs.map((t, i) => {
                const selected = t.key === active;
                return (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`panel-${t.key}`}
                    id={`tab-${t.key}`}
                    onClick={() => select(t.key, i)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                      selected
                        ? "bg-white text-brand shadow-soft"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    <span className={selected ? "text-primary" : "text-current"}>
                      <TabIcon name={t.key} />
                    </span>
                    {t.tab}
                  </button>
                );
              })}
            </div>

            <div
              key={current.key}
              id={`panel-${current.key}`}
              role="tabpanel"
              aria-labelledby={`tab-${current.key}`}
              className="pw-fade-up-slow mt-10 lg:min-h-[260px]"
            >
              <h2 className="pw-display text-[36px] font-medium leading-[1.08] text-white sm:text-[48px] lg:text-[54px]">
                {current.title}
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-[1.7] text-white/75 sm:text-[17px]">
                {current.body}
              </p>
            </div>
          </div>

          {/* Right: phone, full and uncut */}
          <div className="relative flex items-end justify-center lg:justify-end">
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[70%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-3xl"
            />
            <div className="pw-float relative mx-auto w-[190px] sm:w-[230px] lg:mx-0 lg:w-[255px]">
              <div key={current.key} className={`${slideClass} relative`}>
                <div
                  aria-hidden
                  className="pw-only-dark pointer-events-none absolute inset-0 z-10 rounded-[34px] sm:rounded-[38px] lg:rounded-[42px]"
                  style={{ boxShadow: "inset 0 0 0 7px #000" }}
                />
                <Image
                  src={current.imgLight}
                  alt={current.alt}
                  unoptimized
                  className="pw-only-light h-auto w-full select-none"
                  style={{ filter: "drop-shadow(0 28px 48px rgba(0,0,0,0.35))" }}
                />
                <Image
                  src={current.imgDark}
                  alt={current.alt}
                  unoptimized
                  className="pw-only-dark h-auto w-full select-none"
                  style={{ filter: "drop-shadow(0 28px 52px rgba(0,0,0,0.6))" }}
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function TabIcon({ name }: { name: TabKey }) {
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none" as const,
  };
  return (
    <svg width="15" height="15" viewBox="0 0 18 18" aria-hidden>
      {name === "dashboard" && (
        <>
          <rect x="2.5" y="2.5" width="5.5" height="5.5" rx="1.3" {...stroke} />
          <rect x="10" y="2.5" width="5.5" height="5.5" rx="1.3" {...stroke} />
          <rect x="2.5" y="10" width="5.5" height="5.5" rx="1.3" {...stroke} />
          <rect x="10" y="10" width="5.5" height="5.5" rx="1.3" {...stroke} />
        </>
      )}
      {name === "coach" && (
        <path d="M3 4.5h12v8H8.5L5 15.5V12.5H3V4.5Z" {...stroke} />
      )}
      {name === "goals" && (
        <>
          <circle cx="9" cy="9" r="6.5" {...stroke} />
          <circle cx="9" cy="9" r="2.6" {...stroke} />
        </>
      )}
      {name === "budgets" && (
        <>
          <rect x="2.5" y="4.5" width="13" height="9.5" rx="2" {...stroke} />
          <path d="M11.5 9.3h3" {...stroke} />
        </>
      )}
    </svg>
  );
}
