import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { about } from "@/lib/content";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import { Breadcrumb, CTABanner, Eyebrow, IconBadge, RatingBadge, SectionHeading, StatsBar } from "@/components/sections";
import SlideObjects from "@/components/three/SlideObjects";

export const metadata: Metadata = {
  title: "About Us",
  description: "RestoreHealth is building a simpler, connected way for people in India to access healthcare.",
};

export default function AboutPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div aria-hidden className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
        <div aria-hidden className="absolute -right-20 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-3xl" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(90deg,#000,transparent_60%)]"
        />

        <div className="container-x relative grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <RatingBadge />
              <Eyebrow icon="spark">About RestoreHealth</Eyebrow>
            </div>
            <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold text-fg md:text-[3.4rem]">
              Healthcare that puts{" "}
              <span className="relative whitespace-nowrap text-brand dark:text-gold">
                people first.
                <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-gold">
                  <path d="M2 10 C 80 2, 200 2, 298 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              RestoreHealth is built to make healthcare simpler, more connected and easier to navigate — doctors, diagnostics,
              medicines and financial cover for your whole family, in one place.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/plans" variant="gold">
                Explore health plans
              </Button>
              <Button href="/services/contact-us" variant="outline" icon="none">
                Talk to our team
              </Button>
            </div>

            {/* registrations */}
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
              {(
                [
                  ["award", "ISO 9001:2015", "Certified"],
                  ["shield", "MSME", "Registered"],
                  ["spark", "Startup India", "Recognised"],
                ] as const
              ).map(([icon, title, sub]) => (
                <li key={title} className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold-600 dark:text-gold">
                    <Icon name={icon} className="h-4.5 w-4.5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-bold text-fg">{title}</span>
                    <span className="block text-xs text-muted">{sub}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* photo collage */}
          <div className="relative mx-auto w-full max-w-xl pb-6 sm:pb-10 lg:pb-0">
            <div aria-hidden className="absolute -top-6 -right-6 h-40 w-40 rounded-full border-2 border-dashed border-gold/40" />
            <div aria-hidden className="absolute -bottom-4 left-10 hidden h-24 w-24 rounded-3xl bg-brand/10 sm:block" />
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] shadow-[var(--shadow-lift)] sm:ml-14">
              <Image src="/media/photos/about-1.webp" alt="A doctor caring for an elderly patient" fill loading="eager" sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/45 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 hidden w-[42%] overflow-hidden rounded-[1.5rem] border-4 border-surface shadow-[var(--shadow-lift)] sm:block">
              <div className="relative aspect-square">
                <Image src="/media/photos/consult-1.webp" alt="" fill sizes="20vw" className="object-cover" />
              </div>
            </div>

            {/* 3D accents */}
            <div aria-hidden className="pointer-events-none absolute -bottom-10 left-[42%] h-32 w-32 sm:-bottom-6 lg:-bottom-12">
              <SlideObjects items={[{ model: "heart", x: 0, y: 0, size: 2.2 }]} />
            </div>

            {/* floating stat chips */}
            <div className="absolute top-8 left-0 sm:left-2">
              <div className="care-float flex items-center gap-3 rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-[var(--shadow-lift)] backdrop-blur">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
                  <Icon name="users" className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-lg font-extrabold text-fg">500+</span>
                  <span className="block text-xs text-muted">Expert doctors</span>
                </span>
              </div>
            </div>
            <div className="absolute right-2 bottom-16 sm:-right-4 lg:bottom-10">
              <div className="care-float care-float-delayed flex items-center gap-3 rounded-2xl bg-brand-900 px-4 py-3 text-white shadow-[var(--shadow-lift)]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-brand-900">
                  <Icon name="pin" className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-lg font-extrabold">100+</span>
                  <span className="block text-xs text-white/70">Cities covered</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-16 md:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] lg:order-2">
            <Image src="/media/photos/consult-2.webp" alt="Doctors reviewing a patient's scans together" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal>
            <Eyebrow icon="users">Who we are</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-fg md:text-4xl">We are RestoreHealth, your healthcare companion.</h2>
            <p className="mt-5 leading-relaxed text-muted">{about.who}</p>
            <div className="mt-7">
              <Button href="/services/contact-us">Connect With Us</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x">
          <StatsBar />
        </div>
      </section>

      {/* Mission + vision */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="card overflow-hidden">
            <div className="relative aspect-[16/8]">
              <Image src="/media/photos/about-2.webp" alt="A healthcare professional" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_30%]" />
              <span className="absolute bottom-4 left-4 rounded-full bg-surface/95 px-4 py-2 text-xs font-bold text-fg shadow">
                Our focus: <span className="text-brand dark:text-gold">People. Care. Connection.</span>
              </span>
            </div>
            <div className="p-6 md:p-8">
              <Eyebrow icon="spark">Our mission</Eyebrow>
              <h2 className="mt-4 text-2xl font-extrabold text-fg md:text-3xl">Making healthcare easier to access.</h2>
              <p className="mt-3 text-muted">We simplify the healthcare journey through a technology-first experience.</p>
              <ul className="mt-5 space-y-3">
                {about.mission.map((m) => (
                  <li key={m} className="flex items-center gap-3 font-semibold text-fg">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100} className="relative flex flex-col justify-end overflow-hidden rounded-[1.25rem] bg-brand-700 p-6 text-white md:p-10">
            <div aria-hidden className="absolute -top-24 -right-24 h-80 w-80 rounded-full border border-gold/30" />
            <div aria-hidden className="absolute -top-8 -right-8 h-48 w-48 rounded-full border border-gold/20" />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
              <Icon name="leaf" className="h-6 w-6" />
            </span>
            <p className="relative mt-auto pt-24 text-[0.7rem] font-bold tracking-[0.16em] text-gold uppercase">Our vision</p>
            <h2 className="relative mt-3 text-3xl font-extrabold md:text-4xl">A healthier future, connected by technology.</h2>
            <p className="relative mt-4 leading-relaxed text-white/80">{about.vision}</p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Our values"
            icon="heart"
            title="What we stand for"
            lede="The principles behind how we think about healthcare, technology and the people we serve."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 70}
                className="group card relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[var(--shadow-lift)]"
              >
                <span aria-hidden className="absolute top-3 right-5 text-5xl leading-none font-extrabold text-brand/[0.06] dark:text-white/[0.05]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-gold transition-transform duration-500 group-hover:scale-x-100" />
                <IconBadge name={v.icon} className="h-12 w-12 transition-colors duration-300 group-hover:bg-brand group-hover:text-white" />
                <h3 className="mt-5 text-lg font-bold text-fg">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we connect */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="What we connect" icon="users" title="Healthcare, all in one journey." />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {about.connect.map((c, i) => (
              <Reveal key={c.title} delay={i * 70}>
                <Link href={c.href} className="group card flex h-full flex-col gap-4 p-6 transition-all hover:-translate-y-1 hover:border-brand/40">
                  <IconBadge name={c.icon} className="h-12 w-12 transition-colors group-hover:bg-brand group-hover:text-white" />
                  <span className="flex items-center justify-between gap-2 font-bold text-fg">
                    {c.title}
                    <Icon name="arrow-up-right" className="h-4 w-4 text-gold-600" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-x">
          <CTABanner />
        </div>
      </section>
    </>
  );
}
