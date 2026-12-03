import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroCanvas from "@/components/three/HeroCanvas";
import SlideObjects, { type SlideObject } from "@/components/three/SlideObjects";
import AppBanner from "@/components/AppBanner";
import Carousel from "@/components/ui/Carousel";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import {
  BeforeAfter,
  CTABanner,
  FAQ,
  Highlights,
  Partners,
  PlanCards,
  SectionHeading,
  ServiceCards,
  ServiceTiles,
  StatsBar,
  Steps,
  WhyChoose,
} from "@/components/sections";

type FloatChip = { icon: "users" | "heart" | "video" | "file" | "shield" | "clock"; title: string; sub: string };

/**
 * Photo slide whose entrance replays every time it becomes the active slide:
 * Ken Burns zoom, a light sweep, staggered text rise, floating 3D objects and two glass chips.
 * The animations are driven from globals.css off the carousel's aria-hidden="false".
 */
function PhotoSlide({
  src,
  alt,
  eyebrow,
  title,
  body,
  cta,
  href,
  chips,
  objects,
}: {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  chips: [FloatChip, FloatChip];
  objects: SlideObject[];
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-brand-900">
      <div className="slide-kenburns absolute inset-0">
        <Image src={src} alt={alt} fill sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/55 to-transparent" />
      <div aria-hidden className="slide-sweep pointer-events-none absolute inset-0" />
      {/* soft gold glow the 3D objects float in front of */}
      <div aria-hidden className="pointer-events-none absolute top-1/2 right-[8%] hidden h-72 w-72 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl md:block" />
      <SlideObjects items={objects} className="hidden md:block" />

      <div className="relative flex h-full max-w-lg flex-col justify-center p-7 pb-20 text-white sm:pb-7 md:p-12 lg:px-10 lg:py-8">
        <p className="slide-rise flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-gold uppercase" style={{ "--d": "0.15s" } as CSSProperties}>
          <span className="slide-line h-px w-8 bg-gold/70" />
          {eyebrow}
        </p>
        <h2 className="slide-rise mt-3 text-3xl leading-tight font-extrabold md:text-[2.6rem] lg:text-[2.3rem]" style={{ "--d": "0.3s" } as CSSProperties}>
          {title}
        </h2>
        <p className="slide-rise mt-3 text-white/85 md:text-lg lg:text-base" style={{ "--d": "0.45s" } as CSSProperties}>
          {body}
        </p>
        <div className="slide-rise mt-6 lg:mt-5" style={{ "--d": "0.6s" } as CSSProperties}>
          <Button href={href} variant="gold">
            {cta}
          </Button>
        </div>
      </div>

      {/* floating glass chips — same look as the 3D brand slide */}
      {chips.map((c, k) => (
        <div
          key={c.title}
          aria-hidden
          className={`slide-pop pointer-events-none absolute hidden xl:block ${k === 0 ? "top-8 right-6" : "right-8 bottom-24"}`}
          style={{ "--d": k === 0 ? "0.75s" : "0.95s" } as CSSProperties}
        >
          <div className={`care-float flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-3 text-white shadow-xl backdrop-blur-md ${k ? "care-float-delayed" : ""}`}>
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${k ? "bg-brand/70 text-white" : "bg-white/15 text-gold"}`}>
              <Icon name={c.icon} className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold">
              {c.title}
              <br />
              <span className="font-normal text-white/70">{c.sub}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function PromoCard({ src, title, body, href }: { src: string; title: string; body: string; href: string }) {
  return (
    <Link href={href} className="depth-card group relative block h-full min-h-44 overflow-hidden rounded-[1.25rem]">
      <Image src={src} alt="" fill data-parallax sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
        <div>
          <h3 className="text-lg font-extrabold">{title}</h3>
          <p className="text-sm text-white/80">{body}</p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-gold group-hover:text-brand-900">
          <Icon name="arrow-up-right" className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="pt-5 pb-10 md:pt-6">
        <div className="container-x grid gap-4 lg:grid-cols-12">
          <Carousel label="Highlights" className="h-[35rem] overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-lift)] sm:h-[30rem] md:h-[32rem] lg:col-span-8 lg:h-[24rem] xl:h-[25rem]" interval={11000}>
            {/* Slide 1 — 3D brand slide */}
            <div className="relative h-full w-full overflow-hidden bg-brand-900">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_80%_at_80%_40%,#1b6a40_0%,#0e3a22_45%,#0a2b19_80%)]" />
              <HeroCanvas layout="side" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand-900/85 via-brand-900/40 to-transparent md:via-transparent" />
              <div className="pointer-events-none relative flex h-full max-w-xl flex-col justify-center p-7 pb-20 text-white sm:pb-7 md:p-12 lg:px-10 lg:py-8">
                <div className="pointer-events-auto">
                  <p data-hero-enter className="flex items-center gap-3 text-sm text-white/70">
                    <span className="h-px w-8 bg-gold/70" />
                    Healthcare memberships for families across India
                  </p>
                  <h1 data-hero-enter className="mt-5 text-4xl leading-[1.05] font-extrabold md:text-[3.4rem] lg:mt-3 lg:text-[2.6rem] xl:text-[2.8rem]">
                    Healthier today.
                    <br />
                    <span className="text-gold">Stronger tomorrow.</span>
                  </h1>
                  <p data-hero-enter className="mt-4 max-w-md text-white/80 md:text-lg lg:mt-3 lg:text-base">
                    Expert doctors, home diagnostics, medicines and financial cover — personalised support for you and your family.
                  </p>
                  <div data-hero-enter className="mt-7 flex flex-wrap gap-3 lg:mt-5">
                    <Button href="/plans" variant="gold">
                      Explore health plans
                    </Button>
                    <Button href="/services/contact-us" variant="ghost-white" icon="none">
                      Talk to our team
                    </Button>
                  </div>
                </div>
              </div>
              <div aria-hidden className="pointer-events-none absolute top-8 right-6 hidden xl:block">
                <div className="care-float flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-3 text-white shadow-xl backdrop-blur-md">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-gold"><Icon name="heart" className="h-5 w-5" /></span>
                  <span className="text-xs font-semibold">Your family.<br /><span className="font-normal text-white/70">Connected care.</span></span>
                </div>
              </div>
              <div aria-hidden className="pointer-events-none absolute right-8 bottom-28 hidden xl:block">
                <div className="care-float care-float-delayed flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-3 text-white shadow-xl backdrop-blur-md">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/70 text-white"><Icon name="shield" className="h-5 w-5" /></span>
                  <span className="text-xs font-semibold">Care that stays<br /><span className="font-normal text-white/70">by your side.</span></span>
                </div>
              </div>
            </div>

            <PhotoSlide
              src="/media/photos/hero-family.webp"
              alt="A father with his two young children"
              eyebrow="Family floater plans"
              title="One membership for the whole family"
              body="Cover two adults and two children under a single plan, with a health profile for each member."
              cta="View family plans"
              href="/plans"
              chips={[
                { icon: "users", title: "2 Adults + 2 Children", sub: "One single plan." },
                { icon: "heart", title: "A health profile", sub: "for every member." },
              ]}
              objects={[
                { model: "heart", x: 0.4, y: 0.08, size: 0.8 },
                { model: "medal", x: 0.16, y: 0.36, size: 0.55 },
                { model: "shield", x: 0.12, y: -0.2, size: 0.5 },
              ]}
            />
            <PhotoSlide
              src="/media/photos/hero-doctor.webp"
              alt="A doctor in a white coat with a stethoscope"
              eyebrow="24/7 virtual access"
              title="Specialist support, any time"
              body="Video consultations with verified doctors across 20+ specialties — with your e‑prescription in minutes."
              cta="Consult a doctor"
              href="/services/online-doctor-consultation"
              chips={[
                { icon: "video", title: "20+ specialties", sub: "Video consults 24/7." },
                { icon: "file", title: "e-Prescription", sub: "in minutes." },
              ]}
              objects={[
                { model: "stethoscope", x: 0.4, y: 0.08, size: 0.8 },
                { model: "capsule", x: 0.17, y: 0.36, size: 0.5 },
                { model: "tube", x: 0.12, y: -0.2, size: 0.5 },
              ]}
            />
          </Carousel>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <PromoCard src="/media/photos/diag-2.webp" title="Blood tests at home" body="NABL labs · reports in 24 hours" href="/services/blood-test" />
            <PromoCard src="/media/photos/pharma-1.webp" title="Medicines delivered" body="Genuine, pharmacist-verified" href="/services/online-medicine" />
          </div>
        </div>

        <div className="container-x mt-6">
          <ServiceTiles />
        </div>

        {/* ---------- Partners — under the service tiles ---------- */}
        <div className="mt-12 md:mt-16">
          <div className="container-x">
            <SectionHeading
              center
              eyebrow="A connected care network"
              icon="users"
              title="Our partner companies"
              lede="Bringing healthcare services together through a trusted network of partners."
            />
          </div>
          <Partners />
        </div>
      </section>

      {/* ---------- Trust ---------- */}
      <section className="pb-16">
        <div className="container-x space-y-4">
          <Highlights />
          <StatsBar />
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our services"
            icon="heart"
            title="Healthcare, all in one journey."
            lede="RESTORE is designed around your complete healthcare journey — not a set of disconnected services."
            action={
              <Button href="/services/contact-us" variant="outline" size="md" icon="none">
                Contact us ↗
              </Button>
            }
          />
          <ServiceCards />
        </div>
      </section>

      {/* ---------- Plans ---------- */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Annual membership plans"
            icon="award"
            title="Comprehensive health & wellness plans"
            lede="Choose a package to see its complete health, wellness and protection benefits."
          />
          <PlanCards />
        </div>
      </section>

      {/* ---------- Before / after ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Before & after RESTORE"
            icon="activity"
            title="Healthcare is hard. It shouldn't be."
            lede="You don't wake up wanting healthcare — you wake up wanting peace of mind. Here's the gap between how care usually feels and how RESTORE changes it."
          />
          <BeforeAfter />
        </div>
      </section>

      {/* ---------- Why choose + compare ---------- */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Clear advantage"
            icon="shield"
            title="Why people choose Restore Health Services"
            lede="A smarter, simpler approach to healthcare — more value, better support and a seamless digital experience."
          />
          <WhyChoose />
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Simple process" icon="clock" title="How RESTORE works" />
          <Steps />
        </div>
      </section>

      {/* ---------- App download ---------- */}
      <section>
        <AppBanner />
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <FAQ />
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <CTABanner />
        </div>
      </section>
    </>
  );
}
