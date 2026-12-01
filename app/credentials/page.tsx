import type { Metadata } from "next";
import { company } from "@/lib/content";
import { Reveal } from "@/components/ui/motion";
import { ClosingCTA, CredentialCards, PageHero, SectionLabel } from "@/components/blocks";
import DocumentViewer from "@/components/DocumentViewer";

export const metadata: Metadata = {
  title: "Credentials",
  description: "Company registrations and certifications of Restore Health Services (OPC) Private Limited.",
};

export default function CredentialsPage() {
  return (
    <>
      <PageHero
        label="Credentials"
        title={
          <>
            Trust you can
            <br />
            <em className="text-moss">check for yourself.</em>
          </>
        }
        lede="We publish our registrations and certifications openly. Open any document below to view the original."
      />

      <section className="bg-paper pb-24">
        <div className="container-x">
          <CredentialCards />
          <div className="mt-6">
            <DocumentViewer />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel>Company record</SectionLabel>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 md:col-span-8">
            {[
              ["Registered name", company.legal],
              ["Corporate identity number", company.cin],
              ["GSTIN", company.gstin],
              ["Registered office", company.address.join(", ")],
            ].map(([k, v], i) => (
              <Reveal key={k} delay={i * 70} className="bg-paper p-6">
                <dt className="eyebrow text-stone">{k}</dt>
                <dd className="mt-3 font-mono text-sm leading-relaxed break-words">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
