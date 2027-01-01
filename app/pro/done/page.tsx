import type { Metadata } from "next";
import { Suspense } from "react";
import SitePage from "../../components/SitePage";
import PaymentDone from "../../components/pro/PaymentDone";

export const metadata: Metadata = {
  title: "Payment | Pocketwize",
  robots: { index: false },
};

export default function PaymentDonePage() {
  return (
    <SitePage cta={false} eyebrow="Payment" title={<>Almost there</>} intro="We're checking your payment with Paystack.">
      <section className="bg-paper py-14 sm:py-16">
        <div className="px-6">
          <Suspense fallback={null}>
            <PaymentDone />
          </Suspense>
        </div>
      </section>
    </SitePage>
  );
}
