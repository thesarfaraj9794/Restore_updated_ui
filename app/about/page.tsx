import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { about } from "@/lib/content";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import { CTABanner, Eyebrow, IconBadge, PageHero, SectionHeading, StatsBar } from "@/components/sections";

export const metadata: Metadata = {
  title: "About Us",
  description: "RestoreHealth is building a simpler, connected way for people in India to access healthcare.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="About RestoreHealth"
        title="Healthcare that puts people first."
        lede="RestoreHealth is built to make healthcare simpler, more connected and easier to navigate."
        image="/media/photos/about-1.webp"
      />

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
              <Reveal key={v.title} delay={i * 70} className="card p-6">
                <IconBadge name={v.icon} className="h-12 w-12" />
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
