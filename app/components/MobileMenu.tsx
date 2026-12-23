"use client";

import { useEffect, useState } from "react";
import EarlyAccessTrigger from "./early-access/Trigger";
import type { NavItem } from "./Nav";

export default function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink/30"
      >
        {open ? (
          <svg
            aria-hidden
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            <path d="M5 5l10 10M15 5 5 15" />
          </svg>
        ) : (
          <svg
            aria-hidden
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            <path d="M3 6h14M3 10h14M3 14h14" />
          </svg>
        )}
      </button>

      {open && (
        <>
          <button
            aria-hidden
            tabIndex={-1}
            onClick={close}
            className="fixed inset-0 z-40 cursor-default"
          />
          <div className="pw-fade-up fixed inset-x-6 top-[4.75rem] z-50 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-line bg-paper shadow-xl shadow-ink/10">
            <nav className="flex flex-col gap-1 px-4 py-4">
              {items.map((item) =>
                "columns" in item ? (
                  <MobileGroup key={item.label} item={item} onNavigate={close} />
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={close}
                    className="rounded-lg px-2 py-3 text-[15px] font-medium text-mute transition-colors hover:bg-cream hover:text-ink"
                  >
                    {item.label}
                  </a>
                ),
              )}

              <EarlyAccessTrigger
                ariaLabel="Join early access"
                className="pw-sheen mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-3 text-[15px] font-medium text-paper transition-colors hover:bg-primary-ink"
              >
                Join early access
                <svg
                  aria-hidden
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M3 7h8M7.5 3.5 11 7l-3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </EarlyAccessTrigger>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}

function MobileGroup({
  item,
  onNavigate,
}: {
  item: Extract<NavItem, { columns: unknown }>;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between rounded-lg px-2 py-3 text-[15px] font-medium text-mute transition-colors hover:bg-cream hover:text-ink"
      >
        {item.label}
        <svg
          aria-hidden
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
        >
          <path
            d="M3.5 5.5 7 9l3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {expanded && (
        <div className="mb-1 ml-2 border-l border-line pl-3">
          {item.columns.map((col) => (
            <div key={col.heading} className="py-1">
              <p className="px-2 pt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-soft">
                {col.heading}
              </p>
              {col.items.map((child) => (
                <a
                  key={child.label}
                  href={child.href}
                  onClick={onNavigate}
                  className="block rounded-lg px-2 py-2 text-[14px] font-medium text-mute transition-colors hover:bg-cream hover:text-ink"
                >
                  {child.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
