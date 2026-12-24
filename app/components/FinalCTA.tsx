import Container from "./Container";
import Reveal from "./Reveal";
import StoreBadges from "./StoreBadges";

export default function FinalCTA() {
  return (
    <section id="cta" className="relative bg-paper py-16 sm:py-20">
      <Container size="default">
        <Reveal className="relative overflow-hidden rounded-4xl border border-line bg-primary-soft/60 px-7 py-14 sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 mask-[radial-gradient(70%_60%_at_50%_0%,black,transparent)] pw-grid-bg opacity-50"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="pw-display mt-6 text-[36px] font-medium leading-[1.05] text-ink sm:text-[56px]">
              Stop ending the month{" "}
              <span className="text-primary">surprised.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-[1.65] text-mute">
              Download Pocketwize and see where your money goes, set a budget
              that fits your life, and ask your AI Coach anything.
            </p>

            <div className="mt-9 flex flex-col items-center gap-3">
              <StoreBadges className="justify-center" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
