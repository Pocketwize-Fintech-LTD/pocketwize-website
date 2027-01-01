"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { api, longDate, naira, PLAN_NAME, type Cycle, type Me, type PlanId, type Prices } from "./api";

// Same features as the app's plan screen (constants/plans.ts).
const FEATURES: Record<PlanId, string[]> = {
  pro: [
    "2 accounts: 1 linked with Mono, the rest by statement",
    "10 statement uploads a month",
    "Unlimited savings goals",
    "Full health score breakdown",
    "AI Coach, 200 replies a month",
  ],
  elite: [
    "Everything in Pro",
    "4 accounts: 2 linked with Mono, the rest by statement",
    "20 statement uploads a month",
    "AI Coach, 500 replies a month",
    "Priority support",
  ],
};

/**
 * getpocketwize.com/pro: pay for Pro or Elite with Paystack (bank transfer, card, USSD).
 * Opened from one of our emails (?t=… says which account is paying), or from social media,
 * where the person asks for that link by email first, so nobody pays into the wrong account.
 */
export default function ProCheckout() {
  const token = useSearchParams().get("t");
  const [prices, setPrices] = useState<Prices | null>(null);
  const [me, setMe] = useState<Me | null>(null);
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<PlanId | "link" | null>(null);
  const [linkSent, setLinkSent] = useState(false);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    api<Prices>("/web-billing/prices")
      .then(setPrices)
      .catch(() => setError("We couldn't load the prices. Please refresh the page."));
  }, []);

  useEffect(() => {
    if (!token || !prices?.open) return;
    api<Me>(`/web-billing/me?t=${encodeURIComponent(token)}`)
      .then(setMe)
      .catch((e: Error & { status?: number }) => {
        if (e.status === 401) setExpired(true);
        else setError(e.message);
      });
  }, [token, prices?.open]);

  async function askForLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setError(null);
    setBusy("link");
    try {
      await api("/web-billing/link", { method: "POST", body: JSON.stringify({ email }) });
      setLinkSent(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(null);
    }
  }

  async function pay(plan: PlanId) {
    if (!token) return;
    setError(null);
    setBusy(plan);
    try {
      const r = await api<{ authorizationUrl: string }>("/web-billing/checkout", {
        method: "POST",
        body: JSON.stringify({ t: token, plan, cycle }),
      });
      window.location.assign(r.authorizationUrl);
    } catch (err) {
      setError((err as Error).message);
      setBusy(null);
    }
  }

  if (!prices) {
    return <p className="py-16 text-center text-mute">{error ?? "Loading plans…"}</p>;
  }

  const storeBilled = me?.billedBy === "app_store" || me?.billedBy === "google_play";
  const canPay = prices.open && !!token && !!me && !expired && !storeBilled;

  return (
    <div className="space-y-10">
      {/* Who is paying */}
      {!prices.open ? (
        <Notice>
          Paying on the website opens soon. Until then you can upgrade inside the Pocketwize app.
        </Notice>
      ) : me ? (
        <Notice>
          Hi {me.firstName}. You&apos;re on <strong>{PLAN_NAME[me.plan] ?? me.plan}</strong>
          {me.expiresAt && me.plan !== "free" ? <> until {longDate(me.expiresAt)}</> : null}.
          {storeBilled && (
            <>
              {" "}
              Your plan is paid through {me.billedBy === "app_store" ? "the App Store" : "Google Play"}. To
              avoid paying twice, change it there.
            </>
          )}
        </Notice>
      ) : token && !expired ? (
        <Notice>Checking your link…</Notice>
      ) : (
        <div className="mx-auto max-w-md rounded-3xl border border-line bg-paper p-6 text-center">
          {expired && <p className="mb-3 text-[14px] text-red-600">This link has expired. Get a new one below.</p>}
          {linkSent ? (
            <>
              <p className="text-[17px] font-medium text-ink">Check your email</p>
              <p className="mt-2 text-[14px] text-mute">
                If that email has a Pocketwize account, we&apos;ve sent a secure link to choose your plan. It works for
                24 hours.
              </p>
            </>
          ) : (
            <form onSubmit={askForLink} className="space-y-3">
              <p className="text-[15px] text-ink">Enter the email you use in the Pocketwize app</p>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none focus:border-primary"
              />
              <button
                type="submit"
                disabled={busy === "link"}
                className="w-full rounded-full bg-primary px-6 py-3.5 text-[15px] font-medium text-paper hover:bg-primary-ink disabled:opacity-60"
              >
                {busy === "link" ? "Sending…" : "Email me a secure link"}
              </button>
              <p className="text-[12px] text-soft">So your payment always goes to the right account.</p>
            </form>
          )}
        </div>
      )}

      {/* Monthly / yearly */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-full border border-line bg-paper p-1" role="tablist">
          {(["monthly", "yearly"] as Cycle[]).map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cycle === c}
              onClick={() => setCycle(c)}
              className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors ${
                cycle === c ? "bg-primary text-paper" : "text-mute hover:text-ink"
              }`}
            >
              {c === "monthly" ? "Monthly" : "Yearly"}
            </button>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div className="grid gap-5 sm:grid-cols-2">
        {prices.plans.map((p) => {
          const price = cycle === "monthly" ? p.monthly : p.yearly;
          const current = me?.web?.plan === p.plan;
          return (
            <div
              key={p.plan}
              className={`flex flex-col rounded-3xl border bg-paper p-7 ${
                p.plan === "pro" ? "border-primary" : "border-line"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[22px] font-semibold text-ink">{p.name}</h2>
                {p.plan === "pro" && (
                  <span className="rounded-full bg-primary-soft px-3 py-1 text-[12px] font-medium text-primary">
                    Most popular
                  </span>
                )}
              </div>
              <p className="mt-4">
                <span className="text-[34px] font-semibold text-ink">{naira(price)}</span>
                <span className="text-[15px] text-mute"> / {cycle === "monthly" ? "month" : "year"}</span>
              </p>
              {cycle === "yearly" && (
                <p className="text-[13px] text-primary">
                  {naira(Math.round(price / 12))} a month
                  {p.monthly * 12 > price ? `, ${Math.round((p.monthly * 12 - price) / p.monthly)} months free` : ""}
                </p>
              )}
              <ul className="mt-5 flex-1 space-y-2.5 text-[14px] text-ink">
                {FEATURES[p.plan].map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden className="text-primary">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => pay(p.plan)}
                disabled={!canPay || busy !== null}
                className="mt-7 w-full rounded-full bg-primary px-6 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-primary-ink disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy === p.plan
                  ? "Opening Paystack…"
                  : current
                    ? `Add another ${cycle === "monthly" ? "month" : "year"}`
                    : `Get ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="text-center text-[14px] text-red-600">
          {error}
        </p>
      )}

      {/* Terms, in plain words */}
      <div className="mx-auto max-w-2xl space-y-2 text-center text-[13px] leading-[1.6] text-mute">
        <p>
          Pay by <strong>bank transfer</strong>, card or USSD through Paystack. Your app unlocks as soon as the payment
          goes through.
        </p>
        <p>
          Each payment covers one {cycle === "monthly" ? "month" : "year"} and <strong>does not renew by itself</strong>
          . We email you 3 days before it ends. Paying early adds to the time you have left, and switching plan keeps the
          value of the days you already paid for.
        </p>
        <p>
          Prices include all fees. Refunds are covered in our{" "}
          <Link href="/terms" className="underline">
            Terms
          </Link>
          . Questions?{" "}
          <Link href="/contact" className="underline">
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-primary-soft/50 px-5 py-4 text-center text-[15px] text-ink">
      {children}
    </div>
  );
}
