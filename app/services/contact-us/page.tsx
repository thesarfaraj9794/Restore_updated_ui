import Image from "next/image";
import type { Metadata } from "next";
import { company } from "@/lib/content";
import ContactForm from "@/components/ContactForm";
import Carousel from "@/components/ui/Carousel";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import { Breadcrumb, CTABanner, Eyebrow, IconBadge, RatingBadge, SectionHeading } from "@/components/sections";

export const metadata: Metadata = {
  title: "Talk To Our Team",
  description: "Questions about health plans, diagnostics or services? Contact the Restore Health Services team by phone, WhatsApp or email.",
};

const slides = [
  { src: "/media/photos/contact-1.webp", title: "24/7 dedicated care team", caption: "Speak directly with health advisors" },
  { src: "/media/photos/contact-3.webp", title: "Personalised health support", caption: "Guidance tailored to your family" },
  { src: "/media/photos/contact-2.webp", title: "Fast WhatsApp assistance", caption: "Quick answers on chat" },
];

const contacts = [
  { title: "Contact 1 · Helpline", email: company.helpline, phone: company.phone, phoneHref: company.phoneHref },
  { title: "Contact 2 · Plan issuance", email: company.issuance, phone: company.phone2, phoneHref: company.phone2Href },
];

const features = [
  { icon: "headset" as const, title: "Talk to our team", body: "Real people who understand healthcare — not bots." },
  { icon: "clock" as const, title: "Quick response", body: "We respond as fast as possible, on the channel you prefer." },
  { icon: "lock" as const, title: "Secure & private", body: "Your details are handled confidentially." },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div aria-hidden className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-10 py-10 md:py-14 lg:grid-cols-2">
          <div>
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Contact Us" }]} />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <RatingBadge />
              <Eyebrow icon="headset">Get in touch</Eyebrow>
            </div>
            <h1 className="mt-5 text-4xl font-extrabold text-fg md:text-5xl md:leading-[1.08]">Let&apos;s talk about your health</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Questions about our health plans, diagnostics or services? Our healthcare team is here with the right information and
              support.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={company.whatsapp} variant="whatsapp" icon="whatsapp">
                Connect on WhatsApp
              </Button>
              <Button href={company.phoneHref} variant="outline" icon="phone">
                {company.phone}
              </Button>
            </div>
          </div>
          <Carousel label="Support highlights" className="aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-lift)]">
            {slides.map((sl, i) => (
              <div key={sl.src} className="relative h-full w-full">
                <Image src={sl.src} alt={sl.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" loading={i === 0 ? "eager" : "lazy"} />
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

      <section className="py-16 md:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {contacts.map((c, i) => (
              <Reveal key={c.title} delay={i * 80} className="card p-6">
                <p className="text-xs font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">{c.title}</p>
                <a href={`mailto:${c.email}`} className="mt-4 flex items-center gap-3 break-all text-fg hover:text-brand dark:hover:text-gold">
                  <IconBadge name="mail" className="h-10 w-10" />
                  <span className="font-semibold">{c.email}</span>
                </a>
                <a href={c.phoneHref} className="mt-3 flex items-center gap-3 text-fg hover:text-brand dark:hover:text-gold">
                  <IconBadge name="phone" className="h-10 w-10" />
                  <span className="font-semibold">{c.phone}</span>
                </a>
              </Reveal>
            ))}
            <Reveal delay={160} className="card p-6">
              <p className="text-xs font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">Office</p>
              <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex gap-3 text-fg hover:text-brand dark:hover:text-gold">
                <IconBadge name="pin" className="h-10 w-10" />
                <span className="text-sm leading-relaxed font-medium">
                  {company.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  <span className="mt-2 inline-flex items-center gap-1 font-semibold text-brand dark:text-gold">
                    Open in Google Maps <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                  </span>
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={100} className="card p-6 md:p-8 lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-fg md:text-3xl">How can we assist your health today?</h2>
            <p className="mt-2 mb-7 text-sm text-muted">Fill in your query below. Submitting connects you directly to our healthcare team via email.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Key service features" icon="spark" title="Why choose Restore Health support?" />
          <div className="grid gap-5 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} className="card p-6">
                <IconBadge name={f.icon} className="h-12 w-12" />
                <h3 className="mt-5 text-lg font-bold text-fg">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-x">
          <CTABanner
            eyebrow="Personal guidance"
            title="Need guidance on your health plan?"
            body="Reach out to our specialist advisors and let us tailor the right healthcare plan for you."
            primary={{ label: "Explore All Services", href: "/services" }}
            whatsapp
          />
        </div>
      </section>
    </>
  );
}
