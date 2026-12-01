import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <LegalPage
      label="Policy"
      title="Privacy policy"
      updated="1 December 2026"
      intro="Your health information is personal. This policy explains what we collect, why we collect it and the choices you have."
      sections={[
        { h: "What we collect", p: ["Details you share with us — such as your name, phone number, email address, age, address and family members covered — along with health information needed to deliver a service, and basic technical data about how you use our website."] },
        { h: "How we use it", p: ["To set up and manage your membership, arrange consultations, tests, medicines and claims, contact you about your care, meet legal obligations and improve our services."] },
        { h: "Your consent", p: ["By sharing information with us you consent to its use for these purposes. Where you share details about family members, please make sure you have their permission."] },
        { h: "Who we share it with", p: ["Only with the partners needed to deliver your care — such as doctors, laboratories, pharmacies and insurers — and with authorities where the law requires it. We do not sell your personal information."] },
        { h: "Health information", p: ["Medical records and health details are treated as sensitive and accessed only by those directly involved in providing your service."] },
        { h: "Payments", p: ["Payments are processed by secure third-party payment providers. We do not store your full card or banking details."] },
        { h: "Cookies", p: ["We use essential cookies to make the website work and may use analytics to understand how it is used. You can control cookies through your browser settings."] },
        { h: "Security & retention", p: ["We use reasonable technical and organisational safeguards to protect your data, and keep it only as long as needed for the purposes above or as required by law."] },
        { h: "Your choices", p: ["You may ask to access, correct or delete your information, or withdraw consent, by writing to us. Withdrawing consent may affect our ability to provide some services."] },
        { h: "Children", p: ["Information about children is collected only through a parent or guardian enrolling them in a family plan."] },
        { h: "Changes", p: ["We may update this policy from time to time. The date at the top shows when it last changed."] },
      ]}
    />
  );
}
