import type { ReactNode } from "react";
import Container from "./Container";
import Footer from "./Footer";
import Nav from "./Nav";

export type LegalSection = { id: string; title: string; body: ReactNode };

/**
 * The shared layout for Privacy, Terms and Security: a title block, a
 * contents list (sticky beside the text on wide screens, above it on phones)
 * and numbered sections that can be linked to (/privacy#rights).
 */
export default function LegalPage({
  eyebrow,
  title,
  effective,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  effective?: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="flex flex-1 flex-col bg-paper text-ink">
      <Nav />
      <main className="flex-1">
        <section className="border-b border-line bg-cream">
          <Container className="pb-12 pt-32 sm:pt-36">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-primary">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[44px]">
              {title}
            </h1>
            {effective && (
              <p className="mt-4 text-[14px] text-mute">Effective {effective}</p>
            )}
            <div className="mt-6 max-w-2xl text-[16px] leading-[1.7] text-ink-soft">
              {intro}
            </div>
          </Container>
        </section>

        <Container className="py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-soft">
                On this page
              </p>
              <ol className="mt-4 space-y-2.5 border-l border-line pl-4 text-[14px]">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-mute transition-colors hover:text-primary"
                    >
                      {i + 1}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <article className="legal min-w-0 max-w-3xl">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 pb-10">
                  <h2>
                    <span className="text-soft">{i + 1}.</span> {s.title}
                  </h2>
                  {s.body}
                </section>
              ))}
            </article>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

/** A two- or three-column table that scrolls sideways on a narrow phone instead of overflowing. */
export function LegalTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="my-5 overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
        <thead className="bg-cream">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-medium text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-line-soft align-top">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-3 ${j === 0 ? "font-medium text-ink" : "text-ink-soft"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
