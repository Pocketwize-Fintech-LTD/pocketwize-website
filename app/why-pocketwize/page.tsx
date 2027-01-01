import type { Metadata } from "next";
import Benefits from "../components/Benefits";
import Clarity from "../components/Clarity";
import Problem from "../components/Problem";
import SitePage from "../components/SitePage";

export const metadata: Metadata = {
  title: "Why Pocketwize | Pocketwize",
  description:
    "Money apps show you numbers. Pocketwize explains them, so you understand your spending and stay on your goals.",
  alternates: { canonical: "/why-pocketwize" },
};

export default function WhyPage() {
  return (
    <SitePage
      eyebrow="Why Pocketwize"
      title={
        <>
          Clarity about your money, <span className="text-primary">not stress.</span>
        </>
      }
      intro="Most money apps show you numbers. Pocketwize explains them, in plain words, for how you actually live."
    >
      <Problem />
      <Clarity />
      <Benefits />
    </SitePage>
  );
}
