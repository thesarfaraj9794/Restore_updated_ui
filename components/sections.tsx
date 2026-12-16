import Link from "next/link";
import Image from "next/image";
import {
  allServiceLinks,
  company,
  faqs as allFaqs,
  highlights,
  inr,
  partners,
  planPerks,
  planSlug,
  planValues,
  plans,
  stats,
  type IconName,
  type Plan,
  planLabel,
} from "@/lib/content";
import Icon from "./ui/Icon";
import CompareTable from "./CompareTable";
import WhyChooseSlides from "./WhyChooseSlides";
import BeforeAfterArt from "./BeforeAfterArt";
import FaqCallArt from "./FaqCallArt";
import StepsFlow from "./StepsFlow";

export { CompareTable };
import Button from "./ui/Button";
import { Counter, Reveal } from "./ui/motion";
import {
  AccidentCoverArt,
  CertificateArt,
  HospicashArt,
  LabTestArt,
  PharmacyArt,
  SupportTeamArt,
  VirtualConsultArt,
} from "./CareIllustrations";

/* ------------------------------------------------------------------ */
/*  Primitives                                                          */
/* ------------------------------------------------------------------ */

/**
 * Section label: a short gold rule and spaced caps — deliberately plain (no pill, no icon).
 * `icon` is still accepted so existing call sites keep compiling, but it is not drawn.
 */
export function Eyebrow({
  children,
}: {
  children: React.ReactNode;
  icon?: IconName;
}) {
  return (
    <span className="inline-flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.2em] text-gold-600 uppercase dark:text-gold">
      <span aria-hidden className="h-px w-8 bg-current opacity-70" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  action,
  center = false,
  icon,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: string;
  action?: React.ReactNode;
  center?: boolean;
  icon?: IconName;
}) {
  return (
    <div
      className={`mb-10 flex flex-col gap-5 md:mb-12 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <Reveal className={center ? "max-w-3xl" : "max-w-2xl"}>
        {eyebrow && <Eyebrow icon={icon}>{eyebrow}</Eyebrow>}
        <h2 className="mt-4 text-3xl font-extrabold text-fg md:text-[2.6rem] md:leading-[1.1]">
          {title}
        </h2>
        {lede && (
          <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">
            {lede}
          </p>
        )}
      </Reveal>
      {action && <Reveal className="shrink-0">{action}</Reveal>}
    </div>
  );
}

export function IconBadge({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand/25 dark:text-gold ${className}`}
    >
      <Icon name={name} className="h-5 w-5" />
    </span>
  );
}

export function RatingBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-fg shadow-sm">
      <span className="flex text-gold">
        {[0, 1, 2, 3, 4].map((i) => (
          <Icon
            key={i}
            name="star"
            className="h-3.5 w-3.5 fill-current"
            strokeWidth={1}
          />
        ))}
      </span>
      4.9 / 5 Rated Service
    </span>
  );
}

export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevron-right" className="h-3.5 w-3.5" />}
            {it.href ? (
              <Link
                href={it.href}
                className="hover:text-brand dark:hover:text-gold"
              >
                {it.label}
              </Link>
            ) : (
              <span className="font-semibold text-fg" aria-current="page">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  Highlights + stats                                                  */
/* ------------------------------------------------------------------ */

export function Highlights() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {highlights.map((h, i) => (
        <Reveal
          key={h.title}
          delay={i * 60}
          className="depth-card card flex flex-col gap-3 p-4 md:p-5"
        >
          {/* chip drops under the icon on phones, where two-up cards are too narrow for both side by side */}
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between">
            <IconBadge name={h.icon} />
            <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[0.62rem] font-bold tracking-wide whitespace-nowrap text-gold-600 uppercase dark:text-gold">
              {h.chip}
            </span>
          </div>
          <div>
            <h3 className="font-bold text-fg">{h.title}</h3>
            <p className="mt-1 text-sm text-muted">{h.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function StatsBar() {
  return (
    <div className="card grid grid-cols-2 divide-line p-2 md:grid-cols-4 md:divide-x">
      {stats.map((s) => (
        <div key={s.label} className="flex items-center gap-3 p-4">
          <IconBadge name={s.icon} />
          <div>
            <p className="text-2xl font-extrabold text-fg">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="text-xs font-medium text-muted">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Services                                                            */
/* ------------------------------------------------------------------ */

export { default as ServiceTiles } from "./ServiceTiles";

/** Illustration + soft tint for each service card (logo palette). */
const serviceArt: Record<string, { art: React.ReactNode; tint: string }> = {
  "blood-test": { art: <LabTestArt />, tint: "from-[#e9f4ec] to-[#f6fbf7]" },
  hospicase: { art: <HospicashArt />, tint: "from-[#fbf1d9] to-[#fffaf0]" },
  "online-medicine": {
    art: <PharmacyArt />,
    tint: "from-[#eef6e2] to-[#f8fbf3]",
  },
  "online-doctor-consultation": {
    art: <VirtualConsultArt />,
    tint: "from-[#e9f4ec] to-[#f6fbf7]",
  },
  "personal-accident-covered": {
    art: <AccidentCoverArt />,
    tint: "from-[#fbf1d9] to-[#fffaf0]",
  },
  certificate: { art: <CertificateArt />, tint: "from-[#eef6e2] to-[#f8fbf3]" },
  "contact-us": {
    art: <SupportTeamArt />,
    tint: "from-[#e9f4ec] to-[#f6fbf7]",
  },
};

/**
 * Service cards with flat illustrations on soft tints. With all seven services a dark
 * "talk to us" card fills the eighth slot so the 4-column grid has no gap; with six
 * (one excluded) the grid switches to three columns.
 */
export function ServiceCards({ exclude }: { exclude?: string }) {
  const list = allServiceLinks.filter((s) => s.slug !== exclude);
  const withCta = list.length % 4 === 3; // one short of a full 4-column row
  const cols =
    withCta || list.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
      {list.map((s, i) => {
        const look = serviceArt[s.slug];
        return (
          <Reveal key={s.href} delay={(i % 4) * 70}>
            <Link
              href={s.href}
              className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-surface p-2 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/25 hover:shadow-[var(--shadow-lift)]"
            >
              <div
                className={`relative aspect-[16/11] overflow-hidden rounded-[1.1rem] bg-gradient-to-br ${look?.tint ?? "from-subtle to-surface"} dark:from-white/90 dark:to-white/80`}
              >
                {look ? (
                  <svg
                    viewBox="0 0 160 110"
                    className="absolute inset-0 h-full w-full p-2 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    aria-hidden
                  >
                    {look.art}
                  </svg>
                ) : (
                  <Image
                    src={s.cover}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                )}
                <span className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-surface text-brand shadow-sm ring-1 ring-line dark:text-gold">
                  <Icon name={s.icon} className="h-4.5 w-4.5" />
                </span>
                <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white opacity-0 shadow-md transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100">
                  <Icon name="arrow-up-right" className="h-4 w-4" />
                </span>
              </div>
              <div className="flex flex-1 flex-col px-3 pt-4 pb-3">
                <h3 className="text-[1.05rem] leading-snug font-extrabold text-fg group-hover:text-brand dark:group-hover:text-gold">
                  {s.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                  {s.short}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand dark:text-gold">
                  Explore{" "}
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}

      {withCta && (
        <Reveal delay={210}>
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem] bg-[linear-gradient(150deg,#17663d_0%,#0d4426_60%,#0a2b19_100%)] p-6 text-white shadow-[var(--shadow-lift)]">
            <span
              aria-hidden
              className="absolute -top-16 -right-16 h-48 w-48 rounded-full border border-gold/25"
            />
            <span
              aria-hidden
              className="absolute -top-4 -right-4 h-28 w-28 rounded-full border border-gold/20"
            />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-brand-900">
                <Icon name="headset" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-2xl leading-tight font-extrabold">
                Not sure where to start?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Tell us what you need — our team will point you to the right
                service or plan.
              </p>
            </div>
            <div className="relative mt-6 flex flex-wrap gap-2">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-brand-900 transition-colors hover:bg-[#e8bb45]"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2.5 text-sm font-bold hover:border-gold hover:text-gold"
              >
                <Icon name="phone" className="h-4 w-4" /> Call
              </a>
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Plans                                                               */
/* ------------------------------------------------------------------ */

const planIcons: Record<string, IconName> = {
  individual: "user",
  "floater-2a": "users",
  "floater-2b": "heart",
  "floater-2c": "home",
  "exec-floater": "award",
};

/** The four headline benefits shown on a plan card, from that plan's own values. */
function planHighlights(p: Plan): { value: string; label: string }[] {
  if (p.price === null)
    return planPerks.map((perk) => ({ value: "", label: perk }));
  const v = planValues[planSlug(p)] ?? {};
  const credits = (n: unknown) =>
    `${Number(n ?? 0)} Credit${Number(n) === 1 ? "" : "s"}`;
  return [
    {
      value: credits(v["Tele GM Consultation (GP + SP)"]),
      label: "Tele GM Consultation",
    },
    { value: credits(v["CBC Test"]), label: "CBC Test + Report Review" },
    {
      value: credits(v["Health Risk Assessment (Digital)"]),
      label: "Health Risk Assessment",
    },
    { value: "₹5 Lacs", label: "Personal Accident Cover" },
  ];
}

/** Six plan cards in one row on wide screens; the dark band behind is added by PlanShowcase. */
export function PlanCards() {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:-mx-4 xl:grid-cols-6 xl:gap-3 2xl:-mx-16">
        {plans.map((p, i) => {
          const slug = p.price === null ? "custom" : planSlug(p);
          const icon = planIcons[slug] ?? "spark";
          return (
            <Reveal
              key={p.name + (p.price ?? "custom")}
              delay={i * 70}
              className={`relative flex flex-col rounded-[1.4rem] bg-surface p-5 shadow-[0_18px_40px_-22px_rgba(10,43,25,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] ${
                p.featured ? "ring-2 ring-gold" : "ring-1 ring-line"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-[0.6rem] font-extrabold tracking-wider whitespace-nowrap text-brand-900 uppercase shadow-md">
                  Most complete
                </span>
              )}
              <p className="text-[0.62rem] font-bold tracking-[0.16em] text-leaf uppercase">
                {p.type} plan
              </p>

              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(145deg,#2f8f5b,#17663d)] text-gold shadow-[0_8px_18px_-8px_rgba(23,102,61,0.8)]">
                  <Icon name={icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.05rem] leading-tight font-extrabold text-fg">
                    {planLabel(p)}
                  </h3>
                  <p className="text-xs text-muted">{p.who}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#eef6f0] px-3.5 py-3 dark:bg-brand/15">
                <span className="block text-[1.35rem] leading-none font-extrabold whitespace-nowrap text-fg tabular-nums">
                  {p.price === null ? "Custom" : inr(p.price)}
                </span>
                <span className="mt-1 block text-[0.62rem] font-semibold text-gold-600 dark:text-gold">
                  {p.price === null
                    ? "Pricing on request"
                    : "+ GST (5%) · per year"}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-[0.78rem] leading-snug">
                {planHighlights(p).map((h) => (
                  <li key={h.label} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Icon
                        name="check"
                        className="h-2.5 w-2.5"
                        strokeWidth={3.4}
                      />
                    </span>
                    <span className="text-muted">
                      {h.value && (
                        <span className="font-bold text-fg">{h.value} </span>
                      )}
                      {h.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                {p.price === null ? (
                  <a
                    href={`${company.whatsapp}?text=${encodeURIComponent("Hi, I'd like a custom plan for my family. Please share the options.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#0d4426,#5fa033)] py-3 text-sm font-bold text-white transition-[filter] hover:brightness-110"
                  >
                    Talk to us <Icon name="arrow" className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href={`/plans/${planSlug(p)}`}
                    className={`flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition-[filter] hover:brightness-110 ${
                      p.featured
                        ? "bg-[linear-gradient(90deg,#b98a17,#e8c35a)] text-brand-900"
                        : "bg-[linear-gradient(90deg,#0d4426,#5fa033)] text-white"
                    }`}
                  >
                    View details <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-6 text-center text-xs text-muted md:text-sm">
        All plans are annual memberships. Once issued, a plan cannot be
        cancelled or refunded after the free-look period.{" "}
        <Link
          href="/cancellation-and-refund-policy"
          className="underline underline-offset-2 hover:text-fg"
        >
          Refund policy
        </Link>
      </p>
    </>
  );
}

/** Home plans section: dark green band with the heading, cards rising over its bottom edge. */
export function PlanShowcase({
  className = "py-12 md:py-16",
}: {
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="relative">
        <div className="absolute inset-x-3 top-0 h-[19rem] overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#0d4426_0%,#0a2b19_60%,#123d24_100%)] md:inset-x-5 md:h-[21rem]">
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:48px_48px]"
          />
          <span
            aria-hidden
            className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-leaf/25 blur-3xl"
          />
          <span
            aria-hidden
            className="absolute -top-20 right-10 h-60 w-60 rounded-full bg-gold/10 blur-3xl"
          />
        </div>
        <div className="container-x relative pt-12 md:pt-14">
          <div className="text-center text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Annual
              membership plans
            </span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold md:text-[2.6rem]">
              Choose the best plan for you &amp;{" "}
              <span className="relative inline-block text-gold">
                your family
                <svg
                  aria-hidden
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full"
                  fill="none"
                >
                  <path
                    d="M3 10C50 3 120 2 197 7"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>
          <div className="mt-10 md:mt-12">
            <PlanCards />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Before & after                                                      */
/* ------------------------------------------------------------------ */

export function BeforeAfter() {
  return <BeforeAfterArt />;
}

/* ------------------------------------------------------------------ */
/*  Why choose + comparison table                                       */
/* ------------------------------------------------------------------ */

export function WhyChoose() {
  return (
    <>
      <div className="mb-6 flex flex-col gap-3 md:mb-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <Reveal>
          <Eyebrow>Clear advantage</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold text-fg md:text-[2.15rem] md:leading-[1.1]">
            Why people choose <span className="text-brand">Restore Health</span>
          </h2>
        </Reveal>
        <Reveal delay={80} className="max-w-md">
          <p className="text-[0.95rem] leading-relaxed text-muted">
            A smarter, simpler approach to healthcare — more value, better
            support and a seamless digital experience.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {/* tall green slider */}
        <Reveal className="relative lg:col-span-3">
          <WhyChooseSlides />
        </Reveal>

        {/* offer card + photo */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <Reveal
            delay={80}
            className="relative min-h-[18rem] flex-1 overflow-hidden rounded-[1.25rem] bg-[#e6f3ea] ring-1 ring-brand/10 dark:bg-brand-900/40"
          >
            {/* green sweep on the right */}
            <div
              aria-hidden
              className="absolute top-[22%] -right-[38%] h-[140%] w-[95%] rounded-[50%] bg-brand-700"
              style={{
                backgroundImage:
                  "linear-gradient(170deg,#1d7a49 0%,#17663d 45%,#0d4426 100%)",
              }}
            />
            <div
              aria-hidden
              className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-white/60 blur-2xl"
            />

            {/* person cut-out */}
            <Image
              src="/media/photos/offer-person.webp"
              alt="A smiling young woman"
              width={640}
              height={811}
              sizes="(min-width:1024px) 12vw, 40vw"
              className="absolute right-[-8%] bottom-0 h-[80%] w-auto max-w-none object-contain drop-shadow-[0_12px_20px_rgba(10,43,25,0.35)]"
            />

            {/* glass copy panel */}
            <div className="relative z-10 m-2.5 w-[58%] rounded-xl bg-gradient-to-b from-white/60 to-white/30 p-2.5 shadow-[0_10px_30px_-18px_rgba(10,43,25,0.35)] ring-1 ring-white/70 backdrop-blur-[2px] dark:from-surface/70 dark:to-surface/40 dark:ring-line">
              <p className="text-[0.95rem] leading-snug text-fg/80">
                <span className="text-[1.7rem] leading-none font-extrabold text-gold-600 dark:text-gold">
                  Why
                </span>{" "}
                pay for every visit separately?
              </p>
              <p className="relative my-2 rounded-md border-y border-brand/25 py-0.5 text-center text-lg leading-tight font-extrabold text-brand">
                One plan
                <br />
                covers it all
              </p>
              <ul className="grid grid-cols-2 gap-x-1.5 gap-y-1">
                {["Doctors", "Blood tests", "Medicines", "Hospicash"].map(
                  (t) => (
                    <li
                      key={t}
                      className="flex items-center gap-1 text-[0.62rem] font-semibold text-fg/75"
                    >
                      <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-gold text-brand-900">
                        <Icon
                          name="check"
                          className="h-2 w-2"
                          strokeWidth={4}
                        />
                      </span>
                      {t}
                    </li>
                  ),
                )}
              </ul>
              <Link
                href="/plans"
                className="mt-2.5 flex items-center justify-center gap-1 rounded-md bg-gold px-3 py-1.5 text-[0.68rem] font-extrabold tracking-wide text-white uppercase shadow-[0_8px_18px_-8px_rgba(217,167,46,0.9)] transition hover:bg-gold-600"
              >
                See plans <Icon name="arrow" className="h-3 w-3" />
              </Link>
            </div>
          </Reveal>

          <Reveal
            delay={160}
            className="group relative h-36 overflow-hidden rounded-[1.25rem]"
          >
            <Image
              src="/media/photos/clinic-reception.webp"
              alt="A bright, modern clinic reception"
              fill
              sizes="(min-width:1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ objectPosition: "50% 60%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[0.68rem] font-bold text-brand-900 backdrop-blur">
              <Icon name="pin" className="h-3 w-3 text-brand" /> 10,000+
              providers
            </span>
          </Reveal>
        </div>

        {/* comparison */}
        <Reveal delay={120} className="sm:col-span-2 lg:col-span-6">
          <CompareTable />
        </Reveal>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  How it works                                                        */
/* ------------------------------------------------------------------ */

export function Steps({
  items,
}: {
  items?: { title: string; body: string }[];
}) {
  return <StepsFlow items={items} />;
}

/* ------------------------------------------------------------------ */
/*  Partners                                                            */
/* ------------------------------------------------------------------ */

export function Partners() {
  const row = [...partners, ...partners];
  return (
    <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className="marquee-track flex w-max gap-4 py-2"
        style={{ ["--speed" as string]: "38s" }}
      >
        {[...row, ...row].map((p, i) => (
          <div
            key={i}
            aria-hidden={i >= partners.length}
            className="group card flex h-24 w-72 shrink-0 items-center gap-4 px-5"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-black/5">
              {p.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.logo}
                  alt=""
                  width={56}
                  height={56}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              ) : (
                <span
                  className="flex h-full w-full items-center justify-center text-xl font-extrabold text-white"
                  style={{ background: p.color }}
                >
                  {p.name.charAt(0)}
                </span>
              )}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-bold tracking-tight text-fg">
                {p.name}
              </span>
              <span className="block text-xs text-muted">{p.kind}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function FAQ({ items = allFaqs }: { items?: typeof allFaqs }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* intro */}
      <Reveal className="lg:col-span-5">
        <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">
          <Icon name="help" className="h-3.5 w-3.5" /> Support &amp; information
        </p>
        <h2 className="mt-4 text-3xl leading-[1.12] font-extrabold text-fg md:text-[2.4rem]">
          Frequently asked{" "}
          <span className="relative inline-block text-brand dark:text-gold">
            questions
            <svg
              aria-hidden
              viewBox="0 0 200 14"
              preserveAspectRatio="none"
              className="absolute -bottom-2.5 left-0 h-3 w-full"
            >
              <path
                d="M3 10 C 50 2, 140 2, 197 8"
                fill="none"
                stroke="#d9a72e"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>
        <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
          Answers to common questions about Restore Health Services and our
          memberships.
        </p>

        {/* compact help card with the illustration */}
        <div className="mt-6 flex items-center gap-4 overflow-hidden rounded-2xl border border-[#d4e8da] bg-gradient-to-br from-[#eef7f1] to-[#fbf5e6] p-3 pr-4 dark:border-white/10 dark:from-white/[0.06] dark:to-white/[0.03]">
          <FaqCallArt className="h-28 w-36 shrink-0 sm:h-32 sm:w-44" />
          <div className="min-w-0">
            <p className="font-extrabold text-fg">Still have a question?</p>
            <p className="mt-0.5 text-sm text-muted">
              Our care team replies quickly.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/services/contact-us"
                className="rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-600"
              >
                Contact us
              </Link>
              <a
                href={company.whatsapp}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25d366] px-3.5 py-1.5 text-xs font-bold text-white transition-transform hover:scale-105"
              >
                <Icon name="whatsapp" className="h-3.5 w-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {/* questions */}
      <Reveal delay={120} className="flex flex-col gap-2.5 lg:col-span-7">
        {items.map((f, i) => (
          <details
            key={f.q}
            name="faq"
            open={i === 0}
            className="group rounded-xl border border-line bg-surface transition-all duration-300 hover:border-brand/25 open:border-brand/30 open:bg-brand/[0.035] open:shadow-[0_16px_36px_-28px_rgba(10,43,25,0.55)] dark:open:bg-brand/15"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-[0.7rem] font-extrabold text-brand transition-colors duration-300 group-open:bg-brand group-open:text-gold dark:text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 text-[0.95rem] font-bold text-fg">
                {f.q}
              </span>
              <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-all duration-300 group-open:border-gold group-open:bg-gold group-open:text-brand-900 dark:text-gold">
                <Icon
                  name="x"
                  className="h-3.5 w-3.5 rotate-45 transition-transform duration-300 group-open:rotate-0"
                  strokeWidth={2.6}
                />
              </span>
            </summary>
            <p className="px-4 pb-4 pl-14 text-sm leading-relaxed text-muted">
              {f.a}
            </p>
          </details>
        ))}
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA banner + refund notice                                          */
/* ------------------------------------------------------------------ */

export function CTABanner({
  eyebrow = "Your health journey",
  title = "Let's build a better healthcare experience together.",
  body = "Discover a simpler way to connect with healthcare through RESTORE.",
  primary = { label: "Get In Touch", href: "/services/contact-us" },
  whatsapp = false,
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  whatsapp?: boolean;
}) {
  // highlight one key word of the title in gold with a soft underline swoosh
  const words = title.split(" ");
  const keyIndex = Math.max(
    0,
    words.findIndex((w) => /health|care|cover|plan|family/i.test(w)),
  );
  return (
    <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 text-white shadow-[0_24px_50px_-30px_rgba(10,43,25,0.6)]">
      {/* decor */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]"
      />
      <div
        aria-hidden
        className="absolute -right-16 -bottom-24 h-64 w-64 rounded-full bg-gold/20 blur-3xl"
      />

      <div className="relative grid items-center gap-6 px-6 py-7 md:grid-cols-[auto_minmax(0,1fr)] md:px-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-8 lg:py-8">
        {/* small illustration */}
        <div className="relative hidden w-40 shrink-0 md:block lg:w-44">
          <div className="care-float aspect-[16/11] overflow-hidden rounded-2xl bg-gradient-to-br from-[#f3f8ec] to-[#fdf6e3] ring-4 ring-white/10">
            <svg
              viewBox="0 0 160 110"
              className="h-full w-full p-1.5"
              aria-hidden
            >
              <SupportTeamArt />
            </svg>
          </div>
          <span className="absolute -top-2.5 -left-2.5 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.62rem] font-bold text-brand-900 shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
            </span>
            Online
          </span>
        </div>

        {/* text */}
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">
            <Icon name="heart" className="h-3.5 w-3.5" /> {eyebrow}
          </p>
          <h2 className="mt-2 text-2xl leading-tight font-extrabold md:text-[1.9rem]">
            {words.map((w, i) =>
              i === keyIndex ? (
                <span key={i} className="text-gold">
                  {w}
                  {i < words.length - 1 ? " " : ""}
                </span>
              ) : (
                <span key={i}>
                  {w}
                  {i < words.length - 1 ? " " : ""}
                </span>
              ),
            )}
          </h2>
          <p className="mt-2 text-sm text-white/75 md:text-[0.95rem]">{body}</p>
        </div>

        {/* actions */}
        <div className="flex flex-wrap items-center gap-3 md:col-span-2 lg:col-span-1 lg:flex-col lg:items-stretch">
          <Button href={primary.href} variant="gold">
            {primary.label}
          </Button>
          {whatsapp && (
            <Button href={company.whatsapp} variant="whatsapp" icon="whatsapp">
              WhatsApp us
            </Button>
          )}
          <a
            href={company.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-gold hover:text-white"
          >
            <Icon name="phone" className="h-4 w-4 text-gold" />
            {company.phone}
          </a>
        </div>
      </div>
    </Reveal>
  );
}

export function RefundNotice() {
  return (
    <div className="flex gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/25 text-gold-600 dark:text-gold">
        <Icon name="file" className="h-5 w-5" />
      </span>
      <div className="text-sm leading-relaxed">
        <p className="font-bold text-fg">Refund policy</p>
        <p className="mt-1 text-fg/75">
          Once a policy is issued, the premium is non-refundable and the policy
          cannot be cancelled after the free-look period, as the amount is
          transferred to our service partner.{" "}
          <Link
            href="/cancellation-and-refund-policy"
            className="font-semibold text-brand underline-offset-2 hover:underline dark:text-gold"
          >
            Read the full policy
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page hero (inner pages)                                             */
/* ------------------------------------------------------------------ */

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lede,
  image,
  aside,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow?: string;
  title: React.ReactNode;
  lede?: string;
  image?: string;
  /** right-hand column content, used instead of an image */
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div
        aria-hidden
        className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-20 -bottom-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        className={`container-x relative grid items-center gap-10 py-12 md:py-16 ${
          image
            ? "lg:grid-cols-2"
            : aside
              ? "lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-14"
              : ""
        }`}
      >
        <div className={image || aside ? "" : "max-w-3xl"}>
          <Breadcrumb items={crumbs} />
          {eyebrow && (
            <div className="mt-6">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          )}
          <h1 className="mt-4 text-4xl font-extrabold text-fg md:text-5xl md:leading-[1.08]">
            {title}
          </h1>
          {lede && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              {lede}
            </p>
          )}
          {children}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-lift)]">
            <Image
              src={image}
              alt=""
              fill
              loading="eager"
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
        {!image && aside}
      </div>
    </section>
  );
}
