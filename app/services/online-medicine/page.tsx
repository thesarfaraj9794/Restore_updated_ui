import Link from "next/link";
import { serviceMetadata } from "@/components/ServicePage";
import { company, services, type IconName } from "@/lib/content";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import {
  Breadcrumb,
  CTABanner,
  RefundNotice,
  SectionHeading,
  ServiceCards,
} from "@/components/sections";
import {
  MedicineChatVisual,
  MedicineFeatureScene,
  MedicineIcon,
  SavingsReceipt,
} from "@/components/MedicineArt";

export const metadata = serviceMetadata("online-medicine");

const s = services.find((x) => x.slug === "online-medicine")!;

const trust = [
  "Licensed pharmacists",
  "Cold-chain safe",
  "Upto 15% off for members",
];

/** What people order — scrolls as a strip under the hero. */
const categories: { icon: IconName; label: string }[] = [
  { icon: "pill", label: "Prescription medicines" },
  { icon: "activity", label: "Diabetes care" },
  { icon: "heart", label: "Heart & BP care" },
  { icon: "leaf", label: "Vitamins & supplements" },
  { icon: "users", label: "Baby & mother care" },
  { icon: "shield", label: "First aid" },
  { icon: "spark", label: "Personal care" },
  { icon: "calendar", label: "Monthly refills" },
];

const featureScenes = ["pharmacist", "delivery", "seal"] as const;
const featureArt = ["verify", "truck", "seal"] as const;
const stepArt = ["rx", "verify", "truck"] as const;
const whyArt = ["verify", "thermo", "seal", "percent"] as const;

export default function OnlineMedicinePage() {
  const [main, ...side] = s.features;

  return (
    <>
      {/* ───────────── Hero: text + pharmacy chat phone ───────────── */}
      <section className="relative overflow-hidden bg-surface">
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(rgba(23,102,61,0.12)_1.2px,transparent_1.2px)] [background-size:22px_22px] [mask-image:linear-gradient(90deg,transparent,#000_40%)] lg:block"
        />
        <div className="container-x relative grid items-center gap-8 pt-10 pb-14 md:pt-12 md:pb-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: s.nav },
              ]}
            />

            <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-leaf/10 px-3 py-1.5 text-[0.78rem] font-bold text-brand dark:text-leaf">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
              </span>
              Pharmacist online · Order on WhatsApp
            </p>

            <h1 className="mt-5 text-[2.6rem] leading-[1.06] font-extrabold tracking-tight text-fg md:text-[3.5rem]">
              Genuine medicines,
              <br />
              delivered{" "}
              <span className="relative inline-block px-1">
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-1 h-[45%] -rotate-1 rounded-md bg-gold/40"
                />
                <span className="relative">sealed.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              {s.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button
                href={company.whatsapp}
                variant="whatsapp"
                icon="whatsapp"
              >
                Send prescription
              </Button>
              <a
                href={company.phoneHref}
                className="group inline-flex items-center gap-2.5 font-bold text-fg"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors group-hover:border-brand group-hover:text-brand">
                  <Icon name="phone" className="h-4 w-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[0.65rem] font-semibold tracking-wider text-muted uppercase">
                    Or call us
                  </span>
                  {company.phone}
                </span>
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-fg">
              {trust.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Icon
                    name="check"
                    className="h-4 w-4 text-leaf"
                    strokeWidth={2.8}
                  />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <MedicineChatVisual />
        </div>
      </section>

      {/* ───────────── Category strip ───────────── */}
      <section
        aria-label="What you can order"
        className="border-y border-line bg-brand-900 py-4"
      >
        <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div
            className="marquee-track flex w-max"
            style={{ ["--speed" as string]: "36s" }}
          >
            {[0, 1].map((dup) => (
              <ul
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center"
              >
                {categories.map((c) => (
                  <li
                    key={c.label}
                    className="flex items-center gap-2.5 px-6 text-sm font-semibold whitespace-nowrap text-white/90"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-gold">
                      <Icon name={c.icon} className="h-4 w-4" />
                    </span>
                    {c.label}
                    <span
                      aria-hidden
                      className="ml-6 h-1.5 w-1.5 rounded-full bg-gold/60"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Features: bento ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why order with us"
            icon="spark"
            title="Genuine medicines, handled with care"
          />
          <div className="grid gap-5 lg:grid-cols-5 lg:grid-rows-2">
            {/* big card */}
            <Reveal className="relative flex flex-col overflow-hidden rounded-[1.75rem] bg-[linear-gradient(150deg,#17663d_0%,#0d4426_60%,#0a2b19_100%)] p-3 text-white lg:col-span-3 lg:row-span-2">
              <div className="aspect-[16/9] overflow-hidden rounded-[1.35rem] bg-[#eef6f0] lg:aspect-auto lg:flex-1">
                <MedicineFeatureScene kind={featureScenes[0]} />
              </div>
              <div className="flex items-start gap-4 p-4 md:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold text-brand-900">
                  <MedicineIcon name={featureArt[0]} className="h-6.5 w-6.5" />
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold">{main.title}</h3>
                  <p className="mt-1.5 max-w-md leading-relaxed text-white/75">
                    {main.body}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* side cards */}
            {side.map((f, i) => (
              <Reveal
                key={f.title}
                delay={(i + 1) * 90}
                className="group grid overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[var(--shadow-card)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] sm:grid-cols-[1fr_1.1fr] lg:col-span-2"
              >
                <div className="flex flex-col p-5 md:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-gold">
                    <MedicineIcon
                      name={featureArt[i + 1]}
                      className="h-6 w-6"
                    />
                  </span>
                  <h3 className="mt-4 text-lg leading-snug font-extrabold text-fg">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {f.body}
                  </p>
                </div>
                <div className="aspect-[16/10] bg-[#eef6f0] sm:aspect-auto">
                  <MedicineFeatureScene kind={featureScenes[i + 1]} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Steps: numbered cards ───────────── */}
      <section className="bg-surface py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="How it works"
            icon="clock"
            title="From prescription to doorstep"
          />
          <ol className="grid gap-5 md:grid-cols-3">
            {s.steps.map((st, i) => (
              <Reveal
                as="li"
                key={st.title}
                delay={i * 120}
                className="relative rounded-[1.5rem] border border-line bg-bg p-6 md:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="text-6xl leading-none font-extrabold text-transparent [-webkit-text-stroke:1.5px_#d9a72e]">
                    0{i + 1}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-gold">
                    <MedicineIcon
                      name={stepArt[i] ?? "pill"}
                      className="h-6.5 w-6.5"
                    />
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-fg">
                  {st.title}
                </h3>
                <p className="mt-1 text-muted">{st.body}</p>
                {i < s.steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-[1.1rem] z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-brand md:flex dark:text-gold"
                  >
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Member savings: receipt + copy ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <Reveal className="grid items-center gap-10 rounded-[2rem] bg-gold/10 p-6 md:grid-cols-[auto_1fr] md:gap-14 md:p-12">
            <div className="flex justify-center md:-rotate-2">
              <SavingsReceipt />
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-gold-600 uppercase dark:text-gold">
                Included in membership
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-fg md:text-4xl">
                Save on every order
              </h2>
              <p className="mt-3 max-w-lg leading-relaxed text-muted">
                Every Restore Health plan includes up to 15% off medicines, from
                one-time prescriptions to monthly refills.
              </p>
              <Link
                href="/plans"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-700"
              >
                Compare all plans <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Pharmacy promise ───────────── */}
      <section className="pb-16 md:pb-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our promise"
            icon="shield"
            title="A pharmacy you can trust"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.why.map((w, i) => (
              <Reveal
                key={w}
                delay={i * 80}
                className="group rounded-[1.5rem] border border-line bg-surface p-6 transition-colors duration-300 hover:border-brand/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-gold dark:text-gold">
                  <MedicineIcon
                    name={whyArt[i] ?? "pill"}
                    className="h-6.5 w-6.5"
                  />
                </span>
                <p className="mt-5 leading-snug font-bold text-fg">{w}</p>
              </Reveal>
            ))}
          </div>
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
