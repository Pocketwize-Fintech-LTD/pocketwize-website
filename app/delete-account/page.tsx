import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";
import { COMPANY } from "../legal";

export const metadata: Metadata = {
  title: "Delete your account | Pocketwize",
  description:
    "How to delete your Pocketwize account and data, and what we keep afterwards.",
  alternates: { canonical: "/delete-account" },
};

const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

const sections: LegalSection[] = [
  {
    id: "in-the-app",
    title: "Delete it in the app",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Open Pocketwize and sign in.</li>
        <li>Go to Profile, then Data &amp; Privacy.</li>
        <li>Tap Delete Account and confirm it is you.</li>
      </ol>
    ),
  },
  {
    id: "by-email",
    title: "No longer have the app?",
    body: (
      <p>
        Email {mail} from the email address on your Pocketwize account, with the subject
        &ldquo;Delete my account&rdquo;. We may ask you to confirm it is you before we
        delete anything. We reply to deletion requests within the time the Nigeria Data
        Protection Act 2023 allows.
      </p>
    ),
  },
  {
    id: "what-is-deleted",
    title: "What is deleted",
    body: (
      <p>
        Your account details, linked bank data, transactions, budgets, goals, Coach
        conversations, notifications and app usage. Linked banks are disconnected. Your
        account is held for 30 days in case of a mistake or dispute, then erased.
      </p>
    ),
  },
  {
    id: "what-we-keep",
    title: "What we keep",
    body: (
      <>
        <p>
          A short record that the account existed, for 24 months: the dates it was opened
          and deleted, its plan, how many banks it linked, and one-way codes of its email
          address and fingerprints. None of it can be read back as your name, email, BVN
          or account number. We use it only to prevent fraud and repeat sign-ups, and to
          answer lawful requests.
        </p>
        <p>
          We keep some records longer only where Nigerian law requires it. Full details
          are in our{" "}
          <a href="/privacy#retention" className="text-primary underline underline-offset-4">
            Privacy Policy
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "subscriptions",
    title: "Paid plans",
    body: (
      <p>
        Deleting your account does not cancel a subscription bought through the App Store
        or Google Play. Cancel it first in your phone&rsquo;s subscription settings.
      </p>
    ),
  },
];

export default function DeleteAccountPage() {
  return (
    <LegalPage
      eyebrow="Your data"
      title="Delete your Pocketwize account"
      intro={
        <p>
          You can delete your account and your data at any time. Here is how, and what
          happens next.
        </p>
      }
      sections={sections}
    />
  );
}
