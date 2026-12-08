import Image from "next/image";
import Link from "next/link";
import { serviceMetadata } from "@/components/ServicePage";
import {
  company,
  inr,
  planLabel,
  planProtection,
  planSlug,
  pricedPlans,
  services,
} from "@/lib/content";
import AccidentHeroVisual from "@/components/AccidentHeroVisual";
import ScrollTimeline from "@/components/ScrollTimeline";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import {
  Breadcrumb,
  CTABanner,
  RatingBadge,
  Eyebrow,
  RefundNotice,
  SectionHeading,
  ServiceCards,
} from "@/components/sections";

export const metadata = serviceMetadata("personal-accident-covered");

const s = services.find((x) => x.slug === "personal-accident-covered")!;
const cover = planProtection.find((p) =>
  p.title.startsWith("Personal Accident"),
)!;

const covered = [
  {
    icon: "shield" as const,
    title: "Accidental death",
    body: "The full sum covered is paid to your family if an accident takes your life.",
  },
  {
    icon: "user" as const,
    title: "Total disability",
    body: "Financial support if an accident leaves you totally disabled.",
  },
  {
    icon: "bed" as const,
    title: "Cashless trauma care",
    body: "Treatment at partner hospitals without paying upfront.",
  },
  {
    icon: "heart" as const,
    title: "Support through recovery",
    body: "Our team stays with you after discharge, not just at the hospital.",
  },
];

const stepIcons = ["pin", "headset", "heart"] as const;

export default function PersonalAccidentPage() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-surface">
        {/* soft mint wash on the right, fine grid on the left */}
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 w-full bg-[radial-gradient(60%_70%_at_78%_45%,rgba(23,102,61,0.12),transparent_70%)] lg:w-3/5"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(rgba(23,102,61,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(23,102,61,0.05)_1px,transparent_1px)] [mask-image:linear-gradient(90deg,#000,transparent_55%)] [background-size:44px_44px]"
        />

        <div className="container-x relative grid items-center gap-12 pt-10 pb-28 md:pt-14 md:pb-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
          <div>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: s.nav },
              ]}
            />

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <RatingBadge />
              <Eyebrow icon="shield">{s.badge}</Eyebrow>
            </div>

            <h1 className="mt-5 text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-fg md:text-6xl xl:text-[4.1rem]">
              Life happens.
              <br />
              <span className="relative inline-block text-brand dark:text-gold">
                You&apos;re covered.
                <svg
                  aria-hidden
                  viewBox="0 0 300 14"
                  className="absolute -bottom-2 left-0 w-full text-gold"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9C60 3 150 2 298 8"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              {s.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={company.whatsapp}
                variant="whatsapp"
                icon="whatsapp"
              >
                Chat With Us On WhatsApp
              </Button>
              <Button href="/plans" variant="outline">
                See plans with this cover
              </Button>
            </div>

            <ul className="mt-9 grid max-w-xl grid-cols-3 gap-3">
              {s.features.map((f) => (
                <li
                  key={f.title}
                  className="rounded-2xl border border-line bg-bg/70 p-3.5 backdrop-blur"
                >
                  <Icon
                    name={f.icon}
                    className="h-5 w-5 text-brand dark:text-gold"
                  />
                  <p className="mt-2 text-sm leading-snug font-bold text-fg">
                    {f.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <AccidentHeroVisual
            photo={s.slides[0].src}
            sum={500000}
            rows={[
              "Accidental death",
              "Total disability",
              "Cashless trauma care",
            ]}
            phone={company.phone}
            phoneHref={company.phoneHref}
          />
        </div>
      </section>

      {/* ───────────── Stats strip (overlaps hero bottom) ───────────── */}
      <section className="relative z-10 -mt-14 md:-mt-16">
        <div className="container-x">
          <Reveal className="card grid gap-px overflow-hidden rounded-[1.5rem] bg-line p-0 shadow-[var(--shadow-lift)] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "wallet" as const,
                v: cover.stats[0].value,
                k: cover.stats[0].label,
              },
              {
                icon: "shield" as const,
                v: cover.stats[1].value,
                k: cover.stats[1].label,
              },
              {
                icon: "user" as const,
                v: cover.stats[2].value,
                k: cover.stats[2].label,
              },
              {
                icon: "clock" as const,
                v: "Day 1",
                k: "no waiting period for accidents",
              },
            ].map((st) => (
              <div
                key={st.k}
                className="flex items-center gap-4 bg-surface p-5 md:p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand dark:text-gold">
                  <Icon name={st.icon} className="h-5.5 w-5.5" />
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

      {/* ───────────── What's covered: bento ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="What's covered"
            icon="shield"
            title="One cover, four kinds of support"
          />
          <div className="grid gap-5 lg:grid-cols-12">
            <Reveal className="relative min-h-[22rem] overflow-hidden rounded-[1.5rem] lg:col-span-5">
              <Image
                src={s.slides[0].src}
                alt={s.slides[0].title}
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-900/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                <p className="text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">
                  {cover.title}
                </p>
                <p className="mt-2 text-2xl leading-snug font-extrabold">
                  {cover.body}
                </p>
              </div>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {covered.map((c, i) => (
                <Reveal
                  key={c.title}
                  delay={i * 80}
                  className="group card relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                >
                  <span
                    aria-hidden
                    className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-brand/[0.06] transition-transform duration-500 group-hover:scale-150"
                  />
                  <div className="relative">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white transition-colors group-hover:bg-gold group-hover:text-brand-900">
                      <Icon name={c.icon} className="h-5.5 w-5.5" />
                    </span>
                    <div className="mt-5">
                      <h3 className="text-lg font-extrabold text-fg">
                        {c.title}
                      </h3>
                      <p className="mt-1 leading-relaxed text-muted">
                        {c.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── When an accident happens ───────────── */}
      <section className="bg-surface py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow icon="clock">When an accident happens</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-fg md:text-4xl">
              We take it from here.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              In an emergency the last thing you need is paperwork. Call us and
              our team coordinates your care, so you and your family can focus
              on getting better.
            </p>
            <div className="relative mt-8 aspect-[4/3] max-w-md overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-lift)]">
              <Image
                src={s.slides[1].src}
                alt={s.slides[1].title}
                fill
                sizes="(min-width:1024px) 30vw, 100vw"
                className="object-cover"
              />
              <a
                href={company.phoneHref}
                className="absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-surface/95 p-3 shadow-lg backdrop-blur hover:bg-surface"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                  <Icon name="phone" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted">
                    Emergency helpline
                  </span>
                  <span className="block font-extrabold text-fg">
                    {company.phone}
                  </span>
                </span>
              </a>
            </div>
          </div>

          <ScrollTimeline
            items={s.steps.map((st, i) => ({
              ...st,
              icon: stepIcons[i] ?? "check",
            }))}
          />
        </div>
      </section>

      {/* ───────────── Included in every plan ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(140deg,#17663d_0%,#0d4426_55%,#0a2b19_100%)] p-6 text-white md:p-10">
            <span
              aria-hidden
              className="absolute -top-24 -right-24 h-72 w-72 rounded-full border border-gold/20"
            />
            <span
              aria-hidden
              className="absolute -top-10 -right-10 h-44 w-44 rounded-full border border-gold/15"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase">
                  Already included
                </p>
                <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                  {cover.title} comes with every membership
                </h2>
                <p className="mt-3 text-white/70">
                  No add-on, no extra premium. Pick the plan that fits your
                  family — accident cover is part of it.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {pricedPlans.map((p) => (
                  <Link
                    key={planSlug(p)}
                    href={`/plans/${planSlug(p)}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-colors hover:border-gold/50 hover:bg-white/[0.1]"
                  >
                    <span>
                      <span className="block font-bold">{planLabel(p)}</span>
                      <span className="block text-xs text-white/60">
                        {p.who}
                      </span>
                    </span>
                    <span className="text-right">
                      <span className="block font-extrabold text-gold">
                        {inr(p.price)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[0.7rem] text-white/60 group-hover:text-gold">
                        View <Icon name="arrow-up-right" className="h-3 w-3" />
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Why ───────────── */}
      <section className="pb-16 md:pb-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow icon="spark">Why Restore Health</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-fg md:text-4xl">
              Peace of mind, for you and your family
            </h2>
            <ul className="mt-7 space-y-3">
              {s.why.map((w, i) => (
                <Reveal
                  as="li"
                  key={w}
                  delay={i * 70}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                    {i + 1}
                  </span>
                  <span className="font-semibold text-fg">{w}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[var(--shadow-lift)]">
            <Image
              src={s.slides[2].src}
              alt={s.slides[2].title}
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-surface/95 p-3 pr-5 shadow-lg backdrop-blur">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold-600 dark:text-gold">
                <Icon
                  name="star"
                  className="h-5 w-5 fill-current"
                  strokeWidth={1}
                />
              </span>
              <div>
                <p className="text-lg leading-none font-extrabold text-fg">
                  4.9 / 5
                </p>
                <p className="text-xs text-muted">Rated service</p>
              </div>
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
          <SectionHeading
            eyebrow="Explore more"
            icon="heart"
            title="Other services"
          />
          <ServiceCards exclude={s.slug} />
        </div>
      </section>
    </>
  );
}
