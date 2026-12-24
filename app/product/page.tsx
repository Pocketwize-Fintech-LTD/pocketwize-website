import type { Metadata } from "next";
import Features from "../components/Features";
import Quiet from "../components/Quiet";
import Showcase from "../components/Showcase";
import SitePage from "../components/SitePage";

export const metadata: Metadata = {
  title: "Product | Pocketwize",
  description:
    "Spending insights, an AI money coach, budgets, savings goals and alerts that only speak up when something changes.",
  alternates: { canonical: "/product" },
};

export default function ProductPage() {
  return (
    <SitePage
      eyebrow="Product"
      title={
        <>
          Everything about your money, <span className="text-primary">in one app.</span>
        </>
      }
      intro="See where your money goes, ask questions in plain words, and stay on track with budgets and goals."
    >
      <Features />
      <Showcase />
      <Quiet />
    </SitePage>
  );
}
