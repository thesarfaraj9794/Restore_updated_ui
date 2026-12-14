import Link from "next/link";
import { serviceMetadata } from "@/components/ServicePage";
import { company, inr, planLabel, planSlug, planValues, pricedPlans, services } from "@/lib/content";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import { Breadcrumb, CTABanner, Eyebrow, RefundNotice, SectionHeading, ServiceCards } from "@/components/sections";
import { BloodFeatureScene, BloodHeroVisual, BloodIcon, DropMeter, TubeDrip } from "@/components/BloodArt";

export const metadata = serviceMetadata("blood-test");

const s = services.find((x) => x.slug === "blood-test")!;
const stepArt = ["calendar", "home", "report"] as const;
/** Animated art per feature: home collection, digital report, lab analysis. */
const featureArt = ["home", "report", "award"] as const;
const featureScenes = ["home", "report", "lab"] as const;
const heroPoints = [
  { art: "home", title: "At your door", note: "Sealed kits" },
  { art: "report", title: "~24 hr reports", note: "On your phone" },
  { art: "award", title: "NABL labs", note: "Certified partners" },
] as const;
const featureNotes = ["Sealed, single-use kits", "Delivered to your phone", "NABL certified partner labs"];

export default function BloodTestPage() {
  return (
    <>
      {/* ───────────── Hero: light and calm, one 3D drop ───────────── */}
      <section className="relative overflow-hidden bg-surface">
        <div aria-hidden className="absolute top-1/2 right-[8%] h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(23,102,61,0.10),transparent_68%)]" />
        <div className="container-x relative grid items-center gap-6 pt-10 pb-28 md:pt-12 md:pb-32 lg:grid-cols-2">
          <div>
            <div data-hero-enter>
              <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.nav }]} />
            </div>
            <p data-hero-enter className="mt-7 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-line bg-bg py-1 pr-3.5 pl-1 text-[0.8rem]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-2.5 py-1 font-bold text-white">
                <Icon name="home" className="h-3.5 w-3.5" strokeWidth={2.4} /> Home collection
              </span>
              <span className="font-medium text-muted">NABL certified partner labs</span>
            </p>

            <h1 data-hero-enter className="mt-5 text-[2.6rem] leading-[1.08] font-extrabold tracking-tight text-fg md:text-[3.6rem]">
              One drop
              <svg aria-hidden viewBox="0 0 24 32" className="mb-1 ml-1 inline-block h-[0.55em] w-[0.42em] animate-bounce align-baseline text-[#c8102e]" style={{ animationDuration: "2.2s" }}>
                <path d="M12 0C12 0 0 13.5 0 20.5 0 27 5.4 32 12 32s12-5 12-11.5C24 13.5 12 0 12 0Z" fill="currentColor" />
              </svg>
              <br />
              <span className="relative inline-block pb-3 text-brand dark:text-gold">
                Complete clarity.
                <svg aria-hidden viewBox="0 0 300 14" className="absolute bottom-0 left-0 h-3 w-full text-gold" fill="none" preserveAspectRatio="none">
                  <path d="M2 9C60 3 150 2 298 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p data-hero-enter className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              {s.subtitle}
            </p>

            <div data-hero-enter className="mt-7 flex flex-wrap gap-3">
              <Button href={company.whatsapp} variant="whatsapp" icon="whatsapp">
                Book on WhatsApp
              </Button>
              <Button href={company.phoneHref} variant="outline" icon="phone">
                {company.phone}
              </Button>
            </div>

            <ul data-hero-enter className="mt-8 grid max-w-xl grid-cols-3 gap-2 border-t border-line pt-6">
              {heroPoints.map((h, i) => (
                <li key={h.title} className={`flex items-start gap-2.5 ${i > 0 ? "sm:border-l sm:border-line sm:pl-4" : ""}`}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-gold">
                    <BloodIcon name={h.art} className="h-5.5 w-5.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm leading-tight font-bold text-fg">{h.title}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{h.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <BloodHeroVisual />
        </div>
      </section>

      {/* ───────────── Stats strip ───────────── */}
      <section className="relative z-10 -mt-14 md:-mt-16">
        <div className="container-x">
          <Reveal className="card grid gap-px overflow-hidden rounded-[1.5rem] bg-line p-0 shadow-[var(--shadow-lift)] sm:grid-cols-2 lg:grid-cols-4">
            {[
              { art: "home" as const, v: "At home", k: "sample collection by a phlebotomist" },
              { art: "clock" as const, v: "24 hrs", k: "digital report, usually" },
              { art: "award" as const, v: "NABL", k: "certified partner labs" },
              { art: "percent" as const, v: "Upto 40%", k: "off tests & scans for members" },
            ].map((st) => (
              <div key={st.k} className="flex items-center gap-4 bg-surface p-5 md:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(140deg,#17663d,#0d4426)] text-gold">
                  <BloodIcon name={st.art} className="h-6.5 w-6.5" />
                </span>
                <div>
                  <p className="text-xl font-extrabold text-fg">{st.v}</p>
                  <p className="text-sm text-muted">{st.k}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ───────────── Features: photo cards ───────────── */}
      <section className="pt-20 pb-16 md:pt-24 md:pb-20">
        <div className="container-x">
          <SectionHeading eyebrow="Why test with us" icon="spark" title="Lab-grade accuracy, without leaving home" />
          <div className="grid gap-6 md:grid-cols-3">
            {s.features.map((f, i) => {
              return (
                <Reveal
                  key={f.title}
                  delay={i * 90}
                  className="group flex flex-col rounded-[1.75rem] border border-line bg-surface p-2.5 shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem]">
                    <BloodFeatureScene kind={featureScenes[i] ?? "lab"} />
                    <span className="absolute top-3 left-3 rounded-full bg-brand-900/90 px-2.5 py-1 text-[0.65rem] font-extrabold tracking-wider text-white backdrop-blur">
                      STEP 0{i + 1}
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col px-4 pt-10 pb-5 md:px-5">
                    {/* icon sits on the photo edge */}
                    <span className="absolute -top-7 left-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(140deg,#17663d,#0d4426)] text-gold shadow-[0_12px_24px_-10px_rgba(23,102,61,0.8)] ring-4 ring-surface transition-transform duration-500 group-hover:-rotate-6 md:left-5">
                      <BloodIcon name={featureArt[i] ?? "lab"} className="h-7 w-7" />
                    </span>
                    <h3 className="text-xl font-extrabold text-fg">{f.title}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-muted">{f.body}</p>
                    <p className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm font-semibold text-brand dark:text-gold">
                      <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
                      {featureNotes[i]}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── Steps ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" icon="clock" title="Three steps. Zero hassle." />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
            <span aria-hidden className="absolute top-8 right-[16.6%] left-[16.6%] hidden border-t-2 border-dashed border-gold/50 md:block" />
            {s.steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 120} className="relative text-center">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(140deg,#17663d,#0d4426)] text-gold shadow-[var(--shadow-lift)]">
                  <BloodIcon name={stepArt[i] ?? "report"} className="h-7 w-7" />
                  <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-[0.7rem] font-extrabold text-brand-900 ring-2 ring-bg">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-fg">{st.title}</h3>
                <p className="mx-auto mt-1.5 max-w-xs text-muted">{st.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── CBC credits per plan ───────────── */}
      <section className="py-14 md:py-16">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(140deg,#17663d_0%,#0d4426_55%,#0a2b19_100%)] p-6 text-white md:p-8">
            <span aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full border border-gold/20" />
            <span aria-hidden className="absolute -top-10 -right-10 h-44 w-44 rounded-full border border-gold/15" />

            <div className="relative flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-xl">
                <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Included in membership</p>
                <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">CBC tests come with every plan</h2>
                <p className="mt-2 text-sm text-white/70 md:text-base">Each CBC credit includes a report review by our team — larger plans include more.</p>
              </div>
              <Link
                href="/plans"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-brand-900 transition-colors hover:bg-[#e8bb45]"
              >
                Compare all plans <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {pricedPlans.map((p) => {
                const cbc = Number(planValues[planSlug(p)]?.["CBC Test"] ?? 0);
                return (
                  <Link
                    key={planSlug(p)}
                    href={`/plans/${planSlug(p)}`}
                    className={`group flex flex-col rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.1] ${
                      p.featured ? "border-gold/60 bg-white/[0.09]" : "border-white/10 bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold">{planLabel(p)}</p>
                        <p className="text-xs text-white/55">{p.who}</p>
                      </div>
                      {p.featured && <span className="rounded-full bg-gold px-2 py-0.5 text-[0.55rem] font-extrabold text-brand-900 uppercase">Best</span>}
                    </div>
                    <div className="mt-4 flex items-end gap-2">
                      <span className="text-4xl leading-none font-extrabold text-gold">{cbc}</span>
                      <span className="pb-0.5 text-xs leading-tight text-white/70">
                        CBC
                        <br />
                        credit{cbc === 1 ? "" : "s"}
                      </span>
                    </div>
                    <DropMeter count={cbc} />
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-sm">
                      <span className="font-extrabold">{inr(p.price)}</span>
                      <span className="inline-flex items-center gap-1 text-xs text-white/60 group-hover:text-gold">
                        View <Icon name="arrow-up-right" className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Why + book ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="card rounded-[1.75rem] p-7 md:p-10">
            <Eyebrow icon="spark">Why Restore Health</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-fg">Testing that fits your day</h2>
            <ul className="mt-7 space-y-4">
              {s.why.map((w) => (
                <li key={w} className="flex items-center gap-3 font-semibold text-fg">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-gold">
                    <Icon name="check" className="h-4 w-4" strokeWidth={2.8} />
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(140deg,#17663d_0%,#0d4426_55%,#0a2b19_100%)] p-7 text-white md:p-10">
            <span aria-hidden className="absolute -top-20 -right-20 h-64 w-64 rounded-full border border-gold/25" />
            <span aria-hidden className="absolute -top-6 -right-6 h-36 w-36 rounded-full border border-gold/15" />
            <TubeDrip className="absolute right-6 bottom-4 h-36 w-20 opacity-90" />
            <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Book a home visit</p>
            <h2 className="relative mt-3 max-w-sm text-3xl font-extrabold">A phlebotomist at your door, at a time you choose.</h2>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-bold text-brand-900 transition-colors hover:bg-[#e8bb45]"
              >
                <Icon name="whatsapp" className="h-4.5 w-4.5" /> Book on WhatsApp
              </a>
              <a href={company.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 font-bold hover:border-gold hover:text-gold">
                <Icon name="phone" className="h-4.5 w-4.5" /> {company.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── CTA + refund ───────────── */}
      <section className="pb-16 md:pb-20">
        <div className="container-x space-y-6">
          <CTABanner
            eyebrow={s.badge}
            title={s.ctaTitle}
            body="Join thousands of satisfied members across the country who trust Restore Health Services every day."
            primary={{ label: "Explore All Services", href: "/services" }}
            whatsapp
          />
          <RefundNotice />
        </div>
      </section>

      {/* ───────────── Other services ───────────── */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Explore more" icon="heart" title="Other services" />
          <ServiceCards exclude={s.slug} />
        </div>
      </section>
    </>
  );
}
