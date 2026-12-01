// Single source of truth for all site copy.
// Facts (services, prices, contact, registrations) are the company's;
// all wording on this site is newly written.

export const company = {
  name: "Restore Health Services",
  short: "RESTORE",
  legal: "Restore Health Services (OPC) Private Limited",
  gstin: "09AAQCR1885F1ZU",
  cin: "U86909UW2026OPC257013",
  phone: "+91 92054 56671",
  phoneHref: "tel:+919205456671",
  phone2: "+91 84485 07406",
  phone2Href: "tel:+918448507406",
  whatsapp: "https://wa.me/919205456671",
  helpline: "helpline@restorehealthservices.in",
  issuance: "issuance@restorehealthservices.in",
  support: "support@restorehealthservices.in",
  address: ["S-204, Second Floor, A-1", "Sector 59, Noida", "Uttar Pradesh 201301"],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=A-1+Sector+59+Noida+Uttar+Pradesh+201301",
  social: {
    linkedin: "https://www.linkedin.com/company/restore-health-services/",
    instagram: "https://www.instagram.com/p/Db7esDQGGXp/",
    facebook: "https://www.facebook.com/share/p/1BzYDGgYBp/",
  },
};

export const stats = [
  { value: 500, suffix: "+", label: "Doctors on the network" },
  { value: 400, suffix: "+", label: "Tests you can book from home" },
  { value: 100, suffix: "+", label: "Cities we reach" },
  { value: 98, suffix: "%", label: "Member satisfaction" },
];

export type ArtKind = "consult" | "diagnostics" | "pharmacy" | "hospicash" | "accident";

export type Service = {
  slug: string;
  href: string;
  index: string;
  name: string;
  headline: string;
  lede: string;
  intro: string;
  tag: string;
  art: ArtKind;
  points: { title: string; body: string }[];
  steps: string[];
  closer: string;
};

export const services: Service[] = [
  {
    slug: "consultation",
    href: "/services/consultation",
    index: "01",
    name: "Doctor on Call",
    headline: "A specialist, without the waiting room.",
    lede: "Video visits with verified doctors, any hour of the day.",
    intro:
      "Fever at midnight, a follow-up you keep postponing, a second opinion you need before Monday. Open a call and speak to a qualified doctor face to face — from wherever you are.",
    tag: "Round the clock",
    art: "consult",
    points: [
      { title: "Face to face, in HD", body: "Secure, high-definition video, so your doctor sees what you see." },
      { title: "20+ specialties", body: "General physicians to specialists, all within one membership." },
      { title: "Prescription on your phone", body: "A digital prescription lands the moment your call ends." },
    ],
    steps: ["Pick a specialty", "Join the video call", "Receive your e‑prescription"],
    closer: "Your next consultation is one tap away.",
  },
  {
    slug: "diagnostics",
    href: "/services/diagnostics",
    index: "02",
    name: "Diagnostics at Home",
    headline: "Lab‑grade testing. Zero queues.",
    lede: "Samples collected at your door, reports on your phone.",
    intro:
      "A trained phlebotomist comes to you at a time you choose. Your sample travels to an accredited partner lab, and a clear digital report follows within a day.",
    tag: "NABL‑accredited labs",
    art: "diagnostics",
    points: [
      { title: "Collected at home", body: "Hygienic, single-use kits and trained professionals at your doorstep." },
      { title: "Accredited labs", body: "Every sample is processed by NABL-accredited diagnostic partners." },
      { title: "Reports in 24 hours", body: "Results arrive digitally, stored safely in your health profile." },
    ],
    steps: ["Choose your tests", "Book a home visit", "Read your report online"],
    closer: "Know your numbers without leaving home.",
  },
  {
    slug: "pharmacy",
    href: "/services/pharmacy",
    index: "03",
    name: "Pharmacy to Door",
    headline: "Genuine medicine, delivered in hours.",
    lede: "Every order checked by a licensed pharmacist before it leaves.",
    intro:
      "Upload a prescription or reorder what you take regularly. A licensed pharmacist verifies the order, and it reaches you sealed, tracked and temperature-safe.",
    tag: "Pharmacist verified",
    art: "pharmacy",
    points: [
      { title: "Verified by a pharmacist", body: "No order ships until a licensed professional has checked it." },
      { title: "Same‑day delivery", body: "Track your parcel live from the pharmacy shelf to your door." },
      { title: "Sealed & traceable", body: "Sourced from accredited manufacturers, packed tamper-evident and discreet." },
    ],
    steps: ["Upload your prescription", "Pharmacist verifies", "Delivered to your door"],
    closer: "Never run out of what keeps you well.",
  },
  {
    slug: "hospicash",
    href: "/services/hospicash",
    index: "04",
    name: "Hospicash",
    headline: "A daily allowance while you recover.",
    lede: "Fixed cash for every day in hospital — whatever the bill says.",
    intro:
      "Hospital stays come with costs no policy lists: travel, meals, the family member who takes leave to be with you. Hospicash pays a fixed amount for each day you're admitted, so recovery stays the only thing on your mind.",
    tag: "Financial comfort",
    art: "hospicash",
    points: [
      { title: "Paid per day", body: "A fixed daily amount, independent of what the hospital charges." },
      { title: "More for ICU days", body: "A higher daily payout when intensive care is needed." },
      { title: "No bill hunting", body: "Claim with minimal documents — no pharmacy or canteen receipts." },
    ],
    steps: ["Get admitted", "Share your discharge summary", "Receive your daily payout"],
    closer: "Let us handle the small costs of a big moment.",
  },
  {
    slug: "accident-cover",
    href: "/services/accident-cover",
    index: "05",
    name: "Accident Cover",
    headline: "Backup for the moments you can't plan.",
    lede: "Protection for hospitalisation, disability and recovery.",
    intro:
      "An accident changes a day in seconds. Personal accident cover steps in immediately — cashless care at network hospitals and a strong sum assured for what comes after.",
    tag: "Comprehensive shield",
    art: "accident",
    points: [
      { title: "Active immediately", body: "No waiting period when an emergency happens." },
      { title: "Cashless hospitals", body: "Trauma care at network hospitals without paying up front." },
      { title: "High sum assured", body: "Support across hospitalisation, disability and rehabilitation." },
    ],
    steps: ["Reach a network hospital", "We coordinate cashless care", "Support continues through recovery"],
    closer: "Peace of mind, before you need it.",
  },
];

export const certificates = [
  {
    code: "MSME",
    title: "Udyam Registration",
    body: "Registered as a micro, small & medium enterprise with the Government of India.",
    src: "/media/certificates/certificate1.webp",
  },
  {
    code: "ISO",
    title: "ISO 9001:2015",
    body: "Certified quality management for online consultation and healthcare services.",
    src: "/media/certificates/certificate3.webp",
  },
  {
    code: "DPIIT",
    title: "Startup India",
    body: "Recognised under the Government of India's Startup India programme.",
    src: "/media/certificates/certificate2.webp",
  },
];

export type Plan = {
  name: string;
  cover: string;
  who: string;
  price: number;
  note: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  { name: "Individual", cover: "1A", who: "One adult", price: 10000, note: "For you, on your own terms." },
  { name: "Floater 20", cover: "2A", who: "Two adults", price: 20000, note: "Shared care for a couple." },
  { name: "Floater 30", cover: "2A", who: "Two adults", price: 30000, note: "Expanded care for a couple." },
  { name: "Family Floater", cover: "2A + 2C", who: "Two adults, two children", price: 50000, note: "The whole household, one plan." },
  { name: "Executive Floater", cover: "2A + 2C", who: "Two adults, two children", price: 100000, note: "Our most complete membership.", featured: true },
];

export const shifts = [
  { from: "Waiting weeks for an appointment", to: "Booking in minutes" },
  { from: "Reports in five different apps", to: "One profile for the family" },
  { from: "Bills you didn't see coming", to: "Prices stated up front" },
  { from: "A different voice every call", to: "A coordinator who knows you" },
];

export const membership = [
  "10,000+ providers across the country",
  "Claims processed in real time",
  "Onboarding done digitally within 24 hours",
  "Health insights powered by analytics",
  "Preventive care programmes",
  "Support available 24/7",
  "Pricing that works for small businesses",
  "Integrates with HR systems",
];

export const partners = [
  "Care Health Insurance",
  "Practo",
  "Thyrocare",
  "Redcliffe Labs",
  "Health Assure",
  "PillO",
];

export const faqs = [
  {
    q: "Who runs Restore Health Services?",
    a: "We're Restore Health Services (OPC) Private Limited, based in Noida — MSME registered, recognised by Startup India and ISO 9001:2015 certified. Our care is delivered with established partners in insurance, diagnostics and telemedicine.",
  },
  {
    q: "Does a membership actually pay for itself?",
    a: "For most members, yes. Consultations, discounted diagnostics and cashless treatment through the network typically add up to well beyond the annual fee.",
  },
  {
    q: "Can I add my family?",
    a: "Floater plans cover two adults, and family plans add two children. Everyone gets their own health profile, managed from one place.",
  },
  {
    q: "What if I need help at 2 a.m.?",
    a: "Support runs 24/7, and every member is assigned a care coordinator for bookings, claims and anything in between.",
  },
  {
    q: "How is my medical data protected?",
    a: "Records and personal details are stored with bank-grade security and handled only for the purpose of your care.",
  },
  {
    q: "Can I cancel after the plan is issued?",
    a: "No. Once a plan is issued the fee is passed to our service partners, so it can't be cancelled or refunded. Please talk to us before you buy — we're happy to help you choose.",
  },
];

export const values = [
  { title: "People before process", body: "We start with the person, then design the paperwork around them — never the other way round." },
  { title: "Earned trust", body: "Clear pricing, careful handling of data and straight answers when you ask." },
  { title: "One connected journey", body: "Doctors, labs, pharmacies and cover, joined up so you never repeat your story." },
  { title: "Effortless by design", body: "If something takes more than a few taps, we haven't finished building it." },
];

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Plans", href: "/plans" },
  { label: "About", href: "/about" },
  { label: "Credentials", href: "/credentials" },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
