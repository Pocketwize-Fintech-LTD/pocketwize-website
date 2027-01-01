import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";
import { COMPANY, EFFECTIVE_DATE } from "../legal";

export const metadata: Metadata = {
  title: "Terms of Use | Pocketwize",
  description: "The terms for using the Pocketwize app and website.",
  alternates: { canonical: "/terms" },
};

const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        Pocketwize is operated by {COMPANY.name} (RC {COMPANY.rc}), {COMPANY.address}.
        The product carries the company&rsquo;s own name.
      </p>
    ),
  },
  {
    id: "eligibility",
    title: "Who can use Pocketwize",
    body: (
      <p>
        You must be 18 or older, able to enter a binding contract, and use Pocketwize for
        yourself. One person, one account.
      </p>
    ),
  },
  {
    id: "the-service",
    title: "What Pocketwize is, and is not",
    body: (
      <>
        <p>
          Pocketwize gives you read-only insight into bank accounts you own: balances,
          categorised spending, budgets, subscriptions, savings and a financial health
          score, with an AI Coach.
        </p>
        <p>
          <strong>Pocketwize is not a bank</strong> and is not licensed by the Central Bank
          of Nigeria to hold deposits. We do not hold your money, make payments or
          transfers, or give loans. Nothing in the app is financial, investment, tax or
          legal advice: it is general information to help you decide for yourself.
          Consider professional advice before financial decisions.
        </p>
      </>
    ),
  },
  {
    id: "your-account",
    title: "Your account",
    body: (
      <p>
        Give true and current information, keep your password and device secure, and tell
        us at once at {mail} if you think someone else has accessed your account. You are
        responsible for what happens under your account until you tell us.
      </p>
    ),
  },
  {
    id: "linking",
    title: "Identity verification and linking accounts",
    body: (
      <>
        <p>
          Before you link a bank account, we verify your identity with your BVN, by a code
          sent to a phone number or email registered on it.{" "}
          <strong>You may link only accounts held in your own name under your own
          BVN.</strong> We check each account you link, and we unlink and refuse
          any account that is not yours, before any of its transactions are read. Linking,
          or trying to link, someone else&rsquo;s account breaches these terms and may be
          reported to the authorities.
        </p>
        <p>
          Bank data reaches us through Mono, a licensed open-banking provider;
          Mono&rsquo;s own terms apply to the connection. You can unlink an account at any
          time in the app.
        </p>
      </>
    ),
  },
  {
    id: "accuracy",
    title: "Accuracy",
    body: (
      <p>
        We work to categorise and calculate correctly, but data comes from your bank and
        Mono and can be late, incomplete or wrong, and automated categories can be
        mistaken. Check important figures against your bank statement. You can correct
        categories and labels in the app.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You must not:</p>
        <ul>
          <li>link or try to link an account that is not yours, or use someone else&rsquo;s identity</li>
          <li>break the law, or use Pocketwize for fraud or money laundering</li>
          <li>copy, scrape, reverse-engineer or resell the app or its data</li>
          <li>
            create more than one account, sign up with a temporary or throwaway email
            address, or use someone else&rsquo;s email to get another account
          </li>
          <li>
            guess passwords or codes, get around sign-in limits, or try to reach another
            user&rsquo;s data
          </li>
          <li>interfere with its security or overload it</li>
          <li>use the AI Coach to produce unlawful or harmful content</li>
        </ul>
      </>
    ),
  },
  {
    id: "fees",
    title: "Plans and fees",
    body: (
      <>
      <p>
        Pocketwize has a free plan. Paid features, if offered, show their price before you
        pay, are charged through the payment provider shown, and renew until you cancel.
        You can cancel at any time; access continues to the end of the period already
        paid, and payments are not refunded except where Nigerian consumer law (including
        the FCCPA 2018) requires. If you subscribe through the Apple App Store or Google
        Play, that store takes the payment and handles renewal, cancellation and refunds
        under its own terms; manage it in your store account settings. Subscriptions renew
        automatically unless you turn off auto-renew at least 24 hours before the period ends.
        If a price changes, your store tells you first and the new price applies only from your
        next renewal. Deleting your Pocketwize account does not cancel a store subscription;
        cancel it in your store account settings.
      </p>
      <p>
        If you pay on our website (getpocketwize.com/pro), Paystack takes the payment by card,
        bank transfer or USSD. Each payment buys one month or one year of the plan shown and
        does not renew by itself; we email you before it ends so you can pay again if you
        want to. Paying before the end adds to the time you have left, and switching plan turns
        the days you have left into days of the new plan by price. If a payment is taken but
        your plan is not unlocked, or you are charged twice, contact us and we will unlock it or
        refund the extra payment. Other website payments are not refunded except where
        Nigerian consumer law (including the FCCPA 2018) requires.
      </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    body: (
      <p>
        Pocketwize relies on Mono, NIBSS and other providers. We are not responsible for
        their services, outages or terms, though we choose them carefully.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <p>
        The Pocketwize name, logo, app and content belong to {COMPANY.name}. We give you a
        personal, non-transferable licence to use the app while you have an account. Your
        data stays yours; you let us process it only to provide the service, as set out in
        our <a href="/privacy">Privacy Policy</a>.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Availability and liability",
    body: (
      <p>
        We provide Pocketwize &ldquo;as is&rdquo; and do not promise it will always be
        available or free of errors. As far as the law allows, we are not liable for
        indirect or consequential loss, or for decisions you make based on the app; our
        total liability to you is limited to the fees you paid us in the 12 months before
        the claim, or &#8358;5,000 if you paid nothing. Nothing in these terms limits
        liability that cannot be limited under Nigerian law.
      </p>
    ),
  },
  {
    id: "closing",
    title: "Suspension and closing your account",
    body: (
      <p>
        You can delete your account in Settings at any time. We may suspend or close an
        account that breaches these terms, especially the sections on linking accounts and
        acceptable use, and will tell you why unless the law prevents it. When an account is
        deleted we remove your personal and financial data, except the limited records the
        law or security requires us to keep for a time, such as payment records, the record
        that the account was deleted, and security logs. Our{" "}
        <a href="/privacy">Privacy Policy</a> lists each one and how long it is kept.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law and disputes",
    body: (
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria. Write to
        us first and we will try to resolve it within 30 days; otherwise disputes go to
        the courts of Lagos State.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        We will tell you in the app or by email before a material change takes effect.
        Continuing to use Pocketwize afterwards means you accept the new terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        {COMPANY.name}, {COMPANY.address}. Email: {mail}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      effective={EFFECTIVE_DATE}
      intro={
        <p>
          By creating a Pocketwize account you agree to these terms. If you do not agree,
          do not use the app. How we handle your data is in our{" "}
          <a href="/privacy" className="text-primary underline underline-offset-4">
            Privacy Policy
          </a>
          .
        </p>
      }
      sections={sections}
    />
  );
}
