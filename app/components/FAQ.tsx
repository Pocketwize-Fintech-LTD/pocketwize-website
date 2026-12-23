import Container from "./Container";
import Reveal from "./Reveal";

type QA = {
  question: string;
  answer: string;
};

const faqs: QA[] = [
  {
    question: "What is Pocketwize?",
    answer:
      "Pocketwize is your AI financial companion. It helps you understand where your money goes, spot problems early, and make smarter money decisions — without spreadsheets or financial jargon.",
  },
  {
    question: "How does Pocketwize connect to my accounts?",
    answer:
      "Through secure, read-only connections handled by Mono. Pocketwize can see your transactions to organize and explain them, but it can never move money or make payments. Prefer not to link a bank? You can track your spending manually instead.",
  },
  {
    question: "Does it work with Nigerian banks?",
    answer:
      "Yes. Pocketwize is built for Nigerian money — Naira-native, and connected to the banks and wallets you already use via Mono.",
  },
  {
    question: "Is my financial data safe?",
    answer:
      "Security is the foundation, not an afterthought. Pocketwize uses bank-level encryption, read-only connections, and a privacy-first architecture. We're a registered Nigerian company (RC 9460345) and registered with the NDPC. We never sell your data.",
  },
  {
    question: "How is the AI coach different from a budgeting app?",
    answer:
      "Most budgeting apps hand you charts and leave you to figure it out. Pocketwize lets you ask about your finances in plain language — “Can I afford to eat out this weekend?” — and gives clear, personalized guidance that adapts to your real life.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Joining the early access list is free. We'll share pricing details with early users before launch — and early members help shape what Pocketwize becomes.",
  },
  {
    question: "When can I start using it?",
    answer:
      "We're inviting early access users gradually to help us build the right thing. Join the waitlist and you'll be among the first to get in.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative bg-paper py-16 sm:py-20">
      <Container size="default">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="pw-display text-[34px] font-medium leading-[1.1] text-ink sm:text-[44px]">
            Frequently asked questions.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-mute">
            Anything else, email{" "}
            <a
              href="mailto:hello@getpocketwize.com"
              className="font-medium text-primary transition-colors hover:text-primary-ink"
            >
              hello@getpocketwize.com
            </a>
            .
          </p>
        </div>

        <ul className="mx-auto mt-14 max-w-3xl space-y-3">
          {faqs.map((faq, i) => (
            <Reveal
              as="li"
              key={faq.question}
              delay={(i % 3) * 80}
              className="overflow-hidden rounded-2xl border border-line bg-paper transition-colors hover:border-ink/15"
            >
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="text-[16px] font-medium leading-snug text-ink sm:text-[17px]">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-cream text-primary transition-transform duration-300 group-open:rotate-45"
                  >
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                      <path
                        d="M7.5 3v9M3 7.5h9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6">
                  <p className="max-w-2xl text-[15px] leading-[1.65] text-mute">
                    {faq.answer}
                  </p>
                </div>
              </details>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
