import Image from "next/image";
import Link from "next/link";
import { inr } from "@/lib/content";
import MembershipCard from "./MembershipCard";
import HeroCanvas from "./three/HeroCanvas";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import Kicker from "./ui/Kicker";
import RotatingWords from "./ui/RotatingWords";
import FillViewport from "./ui/FillViewport";

const registrations = [
  ["ISO 9001:2015", "Certified"],
  ["MSME", "Registered"],
  ["Startup India", "Recognised"],
] as const;

/** Full-bleed home hero: rotating headline on the left, the 3D helix and a Restore membership card on the right. */
export default function HomeHero() {
  return (
    <FillViewport className="relative overflow-hidden bg-brand-900 text-white">
      {/* backdrop */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_90%_at_78%_45%,#1b6a40_0%,#0e3a22_50%,#0a2b19_85%)]" />
      <div aria-hidden className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <HeroCanvas layout="side" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/40 to-transparent lg:via-transparent" />

      <div className="container-x pointer-events-none relative grid flex-1 content-center items-center gap-10 py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:py-16">
        {/* copy */}
        <div className="pointer-events-auto max-w-2xl">
          <div data-hero-enter>
            <Kicker>Annual plans from {inr(30000)} · Noida, India</Kicker>
          </div>
          <h1 data-hero-enter className="mt-6 text-[2.6rem] leading-[1.04] font-extrabold sm:text-5xl lg:text-[3.6rem]">
            Your family&apos;s health,
            <br />
            <RotatingWords
              className="text-gold"
              words={["doctors on call.", "tests at home.", "medicines delivered.", "covered all year."]}
            />
          </h1>
          <p data-hero-enter className="mt-5 max-w-lg text-white/75 md:text-lg">
            Expert doctors, home diagnostics, medicines and financial cover — one membership, personalised support for every member.
          </p>
          <div data-hero-enter className="mt-8 flex flex-wrap gap-3">
            <Button href="/plans" variant="gold">
              Explore health plans
            </Button>
            <Button href="/services/contact-us" variant="ghost-white" icon="none">
              Talk to our team
            </Button>
          </div>

          {/* registrations — real, verifiable credentials instead of generic social proof */}
          <dl data-hero-enter className="mt-10 grid max-w-lg grid-cols-3 border-t border-white/15 pt-5">
            {registrations.map(([title, sub], i) => (
              <div key={title} className={i ? "border-l border-white/15 pl-4" : ""}>
                <dt className="text-sm font-bold">{title}</dt>
                <dd className="text-xs text-white/60">{sub}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* membership card + one service fact, floating over the helix */}
        <div className="pointer-events-auto relative hidden h-[26rem] lg:block">
          <div className="absolute top-6 -right-4 [perspective:1200px] xl:-right-14">
            <div className="care-float">
              <MembershipCard />
            </div>
          </div>

          <div className="absolute bottom-6 left-0">
            <div className="care-float care-float-delayed">
              <Link
                href="/services/blood-test"
                className="flex items-center gap-3 rounded-2xl bg-white py-3 pr-4 pl-3 text-[#10241a] shadow-2xl transition-transform hover:-translate-y-0.5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                  <Icon name="flask" className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold">Blood test at home</span>
                  <span className="block text-xs text-[#5a6b61]">NABL labs · report in 24 hours</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </FillViewport>
  );
}

/** "Popular right now" — four large photo cards under the service dock. */
export function FeaturedCards() {
  const cards = [
    { src: "/media/photos/hero-family.webp", tag: "Family floater", title: "One plan for the whole family", href: "/plans" },
    { src: "/media/photos/hero-doctor.webp", tag: "24/7 virtual", title: "Specialist doctors, any time", href: "/services/online-doctor-consultation" },
    { src: "/media/photos/diag-2.webp", tag: "NABL labs", title: "Blood tests at home", href: "/services/blood-test" },
    { src: "/media/photos/pharma-1.webp", tag: "Pharmacist-verified", title: "Medicines delivered", href: "/services/online-medicine" },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => (
        <Link key={c.href} href={c.href} className="group relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:aspect-[4/4.6]">
          <Image src={c.src} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-900/30 to-transparent" />
          <span className="absolute top-5 left-5 text-[0.68rem] font-semibold tracking-[0.2em] text-gold uppercase [text-shadow:0_1px_8px_rgb(0_0_0/0.5)]">
            {c.tag}
          </span>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
            <h3 className="text-xl leading-snug font-extrabold">{c.title}</h3>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-gold group-hover:text-brand-900">
              <Icon name="arrow-up-right" className="h-4.5 w-4.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
