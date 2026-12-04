import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findPlan, inr, planBenefits, planEligibility, planLabel, planProtection, planSlug, pricedPlans, type IconName } from "@/lib/content";
import { Breadcrumb } from "@/components/sections";
import { BenefitValue, CardBanner } from "@/components/plan/PlanParts";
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

export default async function PlanPage({ params }: PageProps<"/plans/[plan]">) {
  const plan = findPlan((await params).plan);
  if (!plan) notFound();

  const label = planLabel(plan);
  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: "users", label: "Family", value: plan.cover },
    { icon: "user", label: "Minimum age", value: planEligibility.minAge },
    { icon: "calendar", label: "Maximum age", value: planEligibility.maxAge },
    { icon: "clock", label: "Validity", value: planEligibility.validity },
  ];

  return (
    <section className="relative py-10 md:py-14">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,rgb(23_102_61/0.08),transparent)]" />
      <div className="container-x relative max-w-6xl">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Health Plans", href: "/plans" }, { label: label }]} />

        {/* Plan header */}
        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center justify-between gap-6 p-6 md:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-900 text-gold shadow-md">
                <Icon name="shield" className="h-7 w-7" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-wider text-gold-600 uppercase dark:text-gold">{plan.type} membership</p>
                <h1 className="mt-1 text-3xl font-extrabold text-brand md:text-4xl dark:text-fg">{label}</h1>
                <p className="mt-1 text-sm text-muted">
                  Family Coverage: <span className="font-semibold text-fg">{plan.cover}</span> · {plan.who}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[0.65rem] font-bold tracking-wider text-muted uppercase">Annual membership</p>
              <p className="text-3xl font-extrabold text-fg tabular-nums md:text-4xl">{inr(plan.price)}</p>
              <p className="text-xs text-muted">+ GST (5%) · per year</p>
            </div>
          </div>
          <p className="flex items-center gap-2 border-t border-gold/30 bg-gold/10 px-6 py-2.5 text-xs font-semibold text-gold-600 md:px-7 dark:text-gold">
            <Icon name="file" className="h-4 w-4 shrink-0" />
            Once the plan is issued, it cannot be cancelled or refunded after the free-look period.
          </p>
        </div>

        {/* Eligibility */}
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow-card)]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-brand dark:text-leaf">
                <Icon name={f.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.6rem] font-bold tracking-wider text-muted uppercase">{f.label}</p>
                <p className="text-lg font-extrabold text-fg">{f.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {planBenefits.map((g) => (
            <section key={g.title} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow-card)]">
              <h2 className="flex items-center gap-2.5 border-b border-line bg-subtle px-5 py-3.5 text-xs font-extrabold tracking-wider text-brand uppercase dark:text-gold">
                <Icon name={g.icon} className="h-4 w-4" /> {g.title}
              </h2>
              <ul className="divide-y divide-line px-5">
                {g.items.map((it) => (
                  <li key={it.label} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <span className={it.strong ? "font-bold text-fg" : "text-fg/80"}>{it.label}</span>
                    <BenefitValue v={it.value} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Protection benefits */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {planProtection.map((b, i) => (
            <section key={b.title} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow-card)]">
              <CardBanner kicker="Inclusive protection benefit" title={b.title} icon={i === 0 ? "bed" : "shield"} />
              <p className="m-5 rounded-xl border border-leaf/30 bg-leaf/[0.06] p-4 text-sm leading-relaxed text-fg/80">{b.body}</p>
            </section>
          ))}
        </div>

        {/* Sticky choose bar */}
        <div className="sticky bottom-4 z-20 mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface/95 p-4 pl-6 shadow-[var(--shadow-lift)] backdrop-blur">
          <div>
            <p className="text-[0.6rem] font-bold tracking-wider text-muted uppercase">Annual membership</p>
            <p className="text-xl font-extrabold text-fg tabular-nums">
              {inr(plan.price)} <span className="text-xs font-semibold text-muted">+ GST (5%)</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/plans" className="rounded-full px-4 py-3 text-sm font-semibold text-muted hover:bg-subtle hover:text-fg">
              Compare plans
            </Link>
            <Link
              href={`/plans/${planSlug(plan)}/checkout`}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-brand-600"
            >
              Choose {label} <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
