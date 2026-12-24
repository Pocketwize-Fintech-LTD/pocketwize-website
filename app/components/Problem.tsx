import Container from "./Container";
import Reveal from "./Reveal";

const problems = [
  {
    title: "You don’t always know where your money went.",
    detail: "Transactions pile up with no story behind them — by month’s end it’s a blur.",
  },
  {
    title: "Bank apps show transactions, not understanding.",
    detail: "Rows of debits and credits, but nothing that tells you what they mean for you.",
  },
  {
    title: "Financial advice online rarely fits Nigerian realities.",
    detail: "Generic tips built for other economies, currencies, and spending habits.",
  },
  {
    title: "Budgeting apps feel like work instead of support.",
    detail: "Manual entry and rigid categories that fight how you actually live.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative bg-paper py-16 sm:py-20">
      <Container size="default">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="pw-display mt-4 text-[34px] font-medium leading-[1.1] text-ink sm:text-[46px]">
            Managing money today feels{" "}
            <span className="text-primary">overwhelming.</span>
          </h2>
        </div>

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
          {problems.map((problem, i) => (
            <Reveal
              as="li"
              key={problem.title}
              delay={i * 90}
              className="group relative rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-ink/15 sm:p-7"
            >
              <span className="text-[12px] font-semibold tracking-[0.02em] text-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-[17px] font-medium leading-snug text-ink sm:text-[18px]">
                {problem.title}
              </p>
              <p className="mt-2 text-[14px] leading-[1.6] text-mute">
                {problem.detail}
              </p>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={300} className="mt-16 text-center">
          <p className="pw-display text-[26px] font-medium leading-[1.2] text-ink sm:text-[32px]">
            Pocketwize <span className="text-primary">changes that.</span>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
