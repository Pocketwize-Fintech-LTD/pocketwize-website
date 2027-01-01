"use client";

import { useState } from "react";
import Container from "./Container";
import Ion, { type IonName } from "./Ion";
import Image from "next/image";
import { ModeSwitch, useAppMode } from "./PhoneScreens";

type TabKey = "dashboard" | "coach" | "goals" | "budgets";

type Tab = {
  key: TabKey;
  tab: string;
  title: string;
  body: string;
  alt: string;
};

// Each tab shows a real screenshot of that app screen; the switch under it picks light or dark.
const tabs: Tab[] = [
  {
    key: "dashboard",
    tab: "Dashboard",
    title: "Where did my money go?",
    body: "Pocketwize puts every account and transaction on one calm screen, already sorted. See your true balance and exactly where your money went — no spreadsheets, no manual entry.",
    alt: "Pocketwize dashboard screen",
  },
  {
    key: "coach",
    tab: "AI Coach",
    title: "Ask about your money, in plain words.",
    body: "No charts to decode. Ask a question the way you'd ask a friend — “Can I afford this?” — and get a clear answer calibrated to your real finances.",
    alt: "Pocketwize AI coach screen",
  },
  {
    key: "goals",
    tab: "Goals",
    title: "Stay on track toward every goal.",
    body: "From annual rent to a new laptop, set savings goals and watch real progress with clear timelines and milestones that actually fit your life.",
    alt: "Pocketwize savings goals screen",
  },
  {
    key: "budgets",
    tab: "Budgets",
    title: "Budgets that fit real life.",
    body: "Create monthly limits per category in seconds — flexible budgets that adapt to how you actually live instead of fighting you.",
    alt: "Pocketwize budgets screen",
  },
];

export default function Showcase() {
  const [active, setActive] = useState<TabKey>("dashboard");
  const [dir, setDir] = useState<"left" | "right">("right");
  const { mode, pick } = useAppMode();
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
        <div className="grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
          {/* Left: tabs → headline → paragraph */}
          <div className="flex min-w-0 flex-col justify-center">
            {/* Phones: 4 equal buttons (icon over label) so all fit; wider screens: a pill row. */}
            <div
              role="tablist"
              aria-label="App screens"
              className="grid w-full grid-cols-4 gap-1 rounded-2xl border border-white/10 bg-white/[0.06] p-1.5 sm:flex sm:w-auto sm:self-center sm:rounded-full lg:self-start"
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
                    className={`flex min-w-0 flex-col items-center gap-1 rounded-xl px-1 py-2 text-[11.5px] font-medium transition-colors sm:inline-flex sm:shrink-0 sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:text-[13.5px] ${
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
              className="pw-fade-up-slow mt-8 text-center sm:mt-10 lg:min-h-[260px] lg:text-left"
            >
              <h2 className="pw-display text-[30px] font-medium leading-[1.1] text-white sm:text-[44px] lg:text-[54px]">
                {current.title}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15.5px] leading-[1.7] text-white/75 sm:mt-5 sm:text-[17px] lg:mx-0">
                {current.body}
              </p>
            </div>
          </div>

          {/* Right: phone, full and uncut */}
          <div className="relative flex min-w-0 items-end justify-center lg:justify-end">
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[70%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-3xl"
            />
            <div className="pw-float relative mx-auto w-[230px] sm:w-[260px] lg:mx-0 lg:w-[300px]">
              <div
                key={current.key}
                className={`${slideClass} relative`}
                role="img"
                aria-label={current.alt}
              >
                {/* Same iPhone as the hero, with the real app screen inside (light and dark stacked). */}
                <div className="relative aspect-[754/1570]">
                  {(["light", "dark"] as const).map((m) => (
                    <Image
                      key={m}
                      src={`/screens/phone-${current.key}-${m}.webp`}
                      alt=""
                      width={754}
                      height={1570}
                      sizes="(min-width: 1024px) 300px, 260px"
                      className={`absolute inset-0 h-full w-full select-none transition-opacity duration-500 ${
                        m === mode ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ filter: "drop-shadow(0 28px 44px rgba(0,0,0,0.35))" }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-6 flex justify-center">
                <ModeSwitch mode={mode} onPick={pick} tone="dark" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const TAB_ICON: Record<TabKey, IonName> = {
  dashboard: "home",
  coach: "chatbubbles",
  goals: "goal",
  budgets: "wallet",
};

function TabIcon({ name }: { name: TabKey }) {
  return <Ion name={TAB_ICON[name]} size={15} />;
}
