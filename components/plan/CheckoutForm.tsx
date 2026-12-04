"use client";

import Link from "next/link";
import { useState } from "react";
import { company, inr, planLabel, planSlug, type Plan } from "@/lib/content";
import { CardBanner, InfoTile } from "./PlanParts";
import Icon from "../ui/Icon";

const GST_RATE = 0.05;
const money = (n: number) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const declarations = [
  {
    title: "Plan Details Confirmation",
    body: "I have reviewed and understood the selected membership plan, family coverage, benefits, validity and applicable charges.",
  },
  {
    title: "Cancellation & Refund Policy",
    body: "I understand and agree that once the membership plan is issued, it cannot be cancelled or refunded after the free-look period.",
    link: true,
  },
  {
    title: "Payment Authorization",
    body: "I confirm that the information provided is correct and I authorize payment for this membership plan.",
  },
];

/** Plan summary + the three declarations; the payment button unlocks only when all are ticked. */
export default function CheckoutForm({ plan }: { plan: Plan & { price: number } }) {
  const [accepted, setAccepted] = useState<boolean[]>(() => declarations.map(() => false));

  const label = planLabel(plan);
  const gst = plan.price * GST_RATE;
  const total = plan.price + gst;
  const done = accepted.filter(Boolean).length;
  const all = done === declarations.length;
  const left = declarations.length - done;

  const payHref = `${company.whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to buy the ${label} plan (${plan.cover}). Membership fee ${money(plan.price)} + GST ${money(gst)} = ${money(total)}. I have accepted all declarations — please share the payment link.`,
  )}`;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="space-y-6">
        {/* Selected plan */}
        <section className="overflow-hidden rounded-[1.25rem] border border-line bg-surface shadow-[var(--shadow-card)]">
          <CardBanner kicker="Selected membership" title="Plan Details" />
          <div className="grid gap-3 p-5 sm:grid-cols-3">
            <InfoTile icon="shield" label="Plan" value={label} />
            <InfoTile icon="users" label="Family" value={plan.cover} />
            <InfoTile icon="wallet" label="Price" value={inr(plan.price)} gold />
          </div>
        </section>

        {/* Declarations */}
        <section className="rounded-[1.25rem] border border-line bg-surface p-5 shadow-[var(--shadow-card)] md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.65rem] font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">Required</p>
              <h2 className="mt-0.5 text-xl font-extrabold text-fg">Accept All Declarations</h2>
            </div>
            <span
              aria-live="polite"
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold tabular-nums transition-all duration-300 ${
                all ? "scale-105 bg-brand-700 text-white shadow-md" : "bg-subtle text-muted"
              }`}
            >
              {done}/{declarations.length}
            </span>
          </div>

          {/* progress */}
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-subtle">
            <div className="h-full rounded-full bg-gradient-to-r from-leaf to-brand transition-all duration-500" style={{ width: `${(done / declarations.length) * 100}%` }} />
          </div>

          <div className="mt-5 space-y-3">
            {declarations.map((d, i) => {
              const on = accepted[i];
              return (
                <label
                  key={d.title}
                  className={`group flex cursor-pointer gap-4 rounded-xl border-[1.5px] p-4 transition-all duration-200 ${
                    on ? "border-leaf/70 bg-leaf/[0.08]" : "border-line hover:border-leaf/50 hover:bg-subtle/60"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={(e) => setAccepted((a) => a.map((v, k) => (k === i ? e.target.checked : v)))}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-[1.5px] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-gold ${
                      on ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-surface group-hover:border-leaf"
                    }`}
                  >
                    {on && <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3.5} />}
                  </span>
                  <span>
                    <span className="block font-bold text-fg">{d.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-fg/70">{d.body}</span>
                    {d.link && (
                      <Link
                        href="/cancellation-and-refund-policy"
                        target="_blank"
                        className="mt-2 inline-block text-xs font-bold text-gold-600 underline decoration-gold/60 underline-offset-[3px] hover:decoration-gold-600 dark:text-gold"
                      >
                        Read Cancellation &amp; Refund Policy
                      </Link>
                    )}
                  </span>
                </label>
              );
            })}
          </div>

          <p
            role="status"
            className={`mt-5 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold transition-colors ${
              all ? "border-leaf/40 bg-leaf/10 text-brand dark:text-leaf" : "border-gold/40 bg-gold/10 text-gold-600 dark:text-gold"
            }`}
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-current">
              {all ? <Icon name="check" className="h-3 w-3" strokeWidth={3.5} /> : <span className="text-[0.7rem] leading-none font-extrabold">!</span>}
            </span>
            {all
              ? "All declarations accepted. Click Proceed to Payment to continue."
              : `Please accept all declarations. ${done} of ${declarations.length} completed.`}
          </p>
        </section>
      </div>

      {/* Payment summary */}
      <aside className="overflow-hidden rounded-[1.25rem] border border-line bg-surface shadow-[var(--shadow-lift)] lg:sticky lg:top-28">
        <CardBanner kicker="Secure checkout" title="Payment Summary" />
        <div className="p-5">
          <div className="rounded-xl border border-leaf/20 bg-leaf/[0.06] p-4">
            <p className="text-[0.6rem] font-bold tracking-wider text-muted uppercase">Selected plan</p>
            <p className="mt-1 text-lg font-extrabold text-brand dark:text-gold">{label}</p>
            <p className="text-xs text-muted">Family Coverage: {plan.cover}</p>
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Membership Fee</dt>
              <dd className="font-bold text-fg tabular-nums">{money(plan.price)}</dd>
            </div>
            <div className="flex justify-between border-b border-dashed border-line pb-4">
              <dt className="text-muted">GST (5%)</dt>
              <dd className="font-bold text-fg tabular-nums">{money(gst)}</dd>
            </div>
            <div className="flex items-end justify-between pt-1">
              <dt>
                <span className="block text-[0.6rem] font-bold tracking-wider text-fg uppercase">Total payable</span>
                <span className="text-[0.65rem] text-muted">Including GST</span>
              </dt>
              <dd className="text-2xl font-extrabold text-brand tabular-nums dark:text-gold">{money(total)}</dd>
            </div>
          </dl>

          {all ? (
            <a
              href={payHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand-700 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-900 hover:shadow-lg"
            >
              <Icon name="lock" className="h-4 w-4" /> Proceed to Payment
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-full bg-subtle py-3.5 text-sm font-bold text-muted"
            >
              <Icon name="chevron-right" className="h-4 w-4" /> Accept {left} More
            </button>
          )}

          <p className="mt-3 text-center text-[0.65rem] leading-relaxed text-muted">
            Payment is enabled only after all {declarations.length} declarations are accepted.
          </p>
          <p className="mt-4 flex items-center justify-center gap-1.5 rounded-lg bg-subtle py-2.5 text-[0.65rem] font-semibold text-muted">
            <Icon name="shield" className="h-3.5 w-3.5 text-leaf" /> Secure verification before payment.
          </p>
          <Link
            href={`/plans/${planSlug(plan)}`}
            className="mt-4 flex items-center justify-center gap-1 text-xs font-semibold text-muted hover:text-brand dark:hover:text-gold"
          >
            <Icon name="chevron-left" className="h-3.5 w-3.5" /> Back to plan details
          </Link>
        </div>
      </aside>
    </div>
  );
}
