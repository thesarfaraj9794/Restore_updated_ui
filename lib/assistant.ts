// Static, rule-based answers for the Restore Assistant chat.
// No external AI: a question is matched to a topic by keywords (English + Hinglish),
// and every answer is built from the site's own content, so it never invents facts.

import {
  about,
  certificates,
  company,
  faqs,
  howItWorks,
  inr,
  planBenefits,
  planEligibility,
  planLabel,
  planProtection,
  planSlug,
  plans,
  services,
} from "./content";

export type Reply = {
  text: string[];
  bullets?: string[];
  links?: { label: string; href: string; external?: boolean }[];
  /** Follow-up suggestions shown as chips under the answer. */
  next?: string[];
};

type Topic = { keys: string[]; answer: () => Reply };

const svc = (slug: string) => services.find((s) => s.slug === slug)!;
const hospicash = planProtection.find((p) => p.title.startsWith("Hospicash"))!;
const discounts = planBenefits
  .find((g) => g.title.startsWith("Discounts"))!
  .items.map((i) => i.label);
const whatsapp = {
  label: "Chat on WhatsApp",
  href: company.whatsapp,
  external: true,
};
const call = {
  label: `Call ${company.phone}`,
  href: company.phoneHref,
  external: true,
};

const priced = (p: (typeof plans)[number]) =>
  p.price === null ? "pricing on request" : inr(p.price);

const planReply = (match: (p: (typeof plans)[number]) => boolean): Reply => {
  const list = plans.filter(match);
  return {
    text: [
      list.length > 1
        ? "Here are the matching plans:"
        : "Here are the plan details:",
    ],
    bullets: list.map(
      (p) =>
        `${planLabel(p)} · ${p.who} · ${priced(p)}${p.featured ? " (most popular)" : ""}`,
    ),
    links: list.map((p) =>
      p.price === null
        ? {
            label: "Ask about a custom plan",
            href: company.whatsapp,
            external: true,
          }
        : { label: `Open ${planLabel(p)}`, href: `/plans/${planSlug(p)}` },
    ),
    next: [
      "What's included in every plan?",
      "Age limit and validity?",
      "How do I join?",
    ],
  };
};

const TOPICS: Topic[] = [
  {
    keys: [
      "hi",
      "hello",
      "hey",
      "hii",
      "namaste",
      "namaskar",
      "good morning",
      "good evening",
    ],
    answer: () => ({
      text: [
        "Hello! I'm the Restore Assistant. Ask me about our plans, services, prices, refunds or how to reach us.",
      ],
      next: [
        "Show me all plans",
        "What services do you offer?",
        "Contact details",
      ],
    }),
  },
  {
    keys: [
      "about",
      "restore",
      "company",
      "kaun",
      "who are",
      "what is restore",
      "genuine",
      "real",
      "fake",
      "trust",
      "legit",
      "registered",
      "bharosa",
    ],
    answer: () => ({
      text: [about.who, faqs[0].a],
      links: [
        { label: "About us", href: "/about" },
        { label: "Our certificates", href: "/services/certificate" },
      ],
      next: ["Show me all plans", "Certificates and registrations"],
    }),
  },
  {
    keys: [
      "plan",
      "plans",
      "price",
      "pricing",
      "cost",
      "kitna",
      "kitne",
      "kitni",
      "fees",
      "fee",
      "membership",
      "premium",
      "rate",
      "charges",
      "paisa",
      "paise",
      "rupees",
      "daam",
    ],
    answer: () => ({
      text: ["We have annual membership plans for individuals and families:"],
      bullets: plans.map(
        (p) =>
          `${planLabel(p)} · ${p.who} · ${priced(p)}${p.featured ? " (most popular)" : ""}`,
      ),
      links: [{ label: "Compare all plans", href: "/plans" }],
      next: [
        "What's included in every plan?",
        "Family plan",
        "Age limit and validity?",
      ],
    }),
  },
  {
    keys: ["individual", "single", "akela", "sirf mere", "1 adult"],
    answer: () => planReply((p) => p.type === "Individual"),
  },
  {
    keys: [
      "floater",
      "family",
      "parivar",
      "couple",
      "wife",
      "husband",
      "children",
      "bacche",
      "kids",
      "2 adults",
    ],
    answer: () =>
      planReply((p) => p.type === "Floater" || p.type === "Executive"),
  },
  {
    keys: ["exec", "executive", "exec floater", "executive floater"],
    answer: () => planReply((p) => p.type === "Executive"),
  },
  {
    keys: ["custom", "customise", "customize", "apna plan"],
    answer: () => planReply((p) => p.price === null),
  },
  {
    keys: [
      "included",
      "include",
      "benefit",
      "benefits",
      "kya milega",
      "kya milta",
      "features",
      "every plan",
      "har plan",
    ],
    answer: () => ({
      text: [
        "Every plan includes health & wellness credits (consultations, CBC tests and more), plus:",
      ],
      bullets: [
        ...discounts,
        "Personal Accident Cover of ₹5 Lacs",
        "Hospicash: ₹1,000 per day of hospitalisation",
      ],
      links: [{ label: "See what each plan includes", href: "/plans" }],
      next: ["Tell me about Hospicash", "Tell me about accident cover"],
    }),
  },
  {
    keys: ["service", "services", "offer", "provide", "suvidha"],
    answer: () => ({
      text: ["Here's what Restore offers:"],
      bullets: services.map((s) => `${s.nav}: ${s.short}`),
      links: services.map((s) => ({ label: s.nav, href: s.href })),
    }),
  },
  {
    keys: [
      "blood",
      "test",
      "tests",
      "lab",
      "cbc",
      "sample",
      "report",
      "khoon",
      "jaanch",
      "diagnostic",
      "scan",
      "scans",
    ],
    answer: () => {
      const s = svc("blood-test");
      return {
        text: [
          s.subtitle,
          "Members get up to 40% off tests and scans, and CBC test credits are included in every plan.",
        ],
        links: [{ label: "Blood test at home", href: s.href }, whatsapp],
        next: ["Show me all plans", "Contact details"],
      };
    },
  },
  {
    keys: [
      "medicine",
      "medicines",
      "dawai",
      "dawa",
      "dava",
      "pharmacy",
      "tablet",
      "prescription",
      "chemist",
    ],
    answer: () => {
      const s = svc("online-medicine");
      return {
        text: [
          s.subtitle,
          "Members get up to 15% off medicines. Just send your prescription on WhatsApp.",
        ],
        links: [{ label: "Online medicine", href: s.href }, whatsapp],
      };
    },
  },
  {
    keys: [
      "doctor",
      "doctors",
      "consult",
      "consultation",
      "video",
      "specialist",
      "physician",
      "opd",
      "daktar",
      "checkup",
    ],
    answer: () => {
      const s = svc("online-doctor-consultation");
      return {
        text: [
          s.subtitle,
          "Tele consultation credits are included in every plan, and members get 10% off OPD consultations.",
        ],
        links: [{ label: "Doctor consultation", href: s.href }, whatsapp],
      };
    },
  },
  {
    keys: [
      "hospicash",
      "hospicase",
      "hospital",
      "admit",
      "admitted",
      "icu",
      "daily cash",
      "bhartee",
      "bharti",
    ],
    answer: () => ({
      text: [svc("hospicase").subtitle],
      bullets: hospicash.stats
        .map((st) => `${st.value} ${st.label}`)
        .concat("1 day is deducted per claim"),
      links: [{ label: "Hospicash details", href: "/services/hospicase" }],
      next: ["How do I claim?", "Show me all plans"],
    }),
  },
  {
    keys: [
      "accident",
      "accidental",
      "injury",
      "disability",
      "durghatna",
      "pa cover",
      "personal accident",
    ],
    answer: () => ({
      text: [
        svc("personal-accident-covered").subtitle,
        "Every membership includes a ₹5 Lacs personal accident cover, inclusive of accidental death and total disability.",
      ],
      links: [
        {
          label: "Accident cover details",
          href: "/services/personal-accident-covered",
        },
      ],
    }),
  },
  {
    keys: ["claim", "claims", "settle", "payout", "kaise milega"],
    answer: () => ({
      text: ["For Hospicash, claims take three steps:"],
      bullets: svc("hospicase").steps.map((st) => `${st.title}: ${st.body}`),
      links: [whatsapp, call],
    }),
  },
  {
    keys: [
      "refund",
      "cancel",
      "cancellation",
      "money back",
      "wapas",
      "vapas",
      "return",
      "free look",
      "free-look",
    ],
    answer: () => ({
      text: [
        "Once a policy is issued, the premium is non-refundable and the policy cannot be cancelled after the free-look period, because the amount is transferred to our service partner.",
      ],
      links: [
        {
          label: "Read the refund policy",
          href: "/cancellation-and-refund-policy",
        },
      ],
    }),
  },
  {
    keys: [
      "age",
      "umar",
      "eligible",
      "eligibility",
      "validity",
      "valid",
      "duration",
      "kitne saal",
      "year",
    ],
    answer: () => ({
      text: ["Plan eligibility:"],
      bullets: [
        `Minimum age: ${planEligibility.minAge}`,
        `Maximum age: ${planEligibility.maxAge}`,
        `Validity: ${planEligibility.validity}`,
      ],
      links: [{ label: "Compare plans", href: "/plans" }],
    }),
  },
  {
    keys: [
      "join",
      "buy",
      "purchase",
      "kharid",
      "lena",
      "sign up",
      "signup",
      "register",
      "onboard",
      "start",
      "how it works",
      "kaise",
    ],
    answer: () => ({
      text: ["Getting started is simple:"],
      bullets: howItWorks.map((h, i) => `${i + 1}. ${h.title}: ${h.body}`),
      links: [{ label: "Choose a plan", href: "/plans" }, whatsapp],
    }),
  },
  {
    keys: [
      "contact",
      "phone",
      "number",
      "call",
      "mobile",
      "email",
      "mail",
      "address",
      "office",
      "location",
      "kaha",
      "kahan",
      "whatsapp",
      "baat",
    ],
    answer: () => ({
      text: ["You can reach us here:"],
      bullets: [
        `Phone: ${company.phone} / ${company.phone2}`,
        `Email: ${company.support}`,
        `Helpline: ${company.helpline}`,
        `Office: ${company.address.join(", ")}`,
      ],
      links: [
        call,
        whatsapp,
        { label: "Contact page", href: "/services/contact-us" },
      ],
    }),
  },
  {
    keys: [
      "complaint",
      "shikayat",
      "problem",
      "issue",
      "grievance",
      "dikkat",
      "pareshani",
    ],
    answer: () => ({
      text: [
        "Sorry to hear that. Please raise it on WhatsApp and our team will pick it up.",
      ],
      links: [
        { label: "Raise a complaint", href: company.complaint, external: true },
        call,
      ],
    }),
  },
  {
    keys: [
      "support",
      "24/7",
      "24x7",
      "help",
      "madad",
      "coordinator",
      "emergency",
    ],
    answer: () => ({ text: [faqs[3].a], links: [call, whatsapp] }),
  },
  {
    keys: [
      "data",
      "safe",
      "privacy",
      "private",
      "secure",
      "security",
      "records",
    ],
    answer: () => ({
      text: [faqs[4].a],
      links: [{ label: "Privacy policy", href: "/privacy-policy" }],
    }),
  },
  {
    keys: [
      "certificate",
      "certificates",
      "iso",
      "msme",
      "startup india",
      "gst",
      "gstin",
      "cin",
      "registration",
    ],
    answer: () => ({
      text: [
        `${company.legal} is a registered company. GSTIN ${company.gstin}, CIN ${company.cin}.`,
      ],
      bullets: certificates.map((c) => c.title),
      links: [{ label: "View certificates", href: "/services/certificate" }],
    }),
  },
  {
    keys: [
      "discount",
      "discounts",
      "offer",
      "offers",
      "chhoot",
      "chhut",
      "saving",
      "sasta",
    ],
    answer: () => ({
      text: ["Members get these discounts with every plan:"],
      bullets: discounts,
      links: [{ label: "Compare plans", href: "/plans" }],
    }),
  },
  {
    keys: [
      "thanks",
      "thank you",
      "thank",
      "shukriya",
      "dhanyavad",
      "ok",
      "okay",
      "great",
    ],
    answer: () => ({
      text: ["You're welcome! Anything else I can help with?"],
      next: ["Show me all plans", "Contact details"],
    }),
  },
];

const FALLBACK: Reply = {
  text: [
    "I don't have a confirmed answer for that. Our team can help you directly.",
  ],
  links: [whatsapp, call],
  next: ["Show me all plans", "What services do you offer?", "Refund policy"],
};

const normalise = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[^a-z0-9₹/\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

/** Picks the topic whose keywords match the question best. Longer keyword matches count more. */
export function answer(question: string): Reply {
  const q = normalise(question);
  let best: Topic | null = null;
  let bestScore = 0;
  for (const t of TOPICS) {
    let score = 0;
    for (const k of t.keys)
      if (q.includes(` ${k} `) || (k.includes(" ") && q.includes(k)))
        score += k.split(" ").length + k.length / 20;
    if (score > bestScore) {
      best = t;
      bestScore = score;
    }
  }
  return best ? best.answer() : FALLBACK;
}

export const starters = [
  "What is Restore?",
  "Show me all plans",
  "What services do you offer?",
  "Refund policy",
  "Contact details",
];
