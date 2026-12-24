"use client";

import { useRef } from "react";
import Container from "./Container";
import Ion from "./Ion";

// DRAFT quotes: each person must read and approve their own words (in writing) before
// this goes live. Publishing words someone did not say is misleading advertising.
const quotes = [
  {
    name: "Ayomide Sholarin",
    text: "I asked the AI Coach where my salary went and it showed me in seconds. Food and transport were eating more than I thought.",
  },
  {
    name: "Joseph Olalere",
    text: "Seeing OPay and my bank account together in one place finally made budgeting make sense to me.",
  },
  {
    name: "Omilani Israel",
    text: "The budget alerts stop me before I overspend. I don't get to the end of the month confused anymore.",
  },
  {
    name: "Daniel Olarinmoye",
    text: "I set a goal for my rent and the app shows me exactly how far I am. It keeps me honest.",
  },
];

const AVATAR_COLORS = ["#2a5fd6", "#1f8a60", "#b87514", "#c56b45"];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 20), behavior: "smooth" });
  };

  return (
    <section id="users" className="relative bg-paper py-16 sm:py-24">
      <Container size="wide">
        <h2 className="pw-display text-center text-[34px] font-medium leading-[1.1] text-ink sm:text-[46px]">
          What our users <span className="text-primary">say</span>
        </h2>

        <div
          ref={track}
          className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="contents">
            {quotes.map((q, i) => (
              <li
                key={q.name}
                className="w-[85%] shrink-0 snap-start rounded-3xl border border-line bg-paper p-7 shadow-[0_12px_30px_-20px_rgba(11,15,25,0.25)] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-semibold text-white"
                    style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                    aria-hidden
                  >
                    {initials(q.name)}
                  </span>
                  <div>
                    <p className="text-[16px] font-semibold text-ink">{q.name}</p>
                    <p className="text-[13px] text-soft">Pocketwize user</p>
                  </div>
                </div>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-mute">“{q.text}”</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-cream"
          >
            <Ion name="chevron-back" size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-ink"
          >
            <Ion name="chevron-forward" size={18} />
          </button>
        </div>
      </Container>
    </section>
  );
}
