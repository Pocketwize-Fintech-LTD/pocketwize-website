"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { api, longDate, PLAN_NAME } from "./api";

type Result = { status: "success" | "pending" | "failed"; plan?: string; expiresAt?: string };

/**
 * Paystack sends people here after paying (?reference=…). We ask our server, which asks
 * Paystack. A bank transfer can take a little while to land, so "pending" is checked again
 * every few seconds for up to 3 minutes.
 */
export default function PaymentDone() {
  const params = useSearchParams();
  const reference = params.get("reference") || params.get("trxref");
  const [result, setResult] = useState<Result | null>(null);
  const [gaveUp, setGaveUp] = useState(false);

  useEffect(() => {
    if (!reference) return;
    let stop = false;
    const started = Date.now();
    const check = async () => {
      try {
        const r = await api<Result>("/web-billing/confirm", {
          method: "POST",
          body: JSON.stringify({ reference }),
        });
        if (stop) return;
        setResult(r);
        if (r.status !== "pending") return;
      } catch {
        // A network blip: keep trying.
      }
      if (Date.now() - started > 3 * 60_000) return setGaveUp(true);
      if (!stop) setTimeout(check, 4000);
    };
    void check();
    return () => {
      stop = true;
    };
  }, [reference]);

  const box = "mx-auto max-w-lg rounded-3xl border border-line bg-paper px-7 py-10 text-center";

  if (!reference) {
    return (
      <div className={box}>
        <p className="text-[17px] text-ink">We couldn&apos;t find a payment to check.</p>
        <Link href="/pro" className="mt-5 inline-block font-medium text-primary underline">
          Back to plans
        </Link>
      </div>
    );
  }

  if (result?.status === "success") {
    return (
      <div className={box} role="status">
        <p className="text-[40px]" aria-hidden>
          🎉
        </p>
        <h2 className="mt-2 text-[24px] font-semibold text-ink">
          You&apos;re on {PLAN_NAME[result.plan ?? ""] ?? "your new plan"}
        </h2>
        {result.expiresAt && (
          <p className="mt-2 text-[15px] text-mute">Active until {longDate(result.expiresAt)}.</p>
        )}
        <p className="mt-5 text-[15px] text-ink">
          Open the Pocketwize app: it&apos;s already unlocked. If it still shows your old plan, pull down to refresh.
        </p>
        <p className="mt-3 text-[13px] text-soft">We&apos;ve emailed you a receipt.</p>
      </div>
    );
  }

  if (result?.status === "failed") {
    return (
      <div className={box} role="alert">
        <h2 className="text-[22px] font-semibold text-ink">The payment didn&apos;t go through</h2>
        <p className="mt-3 text-[15px] text-mute">
          Nothing was unlocked. If money left your account, it is usually returned by your bank. If not,{" "}
          <Link href="/contact" className="underline">
            contact us
          </Link>{" "}
          with this reference: <span className="font-mono text-[13px]">{reference}</span>
        </p>
        <Link href="/pro" className="mt-6 inline-block font-medium text-primary underline">
          Try again
        </Link>
      </div>
    );
  }

  return (
    <div className={box} role="status" aria-live="polite">
      <div aria-hidden className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-primary-soft border-t-primary" />
      <h2 className="mt-5 text-[22px] font-semibold text-ink">
        {gaveUp ? "Your payment is still on its way" : "Confirming your payment…"}
      </h2>
      <p className="mt-3 text-[15px] text-mute">
        {gaveUp ? (
          <>
            Bank transfers can take a few minutes. You can close this page: your app unlocks by itself once it lands,
            and we&apos;ll email you a receipt. Reference: <span className="font-mono text-[13px]">{reference}</span>
          </>
        ) : (
          "Bank transfers can take a minute. Please keep this page open."
        )}
      </p>
    </div>
  );
}
