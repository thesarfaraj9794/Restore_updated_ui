import Link from "next/link";
import type { ReactNode } from "react";
import {
  AccidentCoverArt,
  DoctorConsultArt,
  HospicashArt,
  LabTestArt,
  PharmacyArt,
  TeleConsultArt,
  VirtualConsultArt,
} from "./CareIllustrations";

type Item = { title: string; body: string; href: string; tint: string; border: string; art: ReactNode };

/* Soft tints from the logo palette: mint, leaf, gold cream, sage. */
const items: Item[] = [
  { title: "Virtual Consultation", body: "See a doctor over video without leaving home", href: "/services/online-doctor-consultation", tint: "from-[#eef7f1]", border: "border-[#d4e8da]", art: <VirtualConsultArt /> },
  { title: "Doorstep Pharmacy", body: "Medicines delivered home, upto 15% off for members", href: "/services/online-medicine", tint: "from-[#f3f8ea]", border: "border-[#dcebc8]", art: <PharmacyArt /> },
  { title: "Tele Consultation", body: "GP and specialist calls included in every plan", href: "/plans", tint: "from-[#fbf5e6]", border: "border-[#efe0b8]", art: <TeleConsultArt /> },
  { title: "Lab Tests", body: "Home sample collection, NABL certified labs", href: "/services/blood-test", tint: "from-[#eef7f1]", border: "border-[#d4e8da]", art: <LabTestArt /> },
  { title: "Doctor Consultation", body: "Connect with doctors for trusted medical guidance", href: "/services/online-doctor-consultation", tint: "from-[#f3f8ea]", border: "border-[#dcebc8]", art: <DoctorConsultArt /> },
  { title: "Hospicash", body: "Daily cash allowance during your hospital stay", href: "/services/hospicase", tint: "from-[#fbf5e6]", border: "border-[#efe0b8]", art: <HospicashArt /> },
  { title: "Accident Cover", body: "₹5 Lacs personal accident cover in every plan", href: "/services/personal-accident-covered", tint: "from-[#eef7f1]", border: "border-[#d4e8da]", art: <AccidentCoverArt /> },
];

function Card({ it, hidden }: { it: Item; hidden?: boolean }) {
  return (
    <Link
      href={it.href}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      className={`group/card mr-5 flex w-[22rem] shrink-0 items-center gap-4 rounded-2xl border bg-gradient-to-br ${it.tint} to-surface p-3 pr-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] sm:w-[26rem] dark:from-surface dark:border-line ${it.border}`}
    >
      <span className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/70 dark:bg-white/90">
        <svg viewBox="0 0 160 110" className="h-full w-full transition-transform duration-500 group-hover/card:scale-105" aria-hidden>
          {it.art}
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-lg leading-snug font-extrabold text-fg">{it.title}</span>
        <span className="mt-1 line-clamp-2 block text-sm leading-snug text-muted">{it.body}</span>
      </span>
    </Link>
  );
}

/** Illustrated care cards that scroll right → left in a loop; hover pauses it. */
export default function CareMarquee() {
  return (
    <div className="marquee relative overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="marquee-track flex w-max" style={{ ["--speed" as string]: "48s" }}>
        {items.map((it) => (
          <Card key={it.title} it={it} />
        ))}
        {/* duplicate set makes the loop seamless */}
        {items.map((it) => (
          <Card key={`dup-${it.title}`} it={it} hidden />
        ))}
      </div>
    </div>
  );
}
