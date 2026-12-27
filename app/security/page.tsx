import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";
import { COMPANY } from "../legal";

export const metadata: Metadata = {
  title: "Security | Pocketwize",
  description:
    "How Pocketwize protects your account and bank data, and how to report a security issue.",
  alternates: { canonical: "/security" },
};

const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

const sections: LegalSection[] = [
  {
    id: "read-only",
    title: "Read-only by design",
    body: (
      <p>
        Pocketwize can see the accounts you link but can never move money from them. Bank
        connections run through Mono, a licensed open-banking provider. You sign in to your
        bank in Mono&rsquo;s screen, so your bank password never reaches us.
      </p>
    ),
  },
  {
    id: "your-accounts-only",
    title: "Only your own accounts",
    body: (
      <p>
        Every bank you link must be held by the same person as the first one you linked: we
        compare the holder&rsquo;s name and the last 4 digits of the BVN your bank reports. An
        account that is not yours is unlinked and refused before any of its transactions are
        read, and the same bank holder can belong to only one Pocketwize account.
      </p>
    ),
  },
  {
    id: "protection",
    title: "How we protect your data",
    body: (
      <ul>
        <li>All traffic between the app, our servers and our providers is encrypted (HTTPS/TLS).</li>
        <li>Passwords are stored only in a one-way scrambled form; we cannot read them.</li>
        <li>
          Sign-in sessions expire, rotate every time they are used, and are all signed out
          if an old one is ever reused.
        </li>
        <li>One-time codes expire after 10 minutes.</li>
        <li>On your phone, sign-in tokens are kept in the device&rsquo;s secure keychain.</li>
        <li>We never ask for or keep your full BVN; we hold only the last 4 digits your bank reports.</li>
        <li>
          Access to personal data is limited to staff who need it, and actions on your data
          (exports, deletions, unlinking a bank) are logged.
        </li>
        <li>Sign-in and code requests are rate-limited to stop guessing.</li>
      </ul>
    ),
  },
  {
    id: "your-part",
    title: "Keeping your account safe",
    body: (
      <>
        <ul>
          <li>Use a strong password you do not use anywhere else.</li>
          <li>Turn on Face ID or fingerprint unlock in the app&rsquo;s settings.</li>
          <li>
            Pocketwize will never ask for your password, PIN or one-time code by phone,
            email or social media.
          </li>
        </ul>
        <p>
          Got an email saying your password changed and it was not you? Use &ldquo;Forgot
          password&rdquo; in the app straight away, then write to {mail}.
        </p>
      </>
    ),
  },
  {
    id: "disclosure",
    title: "Responsible disclosure",
    body: (
      <>
        <p>
          If you find a security weakness in Pocketwize, please tell us at {mail} with the
          subject &ldquo;Security&rdquo;. Include the steps to reproduce it and what you
          think the impact is. We will reply within 3 working days and keep you updated
          until it is fixed.
        </p>
        <p>While you test, please:</p>
        <ul>
          <li>use only your own account and data, never another person&rsquo;s;</li>
          <li>not access, change or delete data that is not yours;</li>
          <li>not run denial-of-service, spam or social-engineering attacks;</li>
          <li>give us reasonable time to fix the issue before telling anyone else.</li>
        </ul>
        <p>
          We will not take legal action against research done in good faith within these
          rules, and we are happy to credit you once the issue is fixed.
        </p>
      </>
    ),
  },
];

export default function SecurityPage() {
  return (
    <LegalPage
      eyebrow="Trust"
      title="Security"
      intro={
        <p>
          Your bank data is sensitive. Here is how Pocketwize protects it, and how to tell
          us if you find a problem.
        </p>
      }
      sections={sections}
    />
  );
}
