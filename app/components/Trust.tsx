import Container from "./Container";
import Ion, { type IonName } from "./Ion";
import Reveal from "./Reveal";
import { MonoLogo } from "./SecuredBy";

type Item = {
  title: string;
  body: string;
  icon: IonName | "mono";
};

// Only claims we can stand behind: no ratings, user counts or awards until they are real.
const items: Item[] = [
  {
    title: "Registered with NDPC",
    body: "Registered with the Nigeria Data Protection Commission as a data controller.",
    icon: "shield-checkmark",
  },
  {
    title: "Bank linking by Mono",
    body: "Bank connections are handled by Mono and are read-only. We never see your bank login.",
    icon: "mono",
  },
  {
    title: "Read-only access",
    body: "Pocketwize can read your transactions to explain them. It can never move money or make payments.",
    icon: "card",
  },
  {
    title: "Encrypted connections",
    body: "Everything between the app, our servers and your bank link travels encrypted.",
    icon: "lock-closed",
  },
  {
    title: "Registered with the CAC",
    body: "Pocketwize Solutions Ltd is a company registered with the Corporate Affairs Commission.",
    icon: "bank",
  },
];

function TrustIcon({ icon }: { icon: Item["icon"] }) {
  if (icon === "mono")
    return (
      <span className="w-[96px] [&_svg]:h-auto [&_svg]:w-full">
        <MonoLogo />
      </span>
    );
  return <Ion name={icon} size={40} />;
}

export default function Trust({ heading = true }: { heading?: boolean }) {
  return (
    <section
      id="trust"
      className="relative overflow-hidden bg-cream/40 py-16 sm:py-24"
    >
      <Container size="default" className="relative">
        {heading && (
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="pw-display text-[34px] font-medium leading-[1.1] text-ink sm:text-[46px]">
              Your financial data{" "}
              <span className="text-primary">stays protected.</span>
            </h2>
          </div>
        )}

        <ul
          className={`mx-auto flex ${heading ? "mt-16" : ""} max-w-5xl flex-wrap justify-center gap-x-10 gap-y-14`}
        >
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 3) * 80}
              className="flex w-full flex-col items-center text-center sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.75rem)]"
            >
              {/* Plain ink marks, no background: black in light mode, white in dark, like Mono's. */}
              <span className="flex h-12 items-center text-ink">
                <TrustIcon icon={item.icon} />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[18rem] text-[14.5px] leading-[1.6] text-mute">
                {item.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
