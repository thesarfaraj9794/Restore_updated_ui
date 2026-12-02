import type { Metadata } from "next";
import { CTABanner, PageHero, SectionHeading, ServiceCards, ServiceTiles, Steps } from "@/components/sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Blood tests at home, Hospicash, online medicine, doctor consultations, personal accident cover and more — all from Restore Health Services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Our services"
        title="Healthcare, all in one journey."
        lede="From the first symptom to full recovery — diagnostics, doctors, medicines and financial protection, connected in one place."
      />
      <section className="py-12">
        <div className="container-x">
          <ServiceTiles />
        </div>
      </section>
      <section className="pb-16 md:pb-20">
        <div className="container-x">
          <ServiceCards />
        </div>
      </section>
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Simple process" icon="clock" title="How RESTORE works" />
          <Steps />
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container-x">
          <CTABanner whatsapp />
        </div>
      </section>
    </>
  );
}
