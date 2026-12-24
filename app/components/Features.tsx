import Container from "./Container";
import Ion, { type IonName } from "./Ion";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";

type Feature = {
  title: string;
  body: string;
  icon: IconName;
  example?: string;
};

const features: Feature[] = [
  {
    title: "Smart spending insights",
    body: "See where your money actually goes without staring at charts.",
    icon: "lens",
  },
  {
    title: "AI financial coach",
    body: "Ask questions about your finances in plain language.",
    example: "Can I afford to eat out this weekend?",
    icon: "chat",
  },
  {
    title: "Financial stress detection",
    body: "Pocketwize spots unhealthy spending patterns before they become problems.",
    icon: "pulse",
  },
  {
    title: "Intelligent budgeting",
    body: "Adaptive budgets that work with real life not rigid rules.",
    icon: "compass",
  },
  {
    title: "Savings & goal tracking",
    body: "Stay consistent toward your savings goals without spreadsheets.",
    icon: "target",
  },
  {
    title: "Personalized alerts",
    body: "Get notified before recurring bills, unusual spending, or low balances.",
    icon: "bell",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative bg-primary-soft/60 py-16 sm:py-20">
      <Container size="default">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-mute">
            <span className="h-px w-6 bg-line" />
            Core features
            <span className="h-px w-6 bg-line" />
          </div>
          <h2 className="pw-display mt-4 text-[34px] font-medium leading-[1.1] text-ink sm:text-[44px]">
            Built for{" "}
            <span className="text-primary">how money actually feels.</span>
          </h2>
        </div>

        <ul className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal
              as="li"
              key={f.title}
              delay={(i % 3) * 90}
              className="flex flex-col rounded-2xl border border-line bg-paper p-7 transition-colors hover:border-ink/15"
            >
              <FeatureIcon name={f.icon} />
              <h3 className="mt-6 text-[18px] font-medium leading-snug text-ink">
                {f.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-mute">
                {f.body}
              </p>
              {f.example && (
                <blockquote className="mt-4 rounded-xl bg-cream/70 px-4 py-3 text-[13.5px] italic leading-[1.55] text-ink">
                  &ldquo;
                  <Typewriter text={f.example} />
                  &rdquo;
                </blockquote>
              )}
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

type IconName = "lens" | "chat" | "pulse" | "compass" | "target" | "bell";

const ICON: Record<IconName, IonName> = {
  bell: "notifications",
  chat: "chatbubbles",
  compass: "compass",
  lens: "search",
  pulse: "pulse",
  target: "flag",
};

function FeatureIcon({ name }: { name: IconName }) {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-cream text-primary">
      <Ion name={ICON[name]} size={20} />
    </span>
  );
}
