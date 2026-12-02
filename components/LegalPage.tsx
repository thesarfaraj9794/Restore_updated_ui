import { company } from "@/lib/content";
import { PageHero } from "./sections";

export type LegalSection = { h: string; p: string[] };

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: title }]} eyebrow={`Last updated · ${updated}`} title={title} lede={intro} />
      <section className="py-12 md:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <aside className="hidden lg:col-span-4 lg:block">
            <nav aria-label="Sections" className="card sticky top-36 p-5">
              <p className="mb-3 text-xs font-bold tracking-wider text-muted uppercase">On this page</p>
              <ol className="space-y-2 text-sm">
                {sections.map((s, i) => (
                  <li key={s.h}>
                    <a href={`#s${i + 1}`} className="text-fg/80 hover:text-brand dark:hover:text-gold">
                      {i + 1}. {s.h}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="card divide-y divide-line px-6 md:px-8 lg:col-span-8">
            {sections.map((s, i) => (
              <section key={s.h} id={`s${i + 1}`} className="scroll-mt-36 py-7">
                <h2 className="text-lg font-bold text-fg">
                  {i + 1}. {s.h}
                </h2>
                {s.p.map((para) => (
                  <p key={para} className="mt-3 leading-relaxed text-muted">
                    {para}
                  </p>
                ))}
              </section>
            ))}
            <section className="py-7 text-sm leading-relaxed text-muted">
              <p className="font-bold text-fg">Contact us</p>
              <p className="mt-2">
                {company.legal}
                <br />
                {company.address.join(", ")}
                <br />
                <a href={`mailto:${company.support}`} className="font-semibold text-brand dark:text-gold">
                  {company.support}
                </a>{" "}
                · {company.phone}
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
