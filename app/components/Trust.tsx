import Container from "./Container";
import Ion, { type IonName } from "./Ion";
import Reveal from "./Reveal";
import { MonoLogo } from "./SecuredBy";

type Item = { title: string; body: string; icon: IonName | "mono" };

// Only claims we can stand behind: no ratings, user counts or awards until they are real.
const items: Item[] = [
  {
    title: "Registered with NDPC",
    body: "Registered with the Nigeria Data Protection Commission as a data controller (NDPC/DCP/14691).",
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
    title: "We never sell your data",
    body: "Your money data is used to help you, not sold to advertisers or lenders.",
    icon: "checkmark-circle",
  },
  {
    title: "Registered Nigerian company",
    body: "Pocketwize Solutions Ltd, registered with the CAC (RC 9460345).",
    icon: "business",
  },
];

export default function Trust() {
  return (
    <section id="trust" className="relative overflow-hidden bg-cream/40 py-16 sm:py-24">
      <Container size="default" className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="pw-display text-[34px] font-medium leading-[1.1] text-ink sm:text-[46px]">
            Your financial data <span className="text-primary">stays protected.</span>
          </h2>
        </div>

        <ul className="mx-auto mt-16 grid max-w-5xl gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 80} className="flex flex-col items-center text-center">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-paper text-primary shadow-[0_8px_24px_-12px_rgba(11,15,25,0.25)] ring-1 ring-line">
                {item.icon === "mono" ? (
                  <span className="w-11 text-ink [&_svg]:h-auto [&_svg]:w-full">
                    <MonoLogo />
                  </span>
                ) : (
                  <Ion name={item.icon} size={28} />
                )}
              </span>
              <h3 className="mt-5 text-[18px] font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 max-w-[18rem] text-[14.5px] leading-[1.6] text-mute">{item.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
