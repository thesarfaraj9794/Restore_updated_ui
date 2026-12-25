// Single source of truth for all site content.
// Facts (services, prices, contacts, registrations) are the company's own.

export const company = {
  name: "Restore Health Services",
  short: "RESTORE",
  legal: "Restore Health Services (OPC) Private Limited",
  tagline: "Your Partner in Better Health",
  gstin: "09AAQCR1885F1ZU",
  cin: "U86909UW2026OPC257013",
  phone: "+91 92054 56671",
  phoneHref: "tel:+919205456671",
  phone2: "+91 84485 07406",
  phone2Href: "tel:+918448507406",
  whatsapp: "https://wa.me/919205456671",
  complaint: "https://wa.me/919205456671?text=" + encodeURIComponent("Hi, I would like to raise a complaint."),
  helpline: "helpline@restorehealthservices.in",
  issuance: "issuance@restorehealthservices.in",
  support: "support@restorehealthservices.in",
  // Existing admin panel login on the current site
  loginUrl: "/admin/auth/login",
  address: ["Office No. S-204, Second Floor, A-1", "Sector 59, Noida, Gautam Buddha Nagar", "Uttar Pradesh 201301"],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=A-1+Sector+59+Noida+Uttar+Pradesh+201301",
  mapEmbed: "https://www.google.com/maps?q=A-1+Sector+59+Noida+Uttar+Pradesh+201301&output=embed",
  // Mobile app store links — leave empty until the listing is live ("Coming soon" is shown instead)
  app: {
    appStore: "",
    playStore: "",
  },
  social: {
    instagram: "https://www.instagram.com/p/Db7esDQGGXp/",
    facebook: "https://www.facebook.com/share/p/1BzYDGgYBp/",
    linkedin: "https://www.linkedin.com/company/restore-health-services/",
  },
};

export const stats = [
  { value: 500, suffix: "+", label: "Expert doctors", icon: "activity" },
  { value: 400, suffix: "+", label: "Tests & checkups", icon: "clipboard" },
  { value: 100, suffix: "+", label: "Cities covered", icon: "pin" },
  { value: 98, suffix: "%", label: "Satisfaction", icon: "check" },
] as const;

export const highlights = [
  { icon: "user", chip: "Top 1% MDs", title: "Expert doctors", body: "Specialists on call whenever you need them" },
  { icon: "heart", chip: "Custom plans", title: "Personalised care", body: "Cover shaped around your family" },
  { icon: "shield", chip: "Data secure", title: "Secure & private", body: "Your records, always protected" },
  { icon: "leaf", chip: "Prevention", title: "Preventive health", body: "Checkups that catch problems early" },
] as const;

export type IconName =
  | "flask" | "wallet" | "pill" | "video" | "shield" | "award" | "headset" | "user" | "heart" | "leaf"
  | "activity" | "clipboard" | "pin" | "check" | "clock" | "file" | "users" | "home" | "truck" | "bed"
  | "spark" | "lock" | "phone" | "mail" | "calendar" | "star";

export type Service = {
  slug: string;
  href: string;
  nav: string;
  icon: IconName;
  title: string;
  short: string;
  badge: string;
  subtitle: string;
  cover: string;
  slides: { src: string; title: string; caption: string }[];
  features: { icon: IconName; title: string; body: string }[];
  why: string[];
  steps: { title: string; body: string }[];
  ctaTitle: string;
};

export const services: Service[] = [
  {
    slug: "blood-test",
    href: "/services/blood-test",
    nav: "Blood Test",
    icon: "flask",
    title: "Comprehensive Blood Diagnostics",
    short: "Precise blood tests with samples collected from your home.",
    badge: "NABL certified labs",
    subtitle:
      "Know exactly where your health stands. Painless home sample collection, accredited labs and clear digital reports — usually within 24 hours.",
    cover: "/media/photos/diag-1.webp",
    slides: [
      { src: "/media/photos/diag-1.webp", title: "Hygienic home sample collection", caption: "Trained phlebotomists at your doorstep" },
      { src: "/media/photos/diag-2.webp", title: "NABL certified lab analysis", caption: "Accurate, dependable results" },
      { src: "/media/photos/diag-3.webp", title: "24-hour digital reports", caption: "Delivered securely to your phone" },
    ],
    features: [
      { icon: "home", title: "Home sample collection", body: "A trained phlebotomist collects your sample at home — safe, hygienic and on your schedule." },
      { icon: "file", title: "24-hour digital reports", body: "Detailed results on a secure portal, typically within a day of collection." },
      { icon: "award", title: "Precision lab technology", body: "Samples are processed in certified facilities for accurate, error-free reporting." },
    ],
    why: ["NABL certified partner laboratories", "No travel or queues — we come to you", "Easy-to-read digital reports", "Discounted pricing for members"],
    steps: [
      { title: "Book your test today and protect your health ", body: "Choose a test or package and pick a time." },
      { title: "Sample collected at home", body: "A phlebotomist visits with a sealed kit." },
      { title: "Get your report fast ", body: "Digital report on your phone within 24 hours." },
    ],
    ctaTitle: "Ready to book your blood test?",
  },
  {
    slug: "hospicase",
    href: "/services/hospicase",
    nav: "Hospicash",
    icon: "wallet",
    title: "Hospicash Support System",
    short: "A fixed daily cash allowance during your hospital stay.",
    badge: "Financial comfort",
    subtitle:
      "Recover without worrying about the small bills. Hospicash pays a fixed amount for every day you're in hospital, to cover the incidental costs of a stay.",
    cover: "/media/photos/hosp-1.webp",
    slides: [
      { src: "/media/photos/hosp-1.webp", title: "Daily hospital cash allowance", caption: "A fixed payout for every day admitted" },
      { src: "/media/photos/hosp-2.webp", title: "Enhanced ICU payout", caption: "Higher daily support in intensive care" },
      { src: "/media/photos/hosp-3.webp", title: "Paperless quick claims", caption: "Minimal documents, fast settlement" },
    ],
    features: [
      { icon: "wallet", title: "Daily cash allowance", body: "A fixed amount for each day of hospitalisation, regardless of your actual hospital bill." },
      { icon: "bed", title: "ICU bonus payouts", body: "Higher daily limits when admission to an intensive care unit is needed." },
      { icon: "file", title: "Hassle-free claims", body: "Minimal paperwork — no need to collect individual pharmacy or food bills." },
    ],
    why: ["Covers costs that insurance often leaves out", "Extra support during ICU stays", "Simple, paperless claim process", "Helps the family focus on recovery"],
    steps: [
      { title: "Get admitted", body: "Hospitalised at any recognised hospital." },
      { title: "Share your documents", body: "Send the discharge summary to our team." },
      { title: "Receive your payout", body: "Daily allowance credited quickly." },
    ],
    ctaTitle: "Ready to activate Hospicash?",
  },
  {
    slug: "online-medicine",
    href: "/services/online-medicine",
    nav: "Online Medicine",
    icon: "pill",
    title: "Doorstep Pharmacy & Essentials",
    short: "Genuine medicines and wellness essentials delivered to your door.",
    badge: "100% genuine medicines",
    subtitle:
      "Order prescription medicines and health essentials with confidence — verified by licensed pharmacists and delivered fast, sealed and temperature-safe.",
    cover: "/media/photos/pharma-1.webp",
    slides: [
      { src: "/media/photos/pharma-1.webp", title: "Doorstep pharmacy delivery", caption: "Verified, genuine prescriptions" },
      { src: "/media/photos/pharma-2.webp", title: "Certified pharmacist check", caption: "Every order reviewed before dispatch" },
      { src: "/media/photos/pharma-3.webp", title: "Smart prescription tracking", caption: "Never miss a refill" },
    ],
    features: [
      { icon: "check", title: "Licensed pharmacist vetted", body: "Every order is checked by a certified pharmacist before it leaves the store." },
      { icon: "truck", title: "Express doorstep delivery", body: "Delivered within hours, with real-time tracking all the way to your door." },
      { icon: "lock", title: "Authentic & tamper-proof", body: "Sourced from accredited manufacturers in sealed, discreet packaging." },
    ],
    why: ["Only genuine, traceable medicines", "Temperature-controlled handling", "Discreet, tamper-evident packaging", "Member discounts on medicines"],
    steps: [
      { title: "Share your prescription", body: "Upload or send it on WhatsApp." },
      { title: "Pharmacist verifies", body: "Your order is checked for safety." },
      { title: "Delivered to your door", body: "Track it live until it arrives." },
    ],
    ctaTitle: "Ready to order your medicines?",
  },
  {
    slug: "online-doctor-consultation",
    href: "/services/online-doctor-consultation",
    nav: "Doctor Consultation",
    icon: "video",
    title: "Digital Health Consultations",
    short: "Video consultations with verified specialists, 24/7.",
    badge: "Available 24/7",
    subtitle:
      "Speak to a verified specialist from the comfort of home. HD video consultations across 20+ specialties, with your prescription delivered instantly.",
    cover: "/media/photos/consult-1.webp",
    slides: [
      { src: "/media/photos/consult-1.webp", title: "Instant video consultations", caption: "Top verified specialists, 24/7" },
      { src: "/media/photos/consult-2.webp", title: "20+ medical specialties", caption: "The right expert for every concern" },
      { src: "/media/photos/consult-3.webp", title: "Instant digital e-prescriptions", caption: "On your phone as soon as the call ends" },
    ],
    features: [
      { icon: "video", title: "HD video consults", body: "Face-to-face consultations on a secure, high-definition platform." },
      { icon: "users", title: "Top-tier specialists", body: "Doctors across more than 20 specialised fields of medicine." },
      { icon: "file", title: "Instant e-prescriptions", body: "A digital prescription is sent to your phone right after the call." },
    ],
    why: ["No waiting rooms or travel", "Verified, qualified doctors", "Consult any time of day or night", "Records saved to your health profile"],
    steps: [
      { title: "Choose a specialty", body: "Tell us what you need help with." },
      { title: "Join the video call", body: "Connect with a verified doctor." },
      { title: "Receive your e-prescription", body: "Sent straight to your phone." },
    ],
    ctaTitle: "Ready to consult a doctor?",
  },
  {
    slug: "personal-accident-covered",
    href: "/services/personal-accident-covered",
    nav: "Personal Accident Cover",
    icon: "shield",
    title: "Personal Accident Protection",
    short: "Cover for hospitalisation, disability and recovery after an accident.",
    badge: "Comprehensive shield",
    subtitle:
      "Life can change in a moment. Personal accident cover gives you immediate financial backup — cashless care at network hospitals and a high sum assured.",
    cover: "/media/photos/acc-1.webp",
    slides: [
      { src: "/media/photos/acc-1.webp", title: "Emergency trauma coverage", caption: "Protection when you need it most" },
      { src: "/media/photos/acc-2.webp", title: "Cashless network hospitals", caption: "Treatment without upfront payment" },
      { src: "/media/photos/acc-3.webp", title: "High sum assured protection", caption: "Support through recovery" },
    ],
    features: [
      { icon: "clock", title: "Instant coverage", body: "Protection activates quickly, with no waiting period for emergencies." },
      { icon: "bed", title: "Cashless network", body: "Trauma care at partner hospitals without paying upfront." },
      { icon: "shield", title: "High sum assured", body: "Covers hospitalisation, disability and the cost of recovery." },
    ],
    why: ["No waiting period for accidents", "Cashless treatment at partner hospitals", "Covers disability and recovery", "Peace of mind for your family"],
    steps: [
      { title: "Reach a network hospital", body: "Get treated without delay." },
      { title: "We coordinate cashless care", body: "Our team handles the paperwork." },
      { title: "Support through recovery", body: "Cover continues after discharge." },
    ],
    ctaTitle: "Ready to activate accident protection?",
  },
];

/** Non-care items that sit in the Services menu, as on the existing site. */
export const extraServices = [
  {
    slug: "certificate",
    href: "/services/certificate",
    nav: "Certification",
    icon: "award" as IconName,
    title: "Certificates & Registrations",
    short: "Our company registrations, recognitions and certifications.",
    cover: "/media/certificates/certificate2.webp",
  },
  {
    slug: "contact-us",
    href: "/services/contact-us",
    nav: "Contact Us",
    icon: "headset" as IconName,
    title: "Talk To Our Team",
    short: "Questions about plans, diagnostics or services? We're here to help.",
    cover: "/media/photos/contact-3.webp",
  },
];

export const allServiceLinks = [...services, ...extraServices];

export const certificates = [
  {
    title: "MSME Registration Certificate",
    issuer: "Ministry of MSME · Govt. of India",
    body: "Udyam Registration of Restore Health Services (OPC) Private Limited under the Ministry of MSME.",
    src: "/media/certificates/certificate1.webp",
    w: 1024,
    h: 1536,
  },
  {
    title: "ISO 9001:2015 Certificate",
    issuer: "Quality Management System",
    body: "Quality management system certification for online doctor consultation and healthcare services.",
    src: "/media/certificates/certificate3.webp",
    w: 1131,
    h: 1600,
  },
  {
    title: "Startup India Recognition",
    issuer: "DPIIT · Govt. of India",
    body: "Recognised under the Government of India's Startup India initiative.",
    src: "/media/certificates/certificate2.webp",
    w: 1600,
    h: 1130,
  },
];

/** `price: null` marks a custom plan — priced on request. */
/** `tier` tells apart plans that share a name (Floater 2A / 2B / 2C) and is shown as the top-right badge. */
export type Plan = { name: string; type: string; cover: string; who: string; price: number | null; tier?: string; featured?: boolean };

export const planLabel = (p: Plan) => (p.tier ? `${p.name} ${p.tier}` : p.name);

export const plans: Plan[] = [
  { name: "Individual", type: "Individual", cover: "1A", who: "1 Adult", price: 30000 },
  { name: "Floater", tier: "2A", type: "Floater", cover: "2A", who: "2 Adults", price: 50000 },
  { name: "Floater", tier: "2B", type: "Floater", cover: "2A", who: "2 Adults", price: 75000 },
  { name: "Floater", tier: "2C", type: "Floater", cover: "2A + 2C", who: "2 Adults + 2 Children", price: 100000 },
  { name: "Exec Floater", type: "Executive", cover: "2A + 2C", who: "2 Adults + 2 Children", price: 120000, featured: true },
  { name: "Custom", type: "Custom", cover: "Any", who: "Your choice", price: null },
];

export const planPerks = ["Doctor consultations", "Discounted lab tests", "Cashless treatment network", "24/7 care support"];

export const beforeAfter = [
  {
    icon: "clock" as IconName,
    before: { title: "Weeks of waiting", body: "Endless hold music and phone tag, only to get an appointment weeks away." },
    after: { title: "Instant booking", body: "Book a consultation online in minutes — no queues, no waiting on hold." },
  },
  {
    icon: "heart" as IconName,
    before: { title: "Scattered records", body: "Reports and prescriptions spread across clinics, apps and paper files." },
    after: { title: "Unified health profile", body: "Every consultation, lab report and prescription in one place." },
  },
  {
    icon: "shield" as IconName,
    before: { title: "Surprise billing", body: "Discovering the real cost of care weeks later on a confusing statement." },
    after: { title: "Transparent pricing", body: "Clear, upfront pricing before you confirm anything." },
  },
  {
    icon: "activity" as IconName,
    before: { title: "Impersonal care", body: "Rushed visits where you feel like just another appointment slot." },
    after: { title: "Dedicated attention", body: "Unhurried consultations and a care coordinator who knows you." },
  },
];

export const whyChoose = [
  { icon: "shield" as IconName, title: "Trusted care", body: "Reliable healthcare" },
  { icon: "activity" as IconName, title: "Smart health", body: "Digital-first care" },
  { icon: "users" as IconName, title: "Wide network", body: "10,000+ providers" },
];

/** Comparison table — RESTORE vs traditional healthcare. */
export const comparison: { label: string; restore: Avail; traditional: Avail }[] = [
  { label: "Nationwide network (10,000+ providers)", restore: "yes", traditional: "no" },
  { label: "Real-time claims processing", restore: "yes", traditional: "no" },
  { label: "Digital onboarding in under 24 hours", restore: "yes", traditional: "no" },
  { label: "AI-driven health analytics", restore: "yes", traditional: "no" },
  { label: "Preventive care programmes", restore: "yes", traditional: "partial" },
  { label: "24/7 digital & care support", restore: "yes", traditional: "no" },
  { label: "Affordable pricing for SMBs", restore: "yes", traditional: "no" },
  { label: "HR system integration", restore: "yes", traditional: "no" },
];
export type Avail = "yes" | "partial" | "no";

export const partners: { name: string; kind: string; logo?: string; color?: string }[] = [
  { name: "Care Health Insurance", kind: "Insurance", logo: "/media/partners/care.svg" },
  { name: "HealthAssure", kind: "Health benefits", logo: "/media/partners/healthassure.png" },
  { name: "Practo", kind: "Telemedicine", logo: "/media/partners/practo.svg" },
  { name: "Redcliffe Labs", kind: "Diagnostics", logo: "/media/partners/redcliffe.png" },
  { name: "Thyrocare", kind: "Diagnostics", logo: "/media/partners/thyrocare.png" },
  { name: "PillO", kind: "Pharmacy", color: "#0f766e" },
];

export const howItWorks = [
  { title: "Choose a plan", body: "Pick the membership that fits you or your family." },
  { title: "Get onboarded", body: "Digital onboarding, completed in under 24 hours." },
  { title: "Use your benefits", body: "Consult doctors, book tests, order medicines." },
  { title: "We support you", body: "A care coordinator helps 24/7 with claims and queries." },
];

export const faqs = [
  {
    q: "Is Restore Health Services genuine — who's behind it?",
    a: "Restore Health Services (OPC) Private Limited is a registered company — MSME registered, recognised by Startup India and ISO 9001:2015 certified. We're backed by healthcare professionals and a trusted nationwide network, with one goal: healthcare that is transparent, affordable and accessible, with no hidden agendas.",
  },
  {
    q: "How affordable is a membership, really?",
    a: "Members get doctor consultations, discounted lab tests and cashless treatment through our network. For most families the savings across the year cover the membership cost many times over.",
  },
  {
    q: "Will my whole family actually benefit?",
    a: "Yes. Family floater plans cover you, your spouse and children under one dashboard, with an individual health profile for every member.",
  },
  {
    q: "Is support available when I need it?",
    a: "Yes — digital and care support runs 24/7, and you're assigned a dedicated care coordinator, a real person who helps with emergencies, claims and everyday questions.",
  },
  {
    q: "Is my health data safe with Restore Health Services?",
    a: "Your medical records and personal information are protected with bank-level security.",
  },
];

export const about = {
  who: "Healthcare in India can feel fragmented — different apps, clinics, labs and insurers that never talk to each other. RESTORE is building a connected digital healthcare ecosystem where you can discover, access and manage the care you need, all in one place.",
  mission: [
    "Simplify healthcare discovery",
    "Connect people with trusted care",
    "Create a more convenient healthcare experience",
  ],
  vision:
    "We believe technology should bring people closer to care, not push them further away. Our vision is a connected healthcare ecosystem that serves every individual and family across India.",
  values: [
    { icon: "heart" as IconName, title: "Patient first", body: "Every experience starts with understanding the person behind the healthcare need." },
    { icon: "lock" as IconName, title: "Trust & security", body: "Transparency, privacy and responsible handling of everything you share with us." },
    { icon: "users" as IconName, title: "Connected care", body: "People, providers and services brought together on one platform." },
    { icon: "spark" as IconName, title: "Better experience", body: "Healthcare that is simpler, clearer and easier to access." },
  ],
  connect: [
    { icon: "video" as IconName, title: "Doctor consultation", href: "/services/online-doctor-consultation" },
    { icon: "flask" as IconName, title: "Diagnostics", href: "/services/blood-test" },
    { icon: "leaf" as IconName, title: "Wellness & preventive care", href: "/plans" },
    { icon: "headset" as IconName, title: "Health support", href: "/services/contact-us" },
  ],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Health Plans", href: "/plans" },
  { label: "Refund Policy", href: "/cancellation-and-refund-policy" },
];

/** Search index for the header search box. */
export const searchIndex = [
  ...services.map((s) => ({ label: s.title, hint: s.nav, href: s.href, keywords: `${s.nav} ${s.short} ${s.badge}` })),
  ...extraServices.map((s) => ({ label: s.title, hint: s.nav, href: s.href, keywords: `${s.nav} ${s.short}` })),
  { label: "Health plans & pricing", hint: "Plans", href: "/plans", keywords: "membership plan individual floater family executive price gst" },
  { label: "About Restore Health", hint: "Company", href: "/about", keywords: "about mission vision values company" },
  { label: "Cancellation & refund policy", hint: "Policy", href: "/cancellation-and-refund-policy", keywords: "refund cancel cancellation policy free-look free look period" },
  { label: "Privacy policy", hint: "Policy", href: "/privacy-policy", keywords: "privacy data" },
  { label: "Terms & conditions", hint: "Policy", href: "/terms-and-conditions", keywords: "terms conditions" },
  { label: "Raise a complaint", hint: "WhatsApp", href: company.complaint, keywords: "complaint issue problem grievance support" },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/* Plan details shown when a plan is opened from the plan cards. "—" = not included. */
export const planEligibility = { minAge: "18 Years", maxAge: "60 Years", validity: "1 Year" };

export const planBenefits: { title: string; icon: IconName; items: { label: string; value: string; strong?: boolean }[] }[] = [
  {
    title: "Health & Wellness Services",
    icon: "heart",
    items: [
      // values here are placeholders — the real credits come from `planValues` below
      { label: "Health Risk Assessment (Digital)", value: "—" },
      { label: "Tele GM Consultation (GP + SP)", value: "—" },
      { label: "CBC Test", value: "—" },
      { label: "CBC Report Review", value: "—" },
      { label: "Executive Centre Visit Health Check-up", value: "—" },
    ],
  },
  {
    title: "Discounts & Benefits",
    icon: "wallet",
    items: [
      { label: "Upto 40% Discount on Fitness Management Programme", value: "Yes" },
      { label: "Upto 30% Discount on Home Care Management (Nurse at Home)", value: "Yes" },
      { label: "Emergency Ambulance with upto 20% Discount", value: "Yes" },
      { label: "Upto 40% Discount on Tests and Scans", value: "Yes" },
      { label: "Upto 15% Discount on Medicines", value: "Yes" },
      { label: "10% Off on OPD Consultations", value: "Yes" },
    ],
  },
  {
    title: "Additional Services",
    icon: "spark",
    items: [
      { label: "Health Coach", value: "—" },
      { label: "Diabetologist / BDC", value: "—" },
      { label: "Disease Management", value: "—" },
      { label: "Tele Cardio Consultation", value: "—" },
      { label: "Exclusive Gold Membership", value: "Free" },
      { label: "Online Fitness and Zumba Session", value: "—" },
      { label: "Personal Accident Cover - 5 Lacs", value: "Yes", strong: true },
      { label: "Hospicash", value: "Yes", strong: true },
    ],
  },
];

export const planProtection: { title: string; icon: IconName; stats: { value: string; label: string }[]; body: string }[] = [
  {
    title: "Hospicash Benefit",
    icon: "bed",
    stats: [
      { value: "₹1,000", label: "per day of hospitalization" },
      { value: "20 days", label: "per policy year" },
      { value: "2×", label: "payout in ICU · up to 15 days" },
    ],
    body: "Covered Amount - INR 1000 per day hospitalization with maximum limit upto 20 days in a year with 1 day deductible per claim. Payout will be double in case of ICU hospitalization with maximum limit upto 15 days in a year with 1 day deductible per claim. Customers can avail this benefit only for 20 days in a policy year collectively for normal hospitalization and 15 days in a policy year collectively for ICU hospitalization.",
  },
  {
    title: "Personal Accident Cover - 5 Lacs",
    icon: "shield",
    stats: [
      { value: "₹5 Lacs", label: "sum covered" },
      { value: "Death", label: "accidental death covered" },
      { value: "Disability", label: "total disability covered" },
    ],
    body: "Inclusive of accidental death and total disability.",
  },
];

/** URL slug for a plan's own page, e.g. "floater-2a". Custom plans have no page. */
export const planSlug = (p: Plan) => planLabel(p).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const pricedPlans = plans.filter((p): p is Plan & { price: number } => p.price !== null);
export const findPlan = (slug: string) => pricedPlans.find((p) => planSlug(p) === slug);

/**
 * What each plan includes, scaled with the plan price. Keyed by plan slug, then by benefit label.
 * A number is a count of credits (0 = not included); a string is shown as is ("Yes", "Free", "—").
 * Benefits not listed for a plan keep the default value from `planBenefits`.
 */
const D = {
  fitness: "Upto 40% Discount on Fitness Management Programme",
  homeCare: "Upto 30% Discount on Home Care Management (Nurse at Home)",
  ambulance: "Emergency Ambulance with upto 20% Discount",
  tests: "Upto 40% Discount on Tests and Scans",
  medicines: "Upto 15% Discount on Medicines",
  opd: "10% Off on OPD Consultations",
};
const health = (hra: number, gm: number, cbc: number, exec: number) => ({
  "Health Risk Assessment (Digital)": hra,
  "Tele GM Consultation (GP + SP)": gm,
  "CBC Test": cbc,
  "CBC Report Review": cbc,
  "Executive Centre Visit Health Check-up": exec,
});
const extra = (coach: string, diab: number, disease: string, cardio: number, zumba: string) => ({
  "Health Coach": coach,
  "Diabetologist / BDC": diab,
  "Disease Management": disease,
  "Tele Cardio Consultation": cardio,
  "Online Fitness and Zumba Session": zumba,
});

export const planValues: Record<string, Record<string, number | string>> = {
  individual: {
    ...health(2, 1, 1, 0),
    [D.fitness]: "—",
    [D.homeCare]: "—",
    ...extra("—", 0, "—", 0, "—"),
  },
  "floater-2a": {
    ...health(3, 2, 2, 0),
    [D.fitness]: "—",
    ...extra("Yes", 0, "—", 0, "—"),
  },
  "floater-2b": {
    ...health(4, 4, 3, 1),
    ...extra("Yes", 0, "—", 1, "Yes"),
  },
  "floater-2c": {
    ...health(5, 6, 4, 1),
    ...extra("Yes", 1, "—", 2, "Yes"),
  },
  "exec-floater": {
    ...health(6, 8, 5, 2),
    ...extra("Yes", 2, "Yes", 3, "Yes"),
  },
};

/** The benefit groups for one plan, with that plan's own values filled in. */
export const planBenefitsFor = (p: Plan) => {
  const values = planValues[planSlug(p)] ?? {};
  return planBenefits.map((g) => ({
    ...g,
    items: g.items.map((it) => {
      const v = values[it.label];
      if (v === undefined) return it;
      if (typeof v === "string") return { ...it, value: v };
      return { ...it, value: v > 0 ? `${v} Credit${v > 1 ? "s" : ""}` : "—" };
    }),
  }));
};
