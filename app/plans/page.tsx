import type { Metadata } from "next";
import { faqs } from "@/lib/content";
import PlansVisual from "@/components/PlansVisual";
import { CompareTable, CTABanner, FAQ, PageHero, PlanShowcase, RefundNotice, SectionHeading } from "@/components/sections";

export const metadata: Metadata = {
  title: "Health Plans",
  description: "Annual health & wellness membership plans for individuals and families — from ₹30,000 + GST per year.",
};

export default function PlansPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Health Plans" }]}
        eyebrow="Annual membership plans"
        title="Comprehensive health & wellness plans"
        lede="Choose a package for complete health, wellness and protection benefits — for yourself, your partner or the whole family."
        aside={<PlansVisual />}
      />

      <PlanShowcase className="pt-10 pb-6 md:pt-12" />
      <section className="pb-16 md:pb-20">
        <div className="container-x">
          <RefundNotice />
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Compare"
            icon="shield"
            title="RESTORE vs traditional healthcare"
            lede="Every membership includes the full RESTORE platform."
          />
          <div className="mx-auto max-w-4xl">
            <CompareTable />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-x">
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="container-x">
          <CTABanner
            eyebrow="Need help choosing?"
            title="Not sure which plan fits your family?"
            body="Talk to a care advisor — we'll walk you through every option before you decide."
            whatsapp
          />
        </div>
      </section>
    </>
  );
}
