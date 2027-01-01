import type { Metadata } from "next";
import { Suspense } from "react";
import SitePage from "../components/SitePage";
import ProCheckout from "../components/pro/ProCheckout";

export const metadata: Metadata = {
  title: "Upgrade to Pro | Pocketwize",
  description: "Get Pocketwize Pro or Elite. Pay by bank transfer, card or USSD; your app unlocks right away.",
  alternates: { canonical: "/pro" },
  // The link in our emails carries a private token: keep it out of other sites' logs.
  referrer: "no-referrer",
};

export default function ProPage() {
  return (
    <SitePage
      cta={false}
      eyebrow="Pro and Elite"
      title={
        <>
          More accounts, <span className="text-primary">more Coach.</span>
        </>
      }
      intro="Pay by bank transfer, card or USSD. Your Pocketwize app unlocks as soon as the payment goes through."
    >
      <section className="bg-paper py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <Suspense fallback={<p className="py-16 text-center text-mute">Loading plans…</p>}>
            <ProCheckout />
          </Suspense>
        </div>
      </section>
    </SitePage>
  );
}
