import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="1 December 2026"
      intro="Your health information is personal. This policy explains what we collect, why we collect it and the choices you have."
      sections={[
        { h: "Information we may collect", p: ["Details you share with us — such as your name, phone number, email, age, address and family members covered — along with health information needed to deliver a service, and basic technical data about how you use our website."] },
        { h: "How we use your information", p: ["To set up and manage your membership, arrange consultations, tests, medicines and claims, contact you about your care, meet legal obligations and improve our services."] },
        { h: "Consent and information you provide", p: ["By sharing information with us you consent to its use for these purposes. If you share details about family members, please make sure you have their permission."] },
        { h: "Sharing of personal information", p: ["Only with the partners needed to deliver your care — such as doctors, laboratories, pharmacies and insurers — and with authorities where the law requires it. We do not sell your personal information."] },
        { h: "Health and medical information", p: ["Medical records and health details are treated as sensitive and accessed only by those directly involved in providing your service."] },
        { h: "Payment information", p: ["Payments are processed by secure third-party payment providers. We do not store your full card or banking details."] },
        { h: "Cookies and website usage", p: ["We use essential cookies to make the website work and may use analytics to understand how it is used. You can control cookies in your browser settings."] },
        { h: "Data security", p: ["We use reasonable technical and organisational safeguards to protect your data."] },
        { h: "Data retention", p: ["We keep your data only as long as needed for the purposes above or as required by law."] },
        { h: "Your privacy choices and requests", p: ["You may ask to access, correct or delete your information, or withdraw consent, by writing to us. Withdrawing consent may affect our ability to provide some services."] },
        { h: "Children's privacy", p: ["Information about children is collected only through a parent or guardian enrolling them in a family plan."] },
        { h: "Third-party websites and services", p: ["Our website may link to partner sites. Their own privacy policies apply to information you share with them."] },
        { h: "Changes to this policy", p: ["We may update this policy from time to time. The date at the top shows when it last changed."] },
      ]}
    />
  );
}
