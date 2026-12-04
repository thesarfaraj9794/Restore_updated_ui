import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findPlan, inr, planBenefitsFor, planEligibility, planLabel, planProtection, planSlug, pricedPlans, type IconName } from "@/lib/content";
import { BenefitValue } from "@/components/plan/PlanParts";
import { HeroCrumbs, PlanHeroBackdrop } from "@/components/plan/PlanHero";
import { PlanCard3D } from "@/components/three/Plan3D";
import Icon from "@/components/ui/Icon";

export function generateStaticParams() {
  return pricedPlans.map((p) => ({ plan: planSlug(p) }));
}

export async function generateMetadata({ params }: PageProps<"/plans/[plan]">): Promise<Metadata> {
  const plan = findPlan((await params).plan);
  if (!plan) return {};
  return {
    title: `${planLabel(plan)} Plan`,
    description: `${planLabel(plan)} annual membership — family coverage ${plan.cover}, ${inr(plan.price)} + GST per year.`,
  };
}

const journey: { icon: IconName; title: string; body: string }[] = [
  { icon: "clipboard", title: "Choose your plan", body: "Pick the membership that fits your family." },
  { icon: "file", title: "Accept declarations", body: "Confirm plan details, refund policy and payment." },
  { icon: "lock", title: "Secure payment", body: "Pay the membership fee plus 5% GST." },
  { icon: "award", title: "Membership issued", body: "Your digital card and benefits go live." },
];

export default async function PlanPage({ params }: PageProps<"/plans/[plan]">) {
  const plan = findPlan((await params).plan);
  if (!plan) notFound();

  const label = planLabel(plan);
  const checkout = `/plans/${planSlug(plan)}/checkout`;
  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: "users", label: "Family", value: plan.cover },
    { icon: "user", label: "Min. age", value: planEligibility.minAge },
    { icon: "calendar", label: "Max. age", value: planEligibility.maxAge },
    { icon: "clock", label: "Validity", value: planEligibility.validity },
  ];
  const benefits = planBenefitsFor(plan);
  const included = benefits.reduce((n, g) => n + g.items.filter((i) => i.value !== "—").length, 0);

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <PlanHeroBackdrop />
        <div className="container-x relative grid items-center gap-6 pt-8 pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-4 lg:pb-28">
          <div>
            <HeroCrumbs items={[{ label: "Home", href: "/" }, { label: "Health Plans", href: "/plans" }, { label }]} />

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">
                <Icon name="spark" className="h-3.5 w-3.5" /> {plan.type} membership
              </span>
              {plan.featured && (
                <span className="rounded-full bg-gold px-3 py-1.5 text-[0.65rem] font-extrabold tracking-wider text-brand-900 uppercase">Most complete</span>
              )}
            </div>

            <h1 className="mt-5 text-5xl leading-[1.02] font-extrabold tracking-tight md:text-6xl xl:text-7xl">
              {plan.name}
              {plan.tier && <span className="ml-3 bg-gradient-to-br from-[#f6dc8c] to-gold bg-clip-text text-transparent">{plan.tier}</span>}
            </h1>
            <p className="mt-4 max-w-md text-lg text-white/70">
              Complete health, wellness and protection for <span className="font-semibold text-white">{plan.who.toLowerCase()}</span> — one
              annual membership.
            </p>

            <div className="mt-7 flex items-end gap-3">
              <p className="text-5xl font-extrabold text-gold tabular-nums">{inr(plan.price)}</p>
              <p className="pb-1.5 text-sm leading-tight text-white/60">
                + GST (5%)
                <br />
                per year
              </p>
            </div>

            <div className="mt-7 grid max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur">
                  <Icon name={f.icon} className="h-4 w-4 text-[#9be37a]" />
                  <p className="mt-2 text-[0.6rem] font-bold tracking-wider text-white/50 uppercase">{f.label}</p>
                  <p className="text-sm font-extrabold">{f.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={checkout}
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-extrabold text-brand-900 shadow-[0_10px_30px_-8px_rgb(217_167_46/0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#e6b745]"
              >
                Choose {label} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/plans" className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white/90 transition-colors hover:bg-white/10">
                Compare all plans
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-white/50">
              <Icon name="file" className="h-3.5 w-3.5 text-gold" />
              Once issued, the plan cannot be cancelled or refunded after the free-look period.
            </p>
          </div>

          <PlanCard3D
            className="h-[22rem] sm:h-[26rem] lg:h-[32rem]"
            info={{ label, type: plan.type, cover: plan.cover, who: plan.who, price: inr(plan.price), featured: plan.featured }}
            fallback={
              <div className="flex h-full items-center justify-center">
                <div className="w-[22rem] max-w-full rotate-[-6deg] rounded-[1.4rem] bg-[linear-gradient(135deg,#1f7a4a,#12552f_45%,#0a2b19)] p-6 shadow-2xl ring-1 ring-gold/50">
                  <p className="text-sm font-extrabold tracking-[0.2em] text-gold">RESTORE</p>
                  <p className="mt-10 text-2xl font-extrabold">{label}</p>
                  <p className="text-sm text-white/70">{plan.who}</p>
                  <p className="mt-6 text-lg font-extrabold text-gold">{inr(plan.price)} + GST</p>
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* ───────────── Benefits ───────────── */}
      <section className="relative -mt-12 rounded-t-[2.5rem] bg-bg pt-16 pb-12 md:pt-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">What&apos;s included</p>
              <h2 className="mt-2 text-3xl font-extrabold text-fg md:text-4xl">Everything in your {label} membership</h2>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-3 shadow-[var(--shadow-card)]">
              <span className="text-3xl font-extrabold text-brand tabular-nums dark:text-gold">{included}</span>
              <span className="text-xs leading-tight font-semibold text-muted">
                benefits
                <br />
                included
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {benefits.map((g, gi) => (
              <article
                key={g.title}
                className="group relative overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-leaf via-brand to-gold" />
                <header className="flex items-center gap-3 px-6 pt-6 pb-4">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md ${
                      ["bg-gradient-to-br from-brand to-brand-900", "bg-gradient-to-br from-gold to-gold-600", "bg-gradient-to-br from-leaf to-brand"][gi % 3]
                    }`}
                  >
                    <Icon name={g.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-fg">{g.title}</h3>
                    <p className="text-xs text-muted">{g.items.length} items</p>
                  </div>
                </header>
                <ul className="space-y-1 px-3 pb-4">
                  {g.items.map((it) => (
                    <li
                      key={it.label}
                      className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-subtle ${
                        it.strong ? "bg-leaf/[0.07]" : ""
                      }`}
                    >
                      <span className={it.strong ? "font-bold text-fg" : it.value === "—" ? "text-muted" : "text-fg/85"}>{it.label}</span>
                      <BenefitValue v={it.value} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Protection ───────────── */}
      <section className="pb-14">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          {planProtection.map((b) => (
            <article
              key={b.title}
              className="relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(140deg,#17663d_0%,#0d4426_55%,#0a2b19_100%)] p-7 text-white shadow-[var(--shadow-lift)] md:p-8"
            >
              <span aria-hidden className="absolute -top-16 -right-16 h-56 w-56 rounded-full border border-gold/20" />
              <span aria-hidden className="absolute -top-4 -right-4 h-32 w-32 rounded-full border border-gold/20" />
              <div className="relative flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-brand-900 shadow-lg">
                  <Icon name={b.icon} className="h-7 w-7" />
                </span>
                <div>
                  <p className="text-[0.6rem] font-bold tracking-[0.16em] text-[#9be37a] uppercase">Inclusive protection benefit</p>
                  <h3 className="text-xl font-extrabold md:text-2xl">{b.title}</h3>
                </div>
              </div>
              <div className="relative mt-7 grid grid-cols-3 gap-3">
                {b.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <p className="text-xl font-extrabold text-gold md:text-2xl">{s.value}</p>
                    <p className="mt-1 text-[0.7rem] leading-snug text-white/65">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="relative mt-5 text-sm leading-relaxed text-white/75">{b.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───────────── Journey ───────────── */}
      <section className="pb-12">
        <div className="container-x">
          <div className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-[var(--shadow-card)] md:p-8">
            <p className="text-center text-xs font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">How it works</p>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {journey.map((s, i) => (
                <li key={s.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
                  {i < journey.length - 1 && (
                    <span aria-hidden className="absolute top-6 left-[calc(50%+2rem)] hidden h-px w-[calc(100%-4rem)] border-t-2 border-dashed border-line lg:block" />
                  )}
                  <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-subtle text-brand dark:text-gold">
                    <Icon name={s.icon} className="h-5 w-5" />
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[0.65rem] font-extrabold text-brand-900">
                      {i + 1}
                    </span>
                  </span>
                  <div>
                    <p className="font-extrabold text-fg">{s.title}</p>
                    <p className="mt-1 text-sm text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── Sticky choose bar ───────────── */}
      <div className="sticky bottom-4 z-20 pb-6">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-brand-900/95 py-2.5 pr-2.5 pl-7 text-white shadow-[0_20px_50px_-15px_rgb(10_43_25/0.7)] backdrop-blur">
            <div className="flex items-baseline gap-3">
              <span className="hidden font-bold text-white/80 sm:inline">{label}</span>
              <span className="text-xl font-extrabold text-gold tabular-nums">{inr(plan.price)}</span>
              <span className="text-xs text-white/60">+ GST / year</span>
            </div>
            <Link
              href={checkout}
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-extrabold text-brand-900 transition-colors hover:bg-[#e6b745]"
            >
              Choose {label} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
