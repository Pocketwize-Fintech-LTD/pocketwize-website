import Container from "./Container";
import Ion, { type IonName } from "./Ion";
import { IPhone, PhoneScreen } from "./PhoneScreens";
import Reveal from "./Reveal";
import StoreBadges from "./StoreBadges";

const steps: { title: string; body: string; icon: IonName }[] = [
  {
    title: "Download Pocketwize",
    body: "Get the app from the App Store or Google Play and sign up with your email in a minute.",
    icon: "download",
  },
  {
    title: "Add your banks",
    body: "Link a bank securely through Mono (read-only), import your Gmail bank alerts, or upload a statement. Pocketwize can never move your money.",
    icon: "link",
  },
  {
    title: "Ask your AI Coach",
    body: "See where your money goes, set budgets and goals, and ask questions in plain words, like “Can I afford this?”",
    icon: "chatbubbles",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-paper py-16 sm:py-24">
      <span id="download" className="absolute -top-20" aria-hidden />
      <Container size="wide">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="pw-display text-[34px] font-medium leading-[1.1] text-ink sm:text-[48px]">
            Get started in <span className="text-primary">3 easy steps</span>
          </h2>
          <StoreBadges className="mt-8 justify-center" />
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl items-center gap-14 lg:grid-cols-2">
          <ol className="relative">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 120} className="relative flex gap-5 pb-10 last:pb-0">
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-14 bottom-1 left-[27px] border-l-2 border-dashed border-primary/35"
                  />
                )}
                <span className="relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-[0_10px_24px_-10px_rgba(42,95,214,0.7)]">
                  <Ion name={step.icon} size={24} />
                </span>
                <div className="pt-1">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-1.5 text-[22px] font-semibold leading-snug text-ink">{step.title}</h3>
                  <p className="mt-2 max-w-md text-[15.5px] leading-[1.65] text-mute">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="relative flex justify-center">
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
            />
            <IPhone className="w-[250px] sm:w-[280px]">
              <PhoneScreen screen="dashboard" />
            </IPhone>
          </div>
        </div>
      </Container>
    </section>
  );
}
