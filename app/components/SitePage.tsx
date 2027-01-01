import Container from "./Container";
import FinalCTA from "./FinalCTA";
import Footer from "./Footer";
import Nav from "./Nav";

/** Shared shell for the inner marketing pages: nav, a short page heading, sections, CTA. */
export default function SitePage({
  eyebrow,
  title,
  intro,
  children,
  cta = true,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  children: React.ReactNode;
  /** The Contact us card at the bottom (off on the contact and payment pages). */
  cta?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col bg-paper text-ink">
      <Nav />
      <main className="flex-1">
        <header className="bg-primary-soft/60 pt-36 pb-16 sm:pt-44 sm:pb-20">
          <Container size="default" className="text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</p>
            <h1 className="pw-display mx-auto mt-4 max-w-3xl text-[40px] font-medium leading-[1.06] text-ink sm:text-[58px]">
              {title}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.7] text-mute">{intro}</p>
          </Container>
        </header>
        {children}
        {cta && <FinalCTA />}
      </main>
      <Footer />
    </div>
  );
}
