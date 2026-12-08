import type { Metadata } from "next";
import { certificates, company } from "@/lib/content";
import Certificates3D from "@/components/three/Certificates3D";
import DocumentViewer from "@/components/DocumentViewer";
import { Reveal } from "@/components/ui/motion";
import { CTABanner, IconBadge, PageHero, RatingBadge, SectionHeading, ServiceCards } from "@/components/sections";

export const metadata: Metadata = {
  title: "Certificates & Registrations",
  description: "Official registrations, government recognitions and certifications of Restore Health Services (OPC) Private Limited.",
};

const features = [
  { icon: "award" as const, title: "Verified business credentials", body: "Officially registered company documents, open for anyone to review." },
  { icon: "shield" as const, title: "Official recognition", body: "Recognised under Government of India initiatives for startups and MSMEs." },
  { icon: "check" as const, title: "Transparent & trusted", body: "ISO 9001:2015 certified quality management for our healthcare services." },
];

export default function CertificatePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Certification" }]}
        eyebrow="Official company credentials"
        title={
          <>
            Our Certificates <span className="text-brand dark:text-gold">&amp; Registrations</span>
          </>
        }
        lede="We believe in complete transparency. Explore our official company registrations, government recognitions and business certificates."
        aside={<Certificates3D className="h-[20rem] sm:h-[24rem] lg:h-[28rem]" />}
      >
        <div className="mt-6">
          <RatingBadge />
        </div>
        <dl className="mt-8 grid max-w-lg grid-cols-3 gap-3">
          {[
            { k: "Verified documents", v: String(certificates.length) },
            { k: "Govt. recognised", v: "MSME" },
            { k: "Quality certified", v: "ISO" },
          ].map((r) => (
            <div key={r.k} className="rounded-2xl border border-line bg-bg/60 p-4 backdrop-blur">
              <dd className="text-2xl font-extrabold text-brand dark:text-gold">{r.v}</dd>
              <dt className="mt-1 text-xs leading-snug font-semibold text-muted">{r.k}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Verified documents" icon="award" title="Click any certificate to view it in full" />
          <DocumentViewer />
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Key features" icon="spark" title="Why our credentials matter" />
          <div className="grid gap-5 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} className="card p-6">
                <IconBadge name={f.icon} className="h-12 w-12" />
                <h3 className="mt-5 text-lg font-bold text-fg">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="card mt-10 grid gap-px overflow-hidden bg-line p-0 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Registered name", company.legal],
              ["CIN", company.cin],
              ["GSTIN", company.gstin],
              ["Registered office", "Sector 59, Noida, Uttar Pradesh"],
            ].map(([k, v]) => (
              <div key={k} className="bg-surface p-5">
                <p className="text-xs font-bold tracking-wider text-muted uppercase">{k}</p>
                <p className="mt-2 text-sm font-semibold break-words text-fg">{v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-x">
          <CTABanner
            eyebrow="Verified & trusted"
            title="Your trust is our strongest certificate."
            body="Questions about our registrations or partners? Our team is happy to help."
            whatsapp
          />
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Explore more" icon="heart" title="Our services" />
          <ServiceCards exclude="certificate" />
        </div>
      </section>
    </>
  );
}
