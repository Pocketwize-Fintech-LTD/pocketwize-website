"use client";

import { useState } from "react";
import { COMPANY } from "../legal";

/** The Contact us form (owner, 1 Jan 2027): emailed to the team, reply-to the sender. */
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setError(null);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setState("sent");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  }

  const field =
    "w-full rounded-2xl border border-line bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-soft outline-none transition-colors focus:border-primary";

  return (
    <div>
    {state === "sent" ? (
      <div
        role="status"
        className="rounded-2xl border border-line bg-paper px-6 py-8 text-center"
      >
        <p className="text-[17px] font-medium text-ink">Thanks, your message is on its way.</p>
        <p className="mt-2 text-[14px] text-mute">We&apos;ll reply to the email you gave us.</p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-5 text-[14px] font-medium text-primary hover:underline"
        >
          Send another message
        </button>
      </div>
    ) : (
      <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="sr-only">Your name</span>
            <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
          </label>
          <label className="block">
            <span className="sr-only">Your email</span>
            <input
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="Your email"
              className={field}
            />
          </label>
        </div>
        <label className="block">
          <span className="sr-only">Your message</span>
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            placeholder="How can we help?"
            className={`${field} resize-y`}
          />
        </label>
        {/* Hidden from people; bots that fill it are ignored. */}
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        {error && (
          <p role="alert" className="text-[14px] text-red-600">
            {error}
          </p>
        )}
        <div className="flex flex-col items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={state === "sending"}
            className="pw-sheen inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-[15px] font-medium text-paper transition-all hover:-translate-y-px hover:bg-primary-ink disabled:opacity-60"
          >
            {state === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="text-center text-[12px] text-soft">
            We only use your details to reply. Or email{" "}
            <a href={`mailto:${COMPANY.email}`} className="underline">
              {COMPANY.email}
            </a>
            .
          </p>
        </div>
      </form>
    )}
    </div>
  );
}
