import Image from "next/image";
import type { Metadata } from "next";
import { company, services } from "@/lib/content";
import Carousel from "./ui/Carousel";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import { Reveal } from "./ui/motion";
import {
  Breadcrumb,
  CTABanner,
  Eyebrow,
  IconBadge,
  RatingBadge,
  RefundNotice,
  SectionHeading,
  ServiceCards,
  Steps,
} from "./sections";

export function serviceMetadata(slug: string): Metadata {
  const s = services.find((x) => x.slug === slug)!;
  return { title: s.title, description: s.subtitle };
}

export default function ServicePage({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug)!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div aria-hidden className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-10 py-10 md:py-14 lg:grid-cols-2">
          <div>
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.nav }]} />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <RatingBadge />
              <Eyebrow icon={s.icon}>{s.badge}</Eyebrow>
            </div>
            <h1 className="mt-5 text-4xl font-extrabold text-fg md:text-5xl md:leading-[1.08]">{s.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{s.subtitle}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={company.whatsapp} variant="whatsapp" icon="whatsapp">
                Chat With Us On WhatsApp
              </Button>
              <Button href="/services" variant="outline">
                Explore All Services
              </Button>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {s.features.map((f) => (
                <li key={f.title} className="flex items-center gap-2 text-sm font-semibold text-fg">
                  <Icon name="check" className="h-4 w-4 shrink-0 text-leaf" strokeWidth={2.6} />
                  {f.title}
                </li>
              ))}
            </ul>
          </div>

          <Carousel label={`${s.nav} highlights`} className="aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-lift)]">
            {s.slides.map((sl, i) => (
              <div key={sl.src} className="relative h-full w-full">
                <Image
                  src={sl.src}
                  alt={sl.title}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 max-w-[85%] p-5 pb-16 text-white sm:max-w-[60%] sm:p-6 sm:pb-20">
                  <p className="text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">{sl.caption}</p>
                  <p className="mt-1 text-lg leading-snug font-extrabold sm:text-xl md:text-2xl">{sl.title}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Key features */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Key service features" icon="spark" title={`What you get with ${s.nav}`} />
          <div className="grid gap-5 md:grid-cols-3">
            {s.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} className="card p-6 transition-transform duration-300 hover:-translate-y-1">
                <IconBadge name={f.icon} className="h-12 w-12" />
                <h3 className="mt-5 text-lg font-bold text-fg">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose + trusted ally */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src={s.slides[1].src} alt={s.slides[1].title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-surface/95 p-3 pr-5 shadow-lg backdrop-blur">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold-600 dark:text-gold">
                <Icon name="star" className="h-5 w-5 fill-current" strokeWidth={1} />
              </span>
              <div>
                <p className="text-lg leading-none font-extrabold text-fg">4.9 / 5</p>
                <p className="text-xs text-muted">Rated service</p>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <Eyebrow icon="shield">Why choose this service?</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold text-fg md:text-4xl">Your trusted health ally</h2>
              <p className="mt-4 leading-relaxed text-muted">
                RESTORE brings verified partners, transparent pricing and real human support together — so you get dependable care
                without the usual runaround.
              </p>
            </Reveal>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.why.map((w, i) => (
                <Reveal as="li" key={w} delay={i * 60} className="flex items-start gap-3 rounded-xl border border-line bg-bg p-4 text-sm font-semibold text-fg">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {w}
                </Reveal>
              ))}
            </ul>
            <Reveal delay={200} className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                ["24/7", "Care support"],
                ["500+", "Expert doctors"],
                ["100+", "Cities"],
              ].map(([k, v]) => (
                <div key={v} className="rounded-xl bg-brand/[0.07] p-4 dark:bg-brand/20">
                  <p className="text-xl font-extrabold text-brand dark:text-gold">{k}</p>
                  <p className="text-xs text-muted">{v}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" icon="clock" title="Three simple steps" />
          <Steps items={s.steps} />
        </div>
      </section>

      {/* CTA + refund */}
      <section className="pb-16 md:pb-20">
        <div className="container-x space-y-6">
          <CTABanner
            eyebrow={s.badge}
            title={s.ctaTitle}
            body="Join thousands of satisfied members across the country who trust Restore Health Services every day."
            primary={{ label: "Explore All Services", href: "/services" }}
            whatsapp
          />
          <RefundNotice />
        </div>
      </section>

      {/* Other services */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Explore more" icon="heart" title="Other services" />
          <ServiceCards exclude={s.slug} />
        </div>
      </section>
    </>
  );
}
