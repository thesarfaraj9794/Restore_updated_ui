import Link from "next/link";
import type { Metadata } from "next";
import { faqs } from "@/lib/content";
import { Reveal } from "@/components/ui/motion";
import { ClosingCTA, FAQ, MembershipList, PageHero, PlanCards, SectionLabel } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Membership plans",
  description: "Annual healthcare memberships for individuals, couples and families, from ₹10,000 + GST a year.",
};

export default function PlansPage() {
  return (
    <>
      <PageHero
        label="Membership plans"
        title={
          <>
            Choose your cover.
            <br />
            <em className="text-moss">We&apos;ll handle the rest.</em>
          </>
        }
        lede="Five annual memberships, from a single adult to the whole household. Every plan opens the full RESTORE network."
      />

      <section className="bg-paper pb-24">
        <div className="container-x">
          <PlanCards />
          <Reveal className="mt-10 grid gap-4 text-sm text-stone md:grid-cols-3">
            <p>
              <span className="font-mono text-ink">A</span> = adult · <span className="font-mono text-ink">C</span> = child
            </p>
            <p>All prices exclude GST and are charged annually.</p>
            <p>
              Plans can&apos;t be cancelled once issued —{" "}
              <Link href="/refund-policy" className="link-u text-ink">
                see refund policy
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-28 md:py-40">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel>Included</SectionLabel>
            <Reveal>
              <h2 className="display mt-8 text-5xl">What every member gets</h2>
              <p className="mt-5 max-w-xs leading-relaxed text-stone">
                Exact limits and benefits vary by plan. A care advisor will walk you through yours
                before you pay anything.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <MembershipList />
          </div>
        </div>
      </section>

      <FAQ items={faqs.slice(1)} />
      <ClosingCTA />
    </>
  );
}
