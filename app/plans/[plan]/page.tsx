import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findPlan, inr, planBenefitsFor, planEligibility, planLabel, planProtection, planSlug, pricedPlans, type IconName } from "@/lib/content";
import { BenefitValue } from "@/components/plan/PlanParts";
import { Breadcrumb } from "@/components/sections";
import { PlanObjects3D } from "@/components/three/Plan3D";
import { visualFor } from "@/components/three/planVisuals";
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
  const visual = visualFor(planSlug(plan));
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
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-leaf/10 blur-3xl" />
          <div className="absolute -right-32 -bottom-40 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-3xl" />
        </div>

        <div className="container-x relative grid items-center gap-10 py-10 md:py-14 lg:grid-cols-2 lg:gap-14">
          <div>
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Health Plans", href: "/plans" }, { label }]} />

            <p className="mt-8 flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">
              <span className="h-px w-8 bg-gold" /> {plan.type} membership
              {plan.featured && <span className="rounded-full bg-gold/15 px-2.5 py-1 tracking-wider">Most complete</span>}
            </p>

            <h1 className="mt-4 text-5xl leading-[1.05] font-extrabold tracking-tight text-fg md:text-6xl">
              {plan.name} {plan.tier && <span className="text-brand dark:text-gold">{plan.tier}</span>}
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
              Health, wellness and protection for {plan.who.toLowerCase()} — all in one annual membership.
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-y border-line py-5">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[0.65rem] font-bold tracking-wider text-muted uppercase">{f.label}</dt>
                  <dd className="mt-0.5 font-extrabold text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <div>
                <p className="text-4xl font-extrabold text-fg tabular-nums">{inr(plan.price)}</p>
                <p className="text-xs text-muted">+ GST (5%) · per year</p>
              </div>
              <Link
                href={checkout}
                className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgb(23_102_61/0.8)] transition-all hover:-translate-y-0.5 hover:bg-brand-600"
              >
                Choose {label} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <p className="mt-5 text-xs text-muted">
              Once issued, the plan cannot be cancelled or refunded after the free-look period.{" "}
              <Link href="/plans" className="font-semibold text-brand underline-offset-2 hover:underline dark:text-gold">
                Compare all plans
              </Link>
            </p>
          </div>

          {/* visual: soft panel with the 3D benefit objects and the membership card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#eef6ef_0%,#e3f0e6_55%,#f7efd8_100%)] ring-1 ring-line dark:bg-[linear-gradient(150deg,#15291f,#101f18_60%,#2a2414)]">
              <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(rgb(23_102_61/0.12)_1px,transparent_1px)] [background-size:22px_22px]" />
              <div aria-hidden className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 blur-2xl dark:bg-leaf/10" />
              <PlanObjects3D visual={visual} className="h-[22rem] sm:h-[26rem] lg:h-[30rem]" />
            </div>

            <div className="absolute -bottom-6 left-4 w-60 rotate-[-4deg] rounded-2xl bg-[linear-gradient(135deg,#1f7a4a,#12552f_50%,#0a2b19)] p-4 text-white shadow-[var(--shadow-lift)] ring-1 ring-gold/40 transition-transform duration-500 hover:rotate-0 sm:left-8 sm:w-64">
              <div className="flex items-center justify-between">
                <span className="text-[0.65rem] font-extrabold tracking-[0.2em] text-gold">RESTORE</span>
                <span className="rounded border border-gold/40 px-1.5 py-0.5 text-[0.55rem] font-bold text-gold">{plan.cover}</span>
              </div>
              <span aria-hidden className="mt-3 block h-5 w-7 rounded bg-[linear-gradient(135deg,#fff4cc,#c99520)]" />
              <p className="mt-3 text-lg leading-tight font-extrabold">{label}</p>
              <div className="mt-2 flex items-end justify-between border-t border-white/15 pt-2">
                <span className="text-sm font-extrabold text-gold">{inr(plan.price)}</span>
                <span className="text-[0.6rem] text-white/60">Valid {planEligibility.validity}</span>
              </div>
            </div>

            <div className="absolute top-5 right-5 flex items-center gap-2 rounded-full bg-surface/90 px-3.5 py-2 text-xs font-bold text-fg shadow-[var(--shadow-card)] backdrop-blur">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-leaf/15 text-brand dark:text-leaf">
                <Icon name="check" className="h-3 w-3" strokeWidth={3} />
              </span>
              {included} benefits included
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Benefits ───────────── */}
      <section className="relative pt-16 pb-12 md:pt-20">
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

      {/* ───────────── Choose banner, just above the footer ───────────── */}
      <section className="pb-16">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[1.5rem] bg-[linear-gradient(120deg,#17663d_0%,#0d4426_55%,#0a2b19_100%)] px-6 py-5 text-white shadow-[var(--shadow-lift)] md:px-8 md:py-5">
            <span aria-hidden className="absolute -top-24 -right-16 h-72 w-72 rounded-full border border-gold/20" />
            <span aria-hidden className="absolute -top-10 right-10 h-44 w-44 rounded-full border border-gold/15" />
            <span aria-hidden className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-leaf/20 blur-3xl" />

            <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold text-brand-900 shadow-lg sm:flex">
                  <Icon name="shield" className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">Ready to get started?</p>
                  <h2 className="text-xl font-extrabold md:text-2xl">Get the {label} membership</h2>
                  <p className="text-xs text-white/65">
                    {plan.who} · {planEligibility.validity} validity · {included} benefits included
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:gap-6">
                <div className="sm:border-r sm:border-white/15 sm:pr-6">
                  <p className="text-2xl font-extrabold text-gold tabular-nums">{inr(plan.price)}</p>
                  <p className="text-xs text-white/60">+ GST (5%) · per year</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={checkout}
                    className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-extrabold text-brand-900 shadow-[0_10px_30px_-8px_rgb(217_167_46/0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#e6b745]"
                  >
                    Choose plan <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href="/plans" className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold text-white/90 transition-colors hover:bg-white/10">
                    Compare plans
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
