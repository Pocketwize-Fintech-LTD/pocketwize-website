import { AppPhone } from "./PhoneScreens";
import Container from "./Container";
import StoreBadges from "./StoreBadges";

export default function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-primary-soft/60">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 h-[520px] w-[520px] rounded-full bg-primary/15 blur-3xl pw-blob"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-secondary/10 blur-3xl pw-blob"
        style={{ animationDelay: "-9s" }}
      />

      <Container
        size="wide"
        className="relative pt-24 pb-10 sm:pt-24 sm:pb-12 lg:pt-20 lg:pb-12"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">

          <div className="text-center lg:col-span-7 lg:text-left">
            <h1 className="pw-display pw-fade-up-delay-1 text-[44px] font-medium leading-[1.05] text-ink sm:text-[60px] lg:text-[76px]">
              Your AI financial
              <br className="hidden sm:block" /> companion
              <span className="block text-primary">for everyday life.</span>
            </h1>

            <p className="pw-fade-up-delay-2 mx-auto mt-8 max-w-xl text-[18px] leading-[1.6] text-mute sm:text-[20px] lg:mx-0">
              Pocketwize is your AI financial companion helping you understand
              spending, reduce financial stress, and build long-term wealth with
              smarter money decisions.
            </p>

            <div className="pw-fade-up-delay-3 mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-start">
              <StoreBadges className="justify-center lg:justify-start" />
            </div>

            <TrustStrip />
          </div>

          <div className="pw-fade-up-delay-2 lg:col-span-5">
            <div className="relative mx-auto flex justify-center lg:justify-end">
              <div
                aria-hidden
                className="pw-phone-glow pointer-events-none absolute inset-0 -z-10 translate-y-4 rounded-[3rem] bg-primary/18 blur-3xl"
              />

              {/* Real app screen (AI Coach), following the site's light/dark theme. */}
              <div className="pw-float relative w-[210px] sm:w-[240px] lg:w-[250px] xl:w-[270px]">
                <AppPhone screen="coach" mode="light" priority className="pw-only-light w-full" />
                <AppPhone screen="coach" mode="dark" className="pw-only-dark w-full" />
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

function TrustStrip() {
  const items = [
    "Read-only access",
    "Encrypted connections",
    "Registered with the NDPC",
  ];
  return (
    <div className="pw-fade-up-delay-3 mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] text-soft lg:justify-start">
      {items.map((item, i) => (
        <span key={item} className="inline-flex items-center gap-3">
          {i > 0 && <span className="h-1 w-1 rounded-full bg-line" />}
          <span className="inline-flex items-center gap-1.5">
            <CheckTiny />
            {item}
          </span>
        </span>
      ))}
    </div>
  );
}

function CheckTiny() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="m2.5 6.2 2.2 2.2 4.8-4.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-mute"
      />
    </svg>
  );
}
