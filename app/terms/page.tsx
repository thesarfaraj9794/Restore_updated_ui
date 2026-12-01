import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of use" };

export default function Page() {
  return (
    <LegalPage
      label="Terms"
      title="Terms of use"
      updated="1 December 2026"
      intro="These terms govern your use of the RESTORE website and membership services. Please read them before you buy."
      sections={[
        { h: "Accepting these terms", p: ["By using our website or purchasing a membership, you agree to these terms. If you do not agree, please do not use our services."] },
        { h: "What we provide", p: ["RESTORE is a healthcare membership platform that connects members with consultations, diagnostics, pharmacy services and protection products delivered by our partners."] },
        { h: "Eligibility & accuracy", p: ["You must provide accurate, complete information for yourself and anyone you enrol, and keep it up to date."] },
        { h: "Not emergency care", p: ["Our services do not replace emergency medical care. In an emergency, contact your nearest hospital or emergency services immediately."] },
        { h: "Plans & benefits", p: ["Each plan's benefits depend on eligibility, usage limits, credits, validity periods, coverage amounts and exclusions, which are shared with you before purchase."] },
        { h: "Pricing & payment", p: ["Plan prices are shown exclusive of GST and are payable annually in advance."] },
        { h: "Cancellation & refunds", p: ["Plans cannot be cancelled or refunded once issued. See our cancellation & refund policy for details."] },
        { h: "Partners", p: ["Some services are delivered by independent partners who are responsible for the services they provide, under their own terms."] },
        { h: "Your responsibilities", p: ["Use the services lawfully, keep your account details secure and do not misuse the platform or the benefits of your plan."] },
        { h: "Intellectual property", p: ["All content, design and branding on this website belong to Restore Health Services and may not be reused without permission."] },
        { h: "Limitation of liability", p: ["To the extent permitted by law, we are not liable for indirect losses or for services delivered by third-party partners."] },
        { h: "Suspension", p: ["We may suspend or end access where these terms are breached or misuse is suspected."] },
        { h: "Changes & governing law", p: ["We may update these terms from time to time. They are governed by the laws of India."] },
      ]}
    />
  );
}
