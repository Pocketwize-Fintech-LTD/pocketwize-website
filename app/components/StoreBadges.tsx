import { STORES } from "../stores";
import Ion from "./Ion";

function GooglePlayLogo({ size = 22 }: { size?: number }) {
  // The four-colour Play triangle.
  return (
    <svg width={size} height={size} viewBox="0 0 24 26" aria-hidden>
      <path d="M1.1.5C.8.8.6 1.3.6 2v22c0 .7.2 1.2.5 1.5l.1.1L13.5 13.3V13L1.2.4 1.1.5Z" fill="#00D7FE" />
      <path d="m17.6 17.4-4.1-4.1V13l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-4.9 2.8-.1-.1Z" fill="#FFCE00" />
      <path d="M17.7 17.3 13.5 13 1.1 25.5c.5.5 1.2.5 2.1.1l14.5-8.3" fill="#FF3A44" />
      <path d="M17.7 8.7 3.2.4C2.3-.1 1.6 0 1.1.5L13.5 13l4.2-4.3Z" fill="#00F076" />
    </svg>
  );
}

function Badge({
  href,
  store,
  small,
  children,
}: {
  href: string;
  store: string;
  small: string;
  children: React.ReactNode;
}) {
  const inner = (
    <>
      {children}
      <span className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-medium tracking-wide text-white/75">
          {STORES.live ? small : "Coming soon on"}
        </span>
        <span className="mt-1 text-[17px] font-semibold tracking-[-0.01em]">{store}</span>
      </span>
    </>
  );
  const cls =
    "inline-flex h-[52px] min-w-[164px] items-center gap-3 rounded-2xl bg-black px-4 text-white ring-1 ring-white/10 transition-transform";
  if (!STORES.live) {
    return (
      <span className={`${cls} cursor-default opacity-95`} aria-label={`${store}, coming soon`}>
        {inner}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} hover:-translate-y-0.5`}
      aria-label={`${small} ${store}`}
    >
      {inner}
    </a>
  );
}

export default function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Badge href={STORES.apple} store="App Store" small="Download on the">
        <Ion name="logo-apple" size={26} />
      </Badge>
      <Badge href={STORES.google} store="Google Play" small="Get it on">
        <GooglePlayLogo />
      </Badge>
    </div>
  );
}

/**
 * The one call to action across the site. /download opens the App Store on an iPhone or iPad
 * and Google Play on Android; on a computer it goes to the download section (QR code).
 */
export function DownloadButton({
  className = "",
  children = "Download the app",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a href="/download" className={className}>
      {children}
      <Ion name="download" size={16} />
    </a>
  );
}
