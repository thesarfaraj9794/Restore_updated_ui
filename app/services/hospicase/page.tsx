import { serviceMetadata } from "@/components/ServicePage";
import { company, planProtection, services } from "@/lib/content";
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
  HospiCalculator,
  HospiIcon,
  HospiStayVisual,
} from "@/components/HospiArt";

export const metadata = serviceMetadata("hospicase");

const s = services.find((x) => x.slug === "hospicase")!;
const benefit = planProtection.find((p) => p.title.startsWith("Hospicash"))!;

const featureArt = ["wallet", "icu", "claim"] as const;
const stepArt = ["bed", "claim", "wallet"] as const;

export default function HospicashPage() {
  return (
    <>
      {/* ───────────── Hero: light, stay calendar card ───────────── */}
      <section className="relative overflow-hidden bg-surface">
        <span
          aria-hidden
          className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full border border-brand/10"
        />
        <span
          aria-hidden
          className="absolute -top-24 -left-24 h-[20rem] w-[20rem] rounded-full border border-brand/[0.07]"
        />
        <span
          aria-hidden
          className="absolute right-[10%] bottom-0 h-72 w-72 translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
        />

        <div className="container-x relative grid items-center gap-10 pt-10 pb-16 md:pt-12 md:pb-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div>
              <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: s.nav },
                ]}
              />
            </div>

            <p className="mt-7 inline-flex items-center gap-2 text-[0.78rem] font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">
              <span className="h-px w-8 bg-gold" /> Included with every plan
            </p>

            <h1 className="mt-4 text-[2.6rem] leading-[1.06] font-extrabold tracking-tight text-fg md:text-[3.6rem]">
              Hospital days,
              <br />
              <span className="text-brand dark:text-gold">paid in cash.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              {s.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/plans" variant="primary">
                See plans
              </Button>
              <Button href={company.whatsapp} variant="outline" icon="whatsapp">
                Ask on WhatsApp
              </Button>
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-3 border-t border-line pt-6">
              {benefit.stats.map((st, i) => (
                <div
                  key={st.label}
                  className={i > 0 ? "border-l border-line pl-4 md:pl-6" : ""}
                >
                  <dt className="sr-only">{st.label}</dt>
                  <dd className="text-2xl font-extrabold text-gold-600 md:text-3xl dark:text-gold">
                    {st.value}
                  </dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">
                    {st.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <HospiStayVisual />
        </div>
      </section>

      {/* ───────────── What you get: sticky heading + rows ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="What you get"
              icon="wallet"
              title="Cash for the costs a hospital bill doesn't show"
            />
            <p className="-mt-4 max-w-md leading-relaxed text-muted">
              Food for the family, travel, an attendant&apos;s stay, lost days
              at work. Hospicash is paid per day, so you decide where it goes.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.why.map((w) => (
                <li
                  key={w}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-fg"
                >
                  <Icon
                    name="check"
                    className="h-3.5 w-3.5 text-leaf"
                    strokeWidth={2.8}
                  />
                  {w}
                </li>
              ))}
            </ul>
          </div>

          <ol className="space-y-4">
            {s.features.map((f, i) => (
              <Reveal
                as="li"
                key={f.title}
                delay={i * 90}
                className="group flex gap-5 rounded-[1.5rem] border border-line bg-surface p-6 transition-all duration-300 hover:border-gold/60 hover:shadow-[var(--shadow-card)] md:p-7"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold-600 transition-colors duration-300 group-hover:bg-gold group-hover:text-brand-900 dark:text-gold">
                  <HospiIcon
                    name={featureArt[i] ?? "wallet"}
                    className="h-7 w-7"
                  />
                </span>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-extrabold text-fg">
                      {f.title}
                    </h3>
                    <span className="text-sm font-extrabold text-line">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 leading-relaxed text-muted">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Calculator ───────────── */}
      <section className="bg-surface py-16 md:py-24">
        <div className="container-x">
          <Reveal>
            <HospiCalculator />
          </Reveal>
        </div>
      </section>

      {/* ───────────── Claim timeline ───────────── */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Claiming"
              icon="file"
              title="Three steps to your payout"
            />
            <ol className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-7 before:w-0.5 before:bg-[linear-gradient(#d9a72e,#5fa033)]">
              {s.steps.map((st, i) => (
                <Reveal
                  as="li"
                  key={st.title}
                  delay={i * 120}
                  className="relative flex gap-5"
                >
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-gold ring-8 ring-bg">
                    <HospiIcon
                      name={stepArt[i] ?? "claim"}
                      className="h-7 w-7"
                    />
                  </span>
                  <div className="pt-2">
                    <p className="text-xs font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">
                      Step {i + 1}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-fg">
                      {st.title}
                    </h3>
                    <p className="mt-1 text-muted">{st.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* good to know */}
          <Reveal
            delay={150}
            className="self-center rounded-[1.75rem] border border-line border-l-4 border-l-gold bg-surface p-7 md:p-9"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-gold">
                <HospiIcon name="family" className="h-6 w-6" />
              </span>
              <h3 className="text-xl font-extrabold text-fg">Good to know</h3>
            </div>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-fg">
              {[
                "₹1,000 for each day in a ward, up to 20 days in a policy year.",
                "₹2,000 for each day in ICU, up to 15 days in a policy year.",
                "1 day is deducted from every claim.",
                "Pay-out is the same whatever the hospital bill is.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
            <details className="group mt-6 border-t border-line pt-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-brand dark:text-gold">
                Read the full benefit terms
                <Icon
                  name="chevron-down"
                  className="h-4 w-4 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {benefit.body}
              </p>
            </details>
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
