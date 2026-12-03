import type { ComponentProps, ReactNode } from "react";
import { company } from "@/lib/content";
import { PageHero } from "./sections";
import Icon from "./ui/Icon";

type IconKey = ComponentProps<typeof Icon>["name"];

export type LegalSection = { h: string; p: string[]; icon?: IconKey };
export type GlanceItem = { icon: IconKey; title: string; body: string; tone?: "warn" | "ok" };

export default function LegalPage({
  title,
  updated,
  intro,
  note,
  glance,
  visual,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  /** highlighted advisory shown under the intro, in bold gold */
  note?: string;
  /** key points summarised in a card beside the hero */
  glance?: GlanceItem[];
  /** custom right-hand hero visual; takes the place of the glance card */
  visual?: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: title }]}
        eyebrow={`Last updated · ${updated}`}
        title={title}
        lede={intro}
        aside={
          visual ??
          (glance && (
            <div className="card relative p-5 sm:p-6">
              <p className="mb-4 flex items-center gap-2 text-xs font-bold tracking-wider text-gold-600 uppercase dark:text-gold">
                <Icon name="spark" className="h-4 w-4" /> At a glance
              </p>
              <ul className="space-y-3">
                {glance.map((g) => (
                  <li key={g.title} className="flex items-start gap-3 rounded-xl border border-line bg-bg p-3.5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        g.tone === "warn" ? "bg-red-500/10 text-red-600 dark:text-red-400" : "bg-brand/10 text-brand dark:text-gold"
                      }`}
                    >
                      <Icon name={g.icon} className="h-5 w-5" strokeWidth={2.2} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-fg">{g.title}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-muted">{g.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))
        }
      >
        {note && (
          <p className="mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3.5 text-base leading-snug font-bold text-gold-600 md:text-lg dark:text-gold">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-brand-900">
              <Icon name="shield" className="h-4.5 w-4.5" strokeWidth={2.4} />
            </span>
            <span className="pt-1 md:pt-0.5">{note}</span>
          </p>
        )}
      </PageHero>

      <section className="py-12 md:py-16">
        <div className="container-x grid items-start gap-8 lg:grid-cols-12">
          {/* sticky left rail: contents + help */}
          <aside className="space-y-4 lg:sticky lg:top-36 lg:col-span-4">
            <nav aria-label="Sections" className="card hidden p-5 lg:block">
              <p className="mb-4 text-xs font-bold tracking-wider text-muted uppercase">On this page</p>
              <ol className="space-y-1">
                {sections.map((s, i) => (
                  <li key={s.h}>
                    <a
                      href={`#s${i + 1}`}
                      className="group flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-fg/80 transition-colors hover:bg-subtle hover:text-brand dark:hover:text-gold"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand transition-colors group-hover:bg-brand group-hover:text-white dark:text-gold">
                        {i + 1}
                      </span>
                      {s.h}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="relative hidden overflow-hidden rounded-[1.25rem] bg-brand-900 p-6 text-white lg:block">
              <div aria-hidden className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gold/20 blur-2xl" />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-gold">
                <Icon name="headset" className="h-5.5 w-5.5" />
              </span>
              <p className="relative mt-4 text-lg font-extrabold">Questions before you buy?</p>
              <p className="relative mt-1 text-sm text-white/75">Talk to our team — we&apos;ll help you pick the right plan.</p>
              <div className="relative mt-5 grid gap-2">
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25d366] py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  <Icon name="whatsapp" className="h-4.5 w-4.5" /> Chat on WhatsApp
                </a>
                <a
                  href={company.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/25 py-2.5 text-sm font-semibold text-white hover:border-gold hover:text-gold"
                >
                  <Icon name="phone" className="h-4 w-4" /> {company.phone}
                </a>
              </div>
            </div>
          </aside>

          {/* policy body */}
          <div className="card overflow-hidden lg:col-span-8">
            <div className="divide-y divide-line px-5 sm:px-8">
              {sections.map((s, i) => (
                <section key={s.h} id={`s${i + 1}`} className="grid scroll-mt-36 grid-cols-[auto_minmax(0,1fr)] gap-4 py-7 sm:gap-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-gold">
                    <Icon name={s.icon ?? "file"} className="h-5 w-5" strokeWidth={2.1} />
                  </span>
                  <div className="pt-1">
                    <h2 className="text-lg font-bold text-fg">
                      <span className="mr-1.5 text-gold-600 dark:text-gold">{String(i + 1).padStart(2, "0")}.</span>
                      {s.h}
                    </h2>
                    {s.p.map((para) => (
                      <p key={para} className="mt-2 leading-relaxed text-muted">
                        {para}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="flex flex-col gap-4 border-t border-line bg-subtle px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="text-sm leading-relaxed text-muted">
                <p className="font-bold text-fg">{company.legal}</p>
                <p className="mt-1">{company.address.join(", ")}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <a
                  href={`mailto:${company.support}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-fg hover:border-brand hover:text-brand dark:hover:text-gold"
                >
                  <Icon name="mail" className="h-4 w-4" /> Email us
                </a>
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
                >
                  <Icon name="phone" className="h-4 w-4" /> Call us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
