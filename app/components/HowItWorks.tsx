import Container from "./Container";
import Reveal from "./Reveal";

type IconName = "link" | "activity" | "compass";

const steps: {
  number: string;
  title: string;
  body: string;
  micro: string;
  icon: IconName;
}[] = [
  {
    number: "01",
    title: "Connect your accounts",
    body: "Securely link your bank or track spending manually — whichever feels right. Setup takes about 60 seconds.",
    micro: "Bank-grade · Read-only",
    icon: "link",
  },
  {
    number: "02",
    title: "Understand your financial patterns",
    body: "Pocketwize analyzes your spending behavior, recurring expenses, and habits — surfacing patterns you couldn’t see from inside.",
    micro: "Behavior · Habits",
    icon: "activity",
  },
  {
    number: "03",
    title: "Get smart guidance",
    body: "Receive proactive insights, budgeting help, timely alerts, and recommendations calibrated to your real life.",
    micro: "Proactive · Personalized",
    icon: "compass",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-paper py-16 sm:py-20">
      <Container size="default">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-mute">
            <span className="h-px w-6 bg-line" />
            How it works
            <span className="h-px w-6 bg-line" />
          </div>
          <h2 className="pw-display mt-4 text-[34px] font-medium leading-[1.1] text-ink sm:text-[44px]">
            An AI financial assistant that{" "}
            <span className="text-primary">actually understands you.</span>
          </h2>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <ol className="grid gap-14 md:grid-cols-3 md:gap-10">
            {steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.number}
                delay={i * 120}
                className="relative flex flex-col"
              >
                <span className="pw-display block text-[64px] font-bold leading-none tracking-[-0.02em] text-primary/60 sm:text-[72px]">
                  {step.number}
                </span>

                <span className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-cream px-2.5 py-1 text-[11px] font-medium text-mute">
                  <StepIcon name={step.icon} />
                  {step.micro}
                </span>

                <h3 className="mt-4 text-[20px] font-medium leading-snug text-ink sm:min-h-[3.5rem]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xs text-[15px] leading-[1.65] text-mute">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function StepIcon({ name }: { name: IconName }) {
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none" as const,
  };
  return (
    <svg width="12" height="12" viewBox="0 0 18 18" className="text-primary" aria-hidden>
      {name === "link" && (
        <>
          <path d="M7.5 10.5 10.5 7.5" {...stroke} />
          <path d="M8 5.5 9.5 4a2.8 2.8 0 0 1 4 4l-1.5 1.5" {...stroke} />
          <path d="M10 12.5 8.5 14a2.8 2.8 0 0 1-4-4L6 8.5" {...stroke} />
        </>
      )}
      {name === "activity" && (
        <path d="M2 9h3l1.5-4 3 8 1.5-4H16" {...stroke} />
      )}
      {name === "compass" && (
        <>
          <circle cx="9" cy="9" r="6.5" {...stroke} />
          <path d="m11.5 6.5-3.2 1.4-1.4 3.2 3.2-1.4 1.4-3.2Z" {...stroke} />
        </>
      )}
    </svg>
  );
}
