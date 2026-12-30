import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";
import { COMPANY, EFFECTIVE_DATE } from "../legal";

export const metadata: Metadata = {
  title: "Delete your account | Pocketwize",
  description:
    "How to delete your Pocketwize account and data, in the app or without it, and what we delete and keep.",
  alternates: { canonical: "/delete-account" },
};

const requestLink = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Delete my account")}`;

const sections: LegalSection[] = [
  {
    id: "in-the-app",
    title: "In the app",
    body: (
      <p>
        Open Pocketwize, go to <strong>Profile</strong>, then <strong>Data &amp; Privacy</strong>,
        then <strong>Delete Account</strong>, and confirm it is you with your password, Face ID
        or fingerprint. Your account is erased straight away.
      </p>
    ),
  },
  {
    id: "without-the-app",
    title: "Without the app",
    body: (
      <>
        <p>
          If you no longer have the app, <a href={requestLink}>email {COMPANY.email}</a> from the
          email address you signed up with, with the subject &ldquo;Delete my account&rdquo;. You
          do not need to sign in or reinstall anything.
        </p>
        <p>
          We may ask you to confirm it is you, so nobody else can delete your account. We then
          delete it within 30 days and email you when it is done.
        </p>
      </>
    ),
  },
  {
    id: "what-we-delete",
    title: "What we delete",
    body: (
      <ul>
        <li>Your profile: name, email, phone number, password and profile photo</li>
        <li>Linked banks (they are disconnected) and all their balances and transactions</li>
        <li>Transactions from bank statements and bank alert emails</li>
        <li>Budgets, savings goals, category labels and subscription settings</li>
        <li>AI Coach conversations, notifications and sign-in sessions</li>
      </ul>
    ),
  },
  {
    id: "what-we-keep",
    title: "What we keep, and for how long",
    body: (
      <ul>
        <li>
          <strong>A record that the account existed</strong> (dates, plan, how many banks it
          linked, and one-way codes that cannot be read back as your details), to prevent fraud
          and repeat sign-ups: 24 months
        </li>
        <li>
          <strong>Payment records</strong> for a paid plan (plan, store, amount, dates and the
          store&rsquo;s reference), as Nigerian tax law requires: 6 years after each payment
        </li>
        <li>
          <strong>Security and audit log</strong> entries: 24 months
        </li>
        <li>
          <strong>Encrypted backups</strong>: deleted data is overwritten within 30 days
        </li>
      </ul>
    ),
  },
  {
    id: "subscriptions",
    title: "Paid plans",
    body: (
      <p>
        Deleting your account does not cancel a subscription bought through the App Store or
        Google Play. Cancel it first in your phone&rsquo;s subscription settings. More detail is
        in our <a href="/privacy#retention">Privacy Policy</a>.
      </p>
    ),
  },
];

export default function DeleteAccountPage() {
  return (
    <LegalPage
      eyebrow="Your data"
      title="Delete your account"
      effective={EFFECTIVE_DATE}
      intro={
        <p>
          You can delete your Pocketwize account and its data at any time, in the app or
          without it. {COMPANY.name} is responsible for your data.
        </p>
      }
      sections={sections}
    />
  );
}
