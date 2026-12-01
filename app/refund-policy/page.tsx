import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cancellation & refunds" };

export default function Page() {
  return (
    <LegalPage
      label="Policy"
      title="Cancellation & refunds"
      updated="1 December 2026"
      intro="We want you to choose with confidence, so here is exactly how cancellations and refunds work."
      sections={[
        {
          h: "Once a plan is issued",
          p: [
            "After a membership or policy has been issued successfully, it cannot be cancelled and the fee paid is not refundable.",
          ],
        },
        {
          h: "Why we can't refund",
          p: [
            "On issue, your fee is transferred to the service partners who deliver your cover and benefits. Because the amount has already left us, we are unable to reverse it.",
          ],
        },
        {
          h: "Before you buy",
          p: [
            "If you have any doubt about which plan suits you, please speak to a care advisor before purchasing or activating anything. We will gladly walk you through every option.",
          ],
        },
        {
          h: "Your agreement",
          p: ["By purchasing or activating a plan, you confirm that you have read and accepted this policy."],
        },
      ]}
    />
  );
}
