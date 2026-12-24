import Container from "./Container";
import Ion, { type IonName } from "./Ion";
import DownloadPhone from "./DownloadPhone";
import StoreBadges from "./StoreBadges";

const steps: { title: string; body: string; icon: IonName }[] = [
  {
    title: "Download Pocketwize",
    body: "Get the app from the App Store or Google Play and sign up with your email.",
    icon: "download",
  },
  {
    title: "Link your bank or upload your statements",
    body: "Pocketwize can see your money, but can never move it.",
    icon: "link",
  },
  {
    title: "Ask your AI Coach",
    body: "After linking your banks, ask your coach and see advanced analytics.",
    icon: "chatbubbles",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-paper py-20 sm:py-28">
      <span id="download" className="absolute -top-20" aria-hidden />
      <Container size="wide">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="pw-display text-[34px] font-medium leading-[1.1] text-ink sm:text-[48px]">
            Get started in <span className="text-primary">3 easy steps</span>
          </h2>
          <StoreBadges className="mt-8 justify-center" />
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 items-start gap-14 sm:mt-20 sm:gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <ol className="relative lg:pt-10">
            {steps.map((step, i) => (
              <li key={step.title} className="relative flex gap-6 pb-16 last:pb-0">
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-[68px] bottom-3 left-[29px] border-l-2 border-dashed border-primary/35"
                  />
                )}
                <span className="relative z-10 inline-flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <Ion name={step.icon} size={26} />
                </span>
                <div className="pt-1.5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-2 text-[22px] font-semibold leading-snug text-ink sm:text-[24px]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-[16px] leading-[1.65] text-mute">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="relative flex justify-center">
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
            />
            <DownloadPhone className="w-[240px] sm:w-[270px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
