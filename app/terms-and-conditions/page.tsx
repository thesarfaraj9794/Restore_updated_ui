import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function Page() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="1 December 2026"
      intro="These terms govern your use of the Restore Health Services website and membership services. Please read them before you buy."
      sections={[
        { h: "Acceptance of terms", p: ["By using our website or purchasing a membership, you agree to these terms. If you do not agree, please do not use our services."] },
        { h: "About our services", p: ["Restore Health Services is a healthcare membership platform connecting members with consultations, diagnostics, pharmacy services and protection products delivered by our partners."] },
        { h: "Eligibility and accurate information", p: ["You must provide accurate, complete information for yourself and anyone you enrol, and keep it up to date."] },
        { h: "Healthcare information", p: ["Our services do not replace emergency medical care. In an emergency, contact your nearest hospital or emergency services immediately."] },
        { h: "Service availability", p: ["Services depend on partner availability and location, and may vary from time to time."] },
        { h: "Plans, memberships and benefits", p: ["Each plan's benefits depend on eligibility, usage limits, credits, validity periods, coverage amounts and exclusions, which are shared with you before purchase."] },
        { h: "Pricing and payments", p: ["Plan prices are shown exclusive of GST and are payable annually in advance."] },
        { h: "Cancellation and refunds", p: ["Plans cannot be cancelled or refunded once issued and the free-look period has ended. See our Cancellation & Refund Policy for details."] },
        { h: "Third-party service partners", p: ["Some services are delivered by independent partners who are responsible for the services they provide, under their own terms."] },
        { h: "User responsibilities", p: ["Use the services lawfully and do not misuse the platform or the benefits of your plan."] },
        { h: "Account and access security", p: ["Keep your account details confidential and tell us immediately about any unauthorised use."] },
        { h: "Intellectual property", p: ["All content, design and branding on this website belong to Restore Health Services and may not be reused without permission."] },
        { h: "Limitation of responsibility", p: ["To the extent permitted by law, we are not liable for indirect losses or for services delivered by third-party partners."] },
        { h: "Suspension or termination", p: ["We may suspend or end access where these terms are breached or misuse is suspected."] },
        { h: "Changes and governing law", p: ["We may update these terms from time to time. They are governed by the laws of India."] },
      ]}
    />
  );
}
