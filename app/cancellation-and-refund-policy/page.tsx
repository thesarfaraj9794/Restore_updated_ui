import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import RefundVisual from "@/components/RefundVisual";

export const metadata: Metadata = { title: "Cancellation & Refund Policy" };

export default function Page() {
  return (
    <LegalPage
      title="Cancellation & Refund Policy"
      updated="1 December 2026"
      intro="Please read this policy carefully before purchasing or activating any plan or policy."
      note="We advise our clients to go through the terms and conditions of the membership before making any payment."
      visual={
        <RefundVisual
          items={[
            { icon: "wallet", title: "No refunds", body: "Non-refundable after the free-look period.", tone: "warn" },
            { icon: "x", title: "No cancellation", body: "Can't be cancelled after the free-look period.", tone: "warn" },
            { icon: "headset", title: "Ask us first", body: "Our team will help you choose.", tone: "ok" },
          ]}
        />
      }
      sections={[
        { icon: "wallet", h: "No refund after issuance & free-look period", p: ["Once a policy has been issued, the premium paid is non-refundable after the free-look period."] },
        { icon: "x", h: "No cancellation after issuance & free-look period", p: ["Once a policy has been issued successfully, it cannot be cancelled after the free-look period."] },
        { icon: "help", h: "Why", p: ["After issuance and once the free-look period ends, the amount is transferred to our service partner, so cancellation and refund cannot be processed."] },
        { icon: "headset", h: "Talk to us first", p: ["If you have any questions, please contact our support team before purchasing or activating a policy — we are happy to help you choose."] },
        { icon: "check", h: "Your agreement", p: ["By purchasing or activating a policy, you agree to this Cancellation & Refund Policy."] },
      ]}
    />
  );
}
