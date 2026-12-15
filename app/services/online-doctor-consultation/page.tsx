import Link from "next/link";
import { serviceMetadata } from "@/components/ServicePage";
import {
  company,
  planLabel,
  planSlug,
  planValues,
  pricedPlans,
  services,
} from "@/lib/content";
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
  ConsultCallVisual,
  ConsultCredits,
  ConsultFeatureTabs,
  ConsultIcon,
  DayNightDial,
} from "@/components/ConsultArt";

export const metadata = serviceMetadata("online-doctor-consultation");

const s = services.find((x) => x.slug === "online-doctor-consultation")!;

const specialties = [
  "General physician",
  "Cardiology",
  "Diabetology",
  "Dermatology",
  "Paediatrics",
  "Gynaecology",
  "Orthopaedics",
  "ENT",
  "Gastroenterology",
  "Pulmonology",
  "Psychiatry",
  "Nutrition & diet",
];

const stepArt = ["stetho", "video", "rx"] as const;
const whyArt = ["video", "shield", "moon", "folder"] as const;

const credits = pricedPlans.map((p) => {
  const v = planValues[planSlug(p)] ?? {};
  return {
    name: planLabel(p),
    who: p.who,
    featured: p.featured,
    gm: Number(v["Tele GM Consultation (GP + SP)"] ?? 0),
    cardio: Number(v["Tele Cardio Consultation"] ?? 0),
  };
});

export default function DoctorConsultationPage() {
  return (
    <>
      {/* ───────────── Hero: text + video call window ───────────── */}
      <section className="relative overflow-hidden bg-surface">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(rgba(23,102,61,0.10)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_75%_45%,#000_10%,transparent_60%)]"
        />
        <div className="container-x relative grid items-center gap-12 pt-10 pb-16 md:pt-12 md:pb-20 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: s.nav },
              ]}
            />

            <p className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-bg py-1 pr-3.5 pl-1 text-[0.8rem]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-900 px-2.5 py-1 font-bold text-white">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff6b6b] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff5a5a]" />
                </span>
                Live
              </span>
              <span className="font-semibold text-fg">Doctors online 24/7</span>
            </p>

            <h1 className="mt-5 text-[2.5rem] leading-[1.08] font-extrabold tracking-tight text-fg md:text-[3.4rem]">
              Expert doctors,
              <br />
              <span className="text-brand dark:text-gold">one video call</span>
              <span className="whitespace-nowrap">
                {" "}
                away
                <span className="ml-3 inline-flex h-[0.95em] w-[0.95em] translate-y-[0.08em] items-center justify-center rounded-[0.28em] bg-brand align-baseline text-gold shadow-[0_10px_24px_-10px_rgba(23,102,61,0.8)]">
                  <ConsultIcon name="video" className="h-[0.55em] w-[0.55em]" />
                </span>
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              {s.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={company.whatsapp} variant="primary" icon="whatsapp">
                Book on WhatsApp
              </Button>
              <Button href={company.phoneHref} variant="outline" icon="phone">
                {company.phone}
              </Button>
            </div>

            <ul className="mt-9 grid max-w-xl grid-cols-3 overflow-hidden rounded-2xl border border-line bg-bg">
              {(
                [
                  { art: "stetho", v: "20+", k: "Specialties" },
                  { art: "moon", v: "24/7", k: "Day or night" },
                  { art: "rx", v: "Instant", k: "e-Prescription" },
                ] as const
              ).map((st, i) => (
                <li
                  key={st.k}
                  className={`flex items-center gap-2.5 p-3 sm:p-4 ${i > 0 ? "border-l border-line" : ""}`}
                >
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand sm:flex dark:text-gold">
                    <ConsultIcon name={st.art} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base leading-tight font-extrabold text-fg sm:text-lg">
                      {st.v}
                    </span>
                    <span className="block text-[0.7rem] leading-snug text-muted sm:text-xs">
                      {st.k}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ConsultCallVisual />
        </div>
      </section>

      {/* ───────────── Features: tabs ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What you get"
            icon="video"
            title="A full clinic visit, on your phone"
          />
          <ConsultFeatureTabs items={s.features} />
        </div>
      </section>

      {/* ───────────── 24/7 + specialties ───────────── */}
      <section className="bg-surface py-16 md:py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
          <Reveal className="mx-auto w-64 md:w-72">
            <DayNightDial />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Any hour, any concern"
              icon="clock"
              title="Day or night, the right specialist"
            />
            <ul className="-mt-2 flex flex-wrap gap-2.5">
              {specialties.map((sp, i) => (
                <Reveal
                  as="li"
                  key={sp}
                  delay={i * 40}
                  className="rounded-full border border-line bg-bg px-4 py-2 text-sm font-semibold text-fg transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white"
                >
                  {sp}
                </Reveal>
              ))}
              <li className="rounded-full bg-gold px-4 py-2 text-sm font-extrabold text-brand-900">
                + more
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Steps: horizontal call flow ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="How it works"
            icon="clock"
            title="Three taps to a doctor"
          />
          <ol className="relative grid gap-4 md:grid-cols-3 md:gap-0">
            {s.steps.map((st, i) => (
              <Reveal
                as="li"
                key={st.title}
                delay={i * 120}
                className={`relative flex items-start gap-4 p-6 md:block md:p-8 ${i === 1 ? "rounded-[1.5rem] bg-brand text-white md:-my-4 md:py-12" : "rounded-[1.5rem] border border-line bg-surface md:rounded-none md:border-0 md:bg-transparent"}`}
              >
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${i === 1 ? "bg-gold text-brand-900" : "bg-brand/10 text-brand dark:text-gold"}`}
                >
                  <ConsultIcon
                    name={stepArt[i] ?? "video"}
                    className="h-7 w-7"
                  />
                </span>
                <div className="md:mt-6">
                  <p
                    className={`text-xs font-bold tracking-[0.16em] uppercase ${i === 1 ? "text-gold" : "text-gold-600 dark:text-gold"}`}
                  >
                    Tap {i + 1}
                  </p>
                  <h3
                    className={`mt-1 text-xl font-extrabold ${i === 1 ? "text-white" : "text-fg"}`}
                  >
                    {st.title}
                  </h3>
                  <p
                    className={`mt-1.5 ${i === 1 ? "text-white/75" : "text-muted"}`}
                  >
                    {st.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Credits per plan ───────────── */}
      <section className="pb-16 md:pb-24">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#17663d_0%,#0d4426_55%,#0a2b19_100%)] p-6 text-white md:p-10">
            <span
              aria-hidden
              className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full border border-gold/20"
            />
            <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">
                  Included in membership
                </p>
                <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">
                  Consultations in every plan
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-base">
                  Tele consultations with general physicians and specialists,
                  plus tele cardiology on larger plans. Members also get 10% off
                  OPD consultations.
                </p>
                <ul className="mt-5 space-y-2 text-sm font-semibold">
                  <li className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-leaf" /> Tele GM
                    consultation (GP + SP)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-gold" /> Tele cardio
                    consultation
                  </li>
                </ul>
                <Link
                  href="/plans"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-brand-900 transition-colors hover:bg-[#e8bb45]"
                >
                  Compare all plans <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
              <ConsultCredits rows={credits} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Why: icon row ───────────── */}
      <section className="pb-16 md:pb-24">
        <div className="container-x">
          <Reveal className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {s.why.map((w, i) => (
              <div
                key={w}
                className="flex flex-col gap-4 bg-surface p-6 md:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand/20 text-brand dark:text-gold">
                  <ConsultIcon
                    name={whyArt[i] ?? "shield"}
                    className="h-6 w-6"
                  />
                </span>
                <p className="leading-snug font-bold text-fg">{w}</p>
              </div>
            ))}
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
