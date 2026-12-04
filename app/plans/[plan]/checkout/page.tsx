import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findPlan, planLabel, planSlug, pricedPlans } from "@/lib/content";
import { Breadcrumb } from "@/components/sections";
import CheckoutForm from "@/components/plan/CheckoutForm";
import Icon from "@/components/ui/Icon";

export function generateStaticParams() {
  return pricedPlans.map((p) => ({ plan: planSlug(p) }));
}

export async function generateMetadata({ params }: PageProps<"/plans/[plan]/checkout">): Promise<Metadata> {
  const plan = findPlan((await params).plan);
  return plan ? { title: `Checkout · ${planLabel(plan)} Plan`, robots: { index: false } } : {};
}

export default async function CheckoutPage({ params }: PageProps<"/plans/[plan]/checkout">) {
  const plan = findPlan((await params).plan);
  if (!plan) notFound();
  const label = planLabel(plan);

  return (
    <section className="relative py-10 md:py-14">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(55%_100%_at_50%_0%,rgb(217_167_46/0.10),transparent)]" />
      <div className="relative mx-auto w-full max-w-[68rem] px-5 sm:px-8 lg:px-12">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Health Plans", href: "/plans" },
            { label, href: `/plans/${planSlug(plan)}` },
            { label: "Checkout" },
          ]}
        />

        <div className="mt-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-[0.65rem] font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">
            <Icon name="file" className="h-3.5 w-3.5" /> Payment declaration
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-brand md:text-4xl dark:text-fg">Review &amp; Confirm Your Plan</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
            Please review your selected plan and accept all three declarations before continuing.
          </p>
        </div>

        <div className="mt-8">
          <CheckoutForm plan={plan} />
        </div>
      </div>
    </section>
  );
}
