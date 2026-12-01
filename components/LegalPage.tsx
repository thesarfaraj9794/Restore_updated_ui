import { company } from "@/lib/content";
import { Lines, Reveal } from "@/components/ui/motion";
import { SectionLabel } from "@/components/blocks";

export type LegalSection = { h: string; p: string[] };

export default function LegalPage({
  label,
  title,
  updated,
  intro,
  sections,
}: {
  label: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="bg-paper pt-36 pb-28 md:pt-48 md:pb-40">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel>{label}</SectionLabel>
            <Lines as="h1" className="display mt-8 text-[clamp(3rem,6vw,5.5rem)]">
              {title}
            </Lines>
            <p className="eyebrow mt-6 text-stone">Last updated · {updated}</p>
            <nav aria-label="Sections" className="mt-10 hidden lg:block">
              <ol className="space-y-2 text-sm text-stone">
                {sections.map((s, i) => (
                  <li key={s.h}>
                    <a href={`#s${i + 1}`} className="hover:text-ink">
                      {String(i + 1).padStart(2, "0")} {s.h}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="display text-3xl leading-snug md:text-4xl">{intro}</p>
          </Reveal>
          <div className="mt-14">
            {sections.map((s, i) => (
              <section key={s.h} id={`s${i + 1}`} className="scroll-mt-32 border-t border-line py-10">
                <h2 className="flex gap-4 text-xl font-medium">
                  <span className="font-mono text-sm text-stone">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                {s.p.map((para) => (
                  <p key={para} className="mt-4 leading-relaxed text-ink/75">
                    {para}
                  </p>
                ))}
              </section>
            ))}
            <section className="border-t border-line py-10 text-sm leading-relaxed text-stone">
              {company.legal}
              <br />
              {company.address.join(", ")}
              <br />
              <a href={`mailto:${company.support}`} className="link-u text-ink">
                {company.support}
              </a>{" "}
              · {company.phone}
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
