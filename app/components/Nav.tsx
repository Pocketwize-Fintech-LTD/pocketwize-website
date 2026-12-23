import Link from "next/link";
import Container from "./Container";
import EarlyAccessTrigger from "./early-access/Trigger";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavMenu from "./NavMenu";
import ThemeToggle from "./ThemeToggle";

export type NavChild = { label: string; href: string; description?: string };
export type NavColumn = { heading: string; items: NavChild[] };
export type NavItem =
  | { label: string; href: string }
  | { label: string; columns: NavColumn[] };

export const navItems: NavItem[] = [
  {
    label: "Product",
    columns: [
      {
        heading: "Features",
        items: [
          {
            label: "Smart spending insights",
            href: "/#features",
            description: "See where your money actually goes.",
          },
          {
            label: "AI financial coach",
            href: "/#features",
            description: "Ask about your finances in plain language.",
          },
          {
            label: "Financial stress detection",
            href: "/#features",
            description: "Spot unhealthy patterns before they bite.",
          },
          {
            label: "Intelligent budgeting",
            href: "/#features",
            description: "Adaptive budgets, not rigid rules.",
          },
          {
            label: "Savings & goal tracking",
            href: "/#features",
            description: "Stay consistent without spreadsheets.",
          },
          {
            label: "Personalized alerts",
            href: "/#features",
            description: "Know before bills and low balances.",
          },
        ],
      },
      {
        heading: "How it works",
        items: [
          {
            label: "Connect your accounts",
            href: "/#how-it-works",
            description: "Link your bank or track manually.",
          },
          {
            label: "Understand your patterns",
            href: "/#how-it-works",
            description: "Surface habits you couldn't see from inside.",
          },
          {
            label: "Get smart guidance",
            href: "/#how-it-works",
            description: "Proactive, personalized recommendations.",
          },
        ],
      },
    ],
  },
  {
    label: "Why Pocketwize",
    columns: [
      {
        heading: "Why Pocketwize",
        items: [
          {
            label: "Clarity, not stress",
            href: "/#benefits",
            description: "Understand spending, stay on your goals.",
          },
          {
            label: "Guidance that knows you",
            href: "/#benefits",
            description: "Adapts to your habits the more you use it.",
          },
        ],
      },
    ],
  },
  { label: "Trust", href: "/#trust" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-1 z-40 sm:top-2">
      <Container size="wide">
        <div className="flex h-14 items-center justify-between rounded-full border border-line/60 bg-paper/70 pr-2 pl-4 shadow-lg shadow-ink/5 backdrop-blur-xl sm:h-16 sm:pr-3 sm:pl-6">
          <Link href="/" aria-label="Pocketwize home" className="shrink-0">
            <Logo />
          </Link>

          <NavMenu items={navItems} />

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <EarlyAccessTrigger className="pw-sheen hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[14px] font-medium text-paper transition-colors hover:bg-primary-ink md:inline-flex">
              Join early access
              <svg
                aria-hidden
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M3 7h8M7.5 3.5 11 7l-3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </EarlyAccessTrigger>
            <MobileMenu items={navItems} />
          </div>
        </div>
      </Container>
    </header>
  );
}
