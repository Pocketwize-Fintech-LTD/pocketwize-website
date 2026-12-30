import type { Metadata } from "next";
import LegalPage, { LegalTable, type LegalSection } from "../components/LegalPage";
import { COMPANY, EFFECTIVE_DATE } from "../legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Pocketwize",
  description:
    "How Pocketwize collects, uses and protects your personal and bank data under the Nigeria Data Protection Act 2023.",
  alternates: { canonical: "/privacy" },
};

const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        {COMPANY.name} (RC {COMPANY.rc}), {COMPANY.address}{" "}(&ldquo;Pocketwize&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;) is the data controller for the Pocketwize app
        and getpocketwize.com. We are registered with the Nigeria Data Protection
        Commission (NDPC) as a data controller and processor of major importance,
        registration ID {COMPANY.ndpc}. We have appointed a Data Protection Officer, as
        recorded in our NDPC registration; you can reach them at {mail}.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <LegalTable
          head={["Data", "What it is", "Where it comes from"]}
          rows={[
            [
              "Account details",
              "Name, email, phone number, password (stored only as a one-way hash), profile photo, app preferences",
              "You",
            ],
            [
              "Bank data",
              "Account names and numbers, balances, transactions and descriptions, and the last 4 digits of the BVN your bank holds for each account (never the full BVN)",
              "Your bank, through our licensed open-banking partner, only for accounts you link; or a bank statement or bank alert emails you choose to add (see below)",
            ],
            [
              "Bank alert emails",
              "If you connect Gmail: the date, amount, description and balance read from the alert emails your bank sends you. Not the emails themselves (see “Bank alert emails in Gmail” below)",
              "Your Gmail, with your permission",
            ],
            [
              "App usage (unless you ask us to stop)",
              "Which screens you open and features you use, with the time and your device type. Used only for our own totals and trends. Never amounts, names or anything you type",
              "The app",
            ],
            [
              "Your organisation of it",
              "Category labels, budgets, goals, subscription names you set",
              "You",
            ],
            ["Coach conversations", "What you ask the AI Coach and its answers", "You"],
            [
              "Voice typing",
              "If you speak a question to the Coach, your phone's own speech service (Apple on iPhone, Google on Android) turns it into text. Pocketwize receives only the text; we never receive or keep the audio",
              "You, through your phone",
            ],
            [
              "Documents you upload",
              "A bank statement you add for a bank (see “Bank statements you add” below), or a bank statement, screenshot or receipt you upload in the AI Coach, and the transactions read from it (see “Documents you upload” below)",
              "You",
            ],
            [
              "Device and security data",
              "Device type, app version, IP address, sign-in sessions, push notification token",
              "Your device",
            ],
            [
              "Payment records",
              "If you buy a paid plan: the plan, the store that billed it, the amount, currency and dates, and the store's transaction reference. Never your card details",
              "Apple or Google, through our subscription management provider",
            ],
          ]}
        />
        <p>
          We do not collect your bank login details. You enter them only in our
          open-banking partner&rsquo;s secure screen, and they never reach us.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it, and our lawful basis",
    body: (
      <>
        <LegalTable
          head={["Purpose", "Lawful basis (NDPA s.25)"]}
          rows={[
            [
              "Run your account and show your spending, budgets, subscriptions, savings and financial health score",
              "Contract",
            ],
            [
              "Link bank accounts you choose, and keep them up to date",
              "Consent, which you can withdraw by unlinking",
            ],
            [
              "Check that every bank you link is held by the same person, so no one can link another person's account",
              "Legitimate interest in preventing fraud",
            ],
            ["Answer your questions in the AI Coach", "Contract"],
            ["Read a document you upload and show you an analysis of it", "Contract"],
            [
              "Bring in your transactions from a bank statement you add, or from your bank's alert emails if you connect Gmail",
              "Consent, which you can withdraw by disconnecting Gmail or removing the bank",
            ],
            [
              "Sort a payment to a business we do not recognise, by asking an AI partner what kind of business the name is (the business name only)",
              "Legitimate interest in showing you accurate spending categories",
            ],
            ["Send sign-in codes, security alerts and service emails", "Contract"],
            ["Keep the service secure, find faults, and prevent abuse", "Legitimate interest"],
            [
              "Understand which features help people, so we can improve the app (app usage, in totals only)",
              "Legitimate interest in improving the service. You can object at any time: ask in Chat with Support (More → Help) or email hello@getpocketwize.com, and we stop counting your usage",
            ],
            [
              "Stop one person from opening several Pocketwize accounts, using a one-way fingerprint of the holders of banks you link and of the phone you link them from",
              "Legitimate interest in preventing abuse of free plans and fraud",
            ],
            [
              "Run your paid plan, and keep payment records for tax and accounting",
              "Contract, and legal obligation",
            ],
          ]}
        />
        <p>
          We do not use your data for credit decisions, do not sell it, and do not use it
          for advertising by others.
        </p>
      </>
    ),
  },
  {
    id: "automated-decisions",
    title: "Automated decisions",
    body: (
      <p>
        Categories, the financial health score and Coach answers are produced
        automatically. They are guidance, not financial advice, and you can change any
        category or label. The check that a bank you link is yours is automated too: if
        it refuses an account you believe is yours, contact us and a person will review it.
      </p>
    ),
  },
  {
    id: "uploads",
    title: "Documents you upload",
    body: (
      <>
        <p>
          In the AI Coach you can upload a bank statement (PDF, CSV or Excel), a photo or
          screenshot of one, or a photo of a receipt, to see an analysis of it: money in and
          out, spending by category and the biggest payments. You can then choose to keep
          its transactions for the Coach, so it can answer questions about months your
          linked banks do not cover. Upload only documents that are yours.
        </p>
        <ul>
          <li>
            <strong>The file is never stored.</strong> It is read in memory and discarded once
            the analysis is shown.
          </li>
          <li>
            <strong>Transactions you keep</strong> are stored with your account and used only
            by the AI Coach to answer your questions. They do not appear on your Home or
            Insights screens or affect your budgets or health score. If you do not keep them,
            nothing from the upload is stored. You can delete kept transactions at any time in
            Profile, under Data &amp; Privacy, and they are deleted with your account.
          </li>
          <li>
            <strong>CSV, Excel and PDFs with text</strong> are read by our own software. No AI
            provider sees them.
          </li>
          <li>
            <strong>Photos, screenshots, scanned PDFs and receipts</strong> are sent to our AI
            technology partner so the text can be read. The
            image is sent as it is, so it includes whatever the document shows, such as
            names and account numbers. The provider reads it to return the text and, under
            the settings we use, does not keep it or use it to train its models.
          </li>
          <li>
            Our records of an upload hold only counts, such as how many transactions were
            read and how much AI processing it used, never what the document said.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "statements",
    title: "Bank statements you add",
    body: (
      <>
        <p>
          When you add a bank, you can upload its statement (PDF or CSV) instead of linking
          the bank. We read the transactions in it and show them on your Home and Insights
          screens like a linked bank&rsquo;s. Upload only statements that are yours.
        </p>
        <ul>
          <li>
            <strong>The file is never stored.</strong> It is read in memory and discarded.
          </li>
          <li>
            <strong>A statement password</strong> is used only to open the file. We never keep
            it.
          </li>
          <li>
            The transactions read from it (date, amount, description, balance) are kept with
            your account until you delete them or your account.
          </li>
          <li>Statements are read by our own software. No AI provider sees them.</li>
        </ul>
      </>
    ),
  },
  {
    id: "gmail",
    title: "Bank alert emails in Gmail",
    body: (
      <>
        <p>
          For some banks you can connect Gmail so we can bring in your transactions from the
          alert emails your bank sends you.
        </p>
        <ul>
          <li>
            We ask Google for read-only access, and we only search for emails from the banks
            you choose. We cannot send, delete or change any email.
          </li>
          <li>
            From each bank alert we keep only the transaction: date, amount, description and
            balance. The email itself is never stored or logged, and no person at Pocketwize
            reads your emails.
          </li>
          <li>
            The key Google gives us is stored encrypted. Disconnect Gmail in the app at any
            time: we tell Google to cancel our access and delete the key. You can also remove
            our access in your Google Account settings.
          </li>
          <li>
            We never use Gmail data for advertising, never sell it, and never use it to train
            AI models.
          </li>
        </ul>
        <p>
          Pocketwize&rsquo;s use and transfer of information received from Google APIs adheres
          to the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          Only with service providers that process data for us under written agreements,
          and only what each one needs:
        </p>
        <ul>
          <li>
            <strong>Mono</strong> (our open-banking partner, licensed in Nigeria) — to link
            the bank accounts you choose and read their balances and transactions, read-only
          </li>
          <li>
            <strong>OpenRouter, which passes requests to Anthropic (Claude AI models)</strong>{" "}
            — our AI technology partners, to answer your AI Coach questions and to
            read photos you upload. They receive only what each request needs (totals,
            categories, known merchant names, your goals), never your full transaction
            descriptions or profile details; account numbers, phone numbers and emails are
            masked. The names of people you pay or who pay you are replaced with a code before
            anything reaches them, even when you type the name in a question, and the real name
            is put back only in the answer you see. Other words you type in a question are sent
            as you wrote them, so please do not type details you would not want shared. To sort a payment to a business we do not recognise, we send only the
            business name (for example &ldquo;Ade Ventures Ltd&rdquo;), never a person&rsquo;s
            name, an amount, a date or who you are. Under our agreements they do not keep your data or use it to train their
            models. The first time you use the AI Coach, the app asks your permission before
            anything is sent to an AI partner. If you say no, nothing is sent, and the rest of
            the app works as normal
          </li>
          <li>
            <strong>DigitalOcean</strong> — hosts our servers and main database (London,
            United Kingdom)
          </li>
          <li>
            <strong>Sentry</strong> — receives crash and error reports (device type, app
            version and what went wrong) so we can find and fix faults
          </li>
          <li>
            <strong>Google Play Integrity</strong> (Android only) — checks that the app on your
            phone is the genuine Pocketwize app
          </li>
          <li>
            <strong>Brevo</strong> — sends our emails, such as sign-in codes and password
            resets
          </li>
          <li>
            <strong>Expo, Apple Push Notification service and Google Firebase Cloud
            Messaging</strong> — deliver push notifications to your phone, using its push
            notification token
          </li>
          <li>
            <strong>Cloudinary</strong> — stores your profile photo, if you add one
          </li>
          <li>
            <strong>Apple App Store, Google Play and RevenueCat</strong> (our subscription
            management provider) — if you buy a paid plan, to take payment and confirm your subscription. Payment is made
            through Apple or Google; we never see your card details
          </li>
        </ul>
        <p>
          If you connect Gmail, Google also processes data as described in &ldquo;Bank alert
          emails in Gmail&rdquo;. You can ask us for more detail about any of these providers
          at any time (see &ldquo;Contact&rdquo;).
        </p>
        <p>
          We also disclose data when Nigerian law, a court or a regulator requires it, or
          to protect users from fraud.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Transfers outside Nigeria",
    body: (
      <p>
        Our servers and main database are hosted in the United Kingdom (London). Some of
        our providers also process data outside Nigeria. We use them only where the
        NDPA&rsquo;s conditions for transfer are met: the country offers adequate
        protection, or we have written contractual safeguards with the provider. Data sent
        to and stored with them is encrypted, and only Pocketwize systems can reach our
        database.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <LegalTable
          head={["Data", "Kept for"]}
          rows={[
            ["Bank data", "While the account is linked; deleted when you unlink it"],
            [
              "One-way fingerprint of a linked bank's holder and of the phone used to link it",
              "Until you delete your Pocketwize account, including after you unlink the bank",
            ],
            ["Coach conversations", "12 months"],
            ["Uploaded files", "Not stored"],
            [
              "Transactions you keep from uploads",
              "Until you delete them in Profile, or delete your account",
            ],
            ["In-app notifications", "12 months"],
            ["App usage", "13 months, or until you delete your account"],
            ["Bank connection updates", "30 days"],
            ["Expired sign-in sessions", "30 days"],
            ["Security and audit log", "24 months"],
            [
              "Payment records",
              "6 years after the payment, as Nigerian tax law requires, including after you delete your account",
            ],
            [
              "Backups",
              "Deleted data can stay in encrypted backups for up to 30 days, then it is overwritten",
            ],
            [
              "Your account after you delete it",
              "Erased straight away (copies in backups are overwritten within 30 days)",
            ],
            [
              "A record that a deleted account existed (no readable personal data)",
              "24 months, then erased",
            ],
          ]}
        />
        <p>
          A fingerprint is a one-way code made, with a secret key, from the account
          holder&apos;s name, the last 4 digits of their BVN, and the bank and last 4 digits
          of the account number (for the phone, from an id the app creates). It cannot be
          turned back into those details. We use it only to recognise the same person
          opening another Pocketwize account.
        </p>
        <p>
          When you delete your account, your personal and financial data is erased. We keep
          only a short record that the account existed: the dates it was opened and
          deleted, its plan, how many banks it linked, and one-way codes of its email
          address and fingerprints. None of it can be read back as your name, email, BVN or
          account number; the codes can only recognise the same person again, to prevent
          fraud and repeat sign-ups or to answer a lawful request about a given email. It
          is erased after 24 months.
        </p>
        <p>
          Payment records for a paid plan are kept for 6 years after each payment, even
          after you delete your account, because Nigerian tax law requires us to keep
          them. They hold only the plan, store, amount, dates and the store&rsquo;s
          transaction reference, are used only for tax, accounting, refunds and disputes,
          and are then erased.
        </p>
        <p>We keep some records longer only where Nigerian law requires it.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        Data is encrypted in transit and at rest, including backups; passwords and sign-in tokens are stored only as
        one-way hashes; sign-in tokens on your phone sit in its secure keychain; access is
        limited to staff who need it, and actions on your data, such as exports, deletions
        and unlinking a bank, are logged. No system is
        perfectly secure: if a breach puts your rights at risk, we will tell the NDPC
        within 72 hours and tell you without delay. More on our{" "}
        <a href="/security">Security</a> page.
      </p>
    ),
  },
  {
    id: "delete-account",
    title: "Delete your account",
    body: (
      <>
        <p>
          <strong>In the app:</strong> Profile, then Data &amp; Privacy, then Delete
          Account, and confirm it is you.
        </p>
        <p>
          <strong>Without the app:</strong> follow the steps on our{" "}
          <a href="/delete-account">Delete your account</a> page, or email {mail} from your
          account email with the subject &ldquo;Delete my account&rdquo;. We may ask you to
          confirm it is you, and we delete it within 30 days.
        </p>
        <p>
          Deleting from the app erases your account straight away, along with your linked
          bank data, transactions, budgets, goals, Coach conversations and notifications. Linked banks are disconnected. What we keep
          afterwards is described in &ldquo;How long we keep it&rdquo;. Deleting your
          account does not cancel a subscription bought through the App Store or Google
          Play; cancel it in your phone&rsquo;s subscription settings first.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <p>
        Under the NDPA you can access your data, correct it, delete it, receive a copy in
        a portable format, object to or restrict its use, and withdraw consent at any
        time. In the app you can unlink banks and delete your account. To get a copy of
        your data, or for anything else, ask in Chat with Support or write to {mail}; we
        reply within 30 days. You may
        also complain to the NDPC at{" "}
        <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer">
          ndpc.gov.ng
        </a>
        .
      </p>
    ),
  },
  {
    id: "permissions",
    title: "Permissions on your phone",
    body: (
      <>
        <p>
          The app asks for a permission only when you use the feature that needs it, and you
          can turn any of them off in your phone&rsquo;s settings:
        </p>
        <ul>
          <li>
            <strong>Camera and photos</strong> — to take or choose a profile picture, or a photo
            of a statement or receipt for the AI Coach. Only the photo you pick is used
          </li>
          <li>
            <strong>Microphone and speech recognition</strong> — only when you tap to speak a
            question to the Coach. Your phone turns it into text; we never receive the audio
          </li>
          <li>
            <strong>Notifications</strong> — for budget alerts, weekly reports and replies from
            support
          </li>
          <li>
            <strong>Face ID or fingerprint</strong> — to unlock the app. This stays on your
            phone; we never receive your face or fingerprint data
          </li>
        </ul>
        <p>We do not use your location, contacts or SMS messages.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Pocketwize is for people aged 18 and over. We do not knowingly collect data from
        children; if we learn we have, we delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        We will tell you in the app or by email before a material change takes effect,
        and ask for your consent again where the law requires it.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Data Protection Officer, {COMPANY.name}, {COMPANY.address}. Email: {mail}.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      effective={EFFECTIVE_DATE}
      intro={
        <p>
          Pocketwize reads the bank accounts you link, read-only, to show you where your
          money goes. We never move your money, never sell your data, and keep only what
          the service needs.
        </p>
      }
      sections={sections}
    />
  );
}
