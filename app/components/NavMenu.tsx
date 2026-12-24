"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "./Nav";

export default function NavMenu({ items }: { items: NavItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // A group is "here" when one of its links points at the current page.
  const here = (item: NavItem) =>
    "columns" in item
      ? item.columns.some((c) => c.items.some((l) => l.href.split("#")[0] === pathname && pathname !== "/"))
      : item.href === pathname;

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenIndex(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, [openIndex]);

  return (
    <div ref={navRef} className="hidden items-center gap-1 whitespace-nowrap lg:flex">
      {items.map((item, i) => {
        if (!("columns" in item)) {
          return (
            <a
              key={item.label}
              href={item.href}
              aria-current={here(item) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-[14px] font-medium transition-colors hover:text-primary ${
                here(item) ? "bg-primary-soft text-primary" : "text-mute"
              }`}
            >
              {item.label}
            </a>
          );
        }

        const open = openIndex === i;
        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => setOpenIndex(i)}
            onMouseLeave={() => setOpenIndex(null)}
          >
            <button
              type="button"
              aria-expanded={open}
              aria-haspopup="true"
              onClick={() => setOpenIndex(open ? null : i)}
              onFocus={() => setOpenIndex(i)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[14px] font-medium transition-colors hover:text-primary aria-expanded:text-primary ${
                here(item) ? "bg-primary-soft text-primary" : "text-mute"
              }`}
            >
              {item.label}
              <svg
                aria-hidden
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              >
                <path
                  d="M3 4.5 6 7.5l3-3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {open && (
              <div className="pw-fade-up absolute left-0 top-full pt-3">
                <div className="flex gap-6 rounded-2xl border border-line bg-paper/95 p-5 shadow-xl shadow-ink/5 backdrop-blur-md">
                  {item.columns.map((col) => (
                    <div key={col.heading} className="min-w-[232px]">
                      <p className="px-2 text-[11px] font-medium uppercase tracking-[0.16em] text-soft">
                        {col.heading}
                      </p>
                      <ul className="mt-2 space-y-0.5">
                        {col.items.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              onClick={() => setOpenIndex(null)}
                              className="block rounded-xl px-2 py-2 transition-colors hover:bg-cream"
                            >
                              <span className="block text-[14px] font-medium text-ink">
                                {child.label}
                              </span>
                              {child.description && (
                                <span className="mt-0.5 block text-[12.5px] leading-snug text-mute">
                                  {child.description}
                                </span>
                              )}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
