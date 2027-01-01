import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";
import SitePage from "../components/SitePage";

export const metadata: Metadata = {
  title: "Contact us | Pocketwize",
  description: "Send the Pocketwize team a message. We reply by email.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SitePage
      cta={false}
      eyebrow="Contact us"
      title={
        <>
          We&apos;d love to <span className="text-primary">hear from you.</span>
        </>
      }
      intro="A question, an idea or a problem? Send us a message and we'll reply by email."
    >
      <section className="bg-paper pb-20">
        <div className="mx-auto max-w-xl px-6">
          <ContactForm />
        </div>
      </section>
    </SitePage>
  );
}
