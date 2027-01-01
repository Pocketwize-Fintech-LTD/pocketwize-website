import type { Metadata } from "next";
import FAQ from "../components/FAQ";
import SitePage from "../components/SitePage";
import Trust from "../components/Trust";

export const metadata: Metadata = {
  title: "Trust and security | Pocketwize",
  description:
    "Registered with the NDPC, read-only bank linking through Mono, encrypted connections, and we never sell your data.",
  alternates: { canonical: "/trust" },
};

export default function TrustPage() {
  return (
    <SitePage
      eyebrow="Trust"
      title={
        <>
          Your money data, <span className="text-primary">handled with care.</span>
        </>
      }
      intro="Pocketwize can see your transactions to explain them. It can never move your money."
    >
      <Trust heading={false} />
      <FAQ />
    </SitePage>
  );
}
