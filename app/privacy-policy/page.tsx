import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import PrivacyVisual from "@/components/PrivacyVisual";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="3 December 2026"
      intro="Your health information is personal. This policy explains what we collect, why we collect it and the choices you have."
      visual={<PrivacyVisual />}
      sections={[
        { icon: "clipboard", h: "Information we may collect", p: ["Details you share with us — such as your name, phone number, email, age, address and family members covered — along with health information needed to deliver a service, and basic technical data about how you use our website."] },
        { icon: "activity", h: "How we use your information", p: ["To set up and manage your membership, arrange consultations, tests, medicines and claims, contact you about your care, meet legal obligations and improve our services."] },
        {
          icon: "file",
          h: "Our internal CRM and customer records",
          p: [
            "We use our own Customer Relationship Management (CRM) system, built and maintained in-house by Restore Health Services, to manage our relationship with you. Details you submit through our website — such as contact and enquiry forms, consultation or plan requests, complaints and WhatsApp or phone conversations with our team — are recorded in this CRM.",
            "The CRM may hold your name, phone number, email, city, the plan or service you are interested in or have purchased, your membership and family-member details, payment and renewal status, support tickets, complaints, call and message notes, and our follow-ups with you.",
            "We use these records to respond to your enquiries, issue and manage your membership, coordinate services with our partners, handle complaints and claims support, send renewal and service reminders, and improve the quality of our support.",
            "Access to the CRM is limited to authorised Restore Health Services staff who need it for their work. Detailed medical records are not kept in the CRM beyond what is necessary to arrange your service.",
            "Because the CRM is our own software, your records are not handed to any outside CRM company. Where we use cloud hosting to run it, the hosting provider only stores the data on our behalf and may not use it for its own purposes. CRM data is never sold or shared for third-party marketing.",
            "You may ask us to access or correct your CRM record, or to stop non-essential messages such as offers and reminders, by contacting our support team.",
          ],
        },
        { icon: "check", h: "Consent and information you provide", p: ["By sharing information with us you consent to its use for these purposes. If you share details about family members, please make sure you have their permission."] },
        { icon: "users", h: "Sharing of personal information", p: ["Only with the partners needed to deliver your care — such as doctors, laboratories, pharmacies and insurers — and with authorities where the law requires it. We do not sell your personal information."] },
        { icon: "heart", h: "Health and medical information", p: ["Medical records and health details are treated as sensitive and accessed only by those directly involved in providing your service."] },
        { icon: "wallet", h: "Payment information", p: ["Payments are processed by secure third-party payment providers. We do not store your full card or banking details."] },
        { icon: "spark", h: "Cookies and website usage", p: ["We use essential cookies to make the website work and may use analytics to understand how it is used. You can control cookies in your browser settings."] },
        { icon: "lock", h: "Data security", p: ["We use reasonable technical and organisational safeguards to protect your data."] },
        { icon: "clock", h: "Data retention", p: ["We keep your data only as long as needed for the purposes above or as required by law."] },
        { icon: "user", h: "Your privacy choices and requests", p: ["You may ask to access, correct or delete your information, or withdraw consent, by writing to us. Withdrawing consent may affect our ability to provide some services."] },
        { icon: "home", h: "Children's privacy", p: ["Information about children is collected only through a parent or guardian enrolling them in a family plan."] },
        { icon: "arrow-up-right", h: "Third-party websites and services", p: ["Our website may link to partner sites. Their own privacy policies apply to information you share with them."] },
        { icon: "calendar", h: "Changes to this policy", p: ["We may update this policy from time to time. The date at the top shows when it last changed."] },
      ]}
    />
  );
}
