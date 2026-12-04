import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/lib/content";
import ContactForm from "@/components/ContactForm";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import { Breadcrumb, CTABanner, Eyebrow, IconBadge, RatingBadge, SectionHeading } from "@/components/sections";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Restore Health Services — helpline, plan issuance, WhatsApp and email support, and our Noida office address.",
};

/** The company's contact channels, each with one clear action. */
const channels = [
  {
    icon: "headset" as const,
    kicker: "Helpline",
    title: "General enquiries",
    body: "Plans, benefits, diagnostics and services.",
    lines: [
      { icon: "phone" as const, label: company.phone, href: company.phoneHref },
      { icon: "mail" as const, label: company.helpline, href: `mailto:${company.helpline}` },
    ],
  },
  {
    icon: "file" as const,
    kicker: "Plan issuance",
    title: "Membership & issuance",
    body: "New memberships, renewals and plan documents.",
    lines: [
      { icon: "phone" as const, label: company.phone2, href: company.phone2Href },
      { icon: "mail" as const, label: company.issuance, href: `mailto:${company.issuance}` },
    ],
  },
  {
    icon: "shield" as const,
    kicker: "Support",
    title: "Member support",
    body: "Help with an existing membership or a claim.",
    lines: [{ icon: "mail" as const, label: company.support, href: `mailto:${company.support}` }],
  },
];

const features = [
  { icon: "headset" as const, title: "Talk to our team", body: "Real people who understand healthcare — not bots." },
  { icon: "clock" as const, title: "Quick response", body: "We respond as fast as possible, on the channel you prefer." },
  { icon: "lock" as const, title: "Secure & private", body: "Your details are handled confidentially." },
];

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent("A-1 Sector 59 Noida Uttar Pradesh 201301")}&output=embed`;

export default function ContactPage() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div aria-hidden className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
        <div aria-hidden className="absolute -right-32 -bottom-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Contact Us" }]} />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <RatingBadge />
              <Eyebrow icon="headset">Contact us</Eyebrow>
            </div>
            <h1 className="mt-5 text-4xl font-extrabold text-fg md:text-5xl md:leading-[1.08]">
              Get in touch with <span className="text-brand dark:text-gold">Restore Health</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Questions about a health plan, a membership you already hold, or our services? Reach the right team directly — by phone,
              WhatsApp or email.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={company.whatsapp} variant="whatsapp" icon="whatsapp">
                Chat on WhatsApp
              </Button>
              <Button href={company.phoneHref} variant="outline" icon="phone">
                {company.phone}
              </Button>
            </div>
          </div>

          {/* company contact panel */}
          <div className="relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(140deg,#17663d_0%,#0d4426_55%,#0a2b19_100%)] p-6 text-white shadow-[var(--shadow-lift)] md:p-8">
            <span aria-hidden className="absolute -top-20 -right-20 h-64 w-64 rounded-full border border-gold/20" />
            <span aria-hidden className="absolute -top-6 -right-6 h-36 w-36 rounded-full border border-gold/15" />
            <div className="relative flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <Image src="/media/logo-mark.png" alt="" width={26} height={32} />
              </span>
              <div>
                <p className="text-sm font-extrabold tracking-[0.18em] text-gold">RESTORE</p>
                <p className="text-xs text-white/65">{company.legal}</p>
              </div>
            </div>

            <ul className="relative mt-7 space-y-2.5">
              {[
                { icon: "phone" as const, k: "Helpline", v: company.phone, href: company.phoneHref },
                { icon: "phone" as const, k: "Plan issuance", v: company.phone2, href: company.phone2Href },
                { icon: "mail" as const, k: "Email", v: company.helpline, href: `mailto:${company.helpline}` },
              ].map((r) => (
                <li key={r.k}>
                  <a
                    href={r.href}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 transition-colors hover:border-gold/40 hover:bg-white/[0.09]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold text-brand-900">
                      <Icon name={r.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.6rem] font-bold tracking-[0.14em] text-white/55 uppercase">{r.k}</span>
                      <span className="block truncate font-bold">{r.v}</span>
                    </span>
                    <Icon name="arrow-up-right" className="h-4 w-4 text-white/40 transition-colors group-hover:text-gold" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-5 flex gap-3 border-t border-white/10 pt-5 text-sm text-white/75 hover:text-white"
            >
              <Icon name="pin" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
              <span>{company.address.join(", ")}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── Channels ───────────── */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Reach the right team" icon="users" title="Who would you like to talk to?" />
          <div className="grid gap-5 md:grid-cols-3">
            {channels.map((c, i) => (
              <Reveal key={c.kicker} delay={i * 80} className="card group flex flex-col p-6 transition-shadow hover:shadow-[var(--shadow-lift)]">
                <div className="flex items-center justify-between">
                  <IconBadge name={c.icon} className="h-12 w-12" />
                  <span className="text-[0.65rem] font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">{c.kicker}</span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-fg">{c.title}</h3>
                <p className="mt-1 text-sm text-muted">{c.body}</p>
                <div className="mt-5 space-y-2 border-t border-line pt-5">
                  {c.lines.map((l) => (
                    <a key={l.label} href={l.href} className="flex items-center gap-2.5 text-sm font-semibold break-all text-fg hover:text-brand dark:hover:text-gold">
                      <Icon name={l.icon} className="h-4 w-4 shrink-0 text-leaf" />
                      {l.label}
                    </a>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Form + office ───────────── */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <Reveal className="card p-6 md:p-8 lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">Send a message</p>
            <h2 className="mt-1 text-2xl font-extrabold text-fg md:text-3xl">How can we help you today?</h2>
            <p className="mt-2 mb-7 text-sm text-muted">Fill in your query below. Submitting connects you directly to our team via email.</p>
            <ContactForm />
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={100} className="card overflow-hidden">
              <iframe
                title="Restore Health Services office on Google Maps"
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 grayscale-[30%]"
              />
              <div className="p-6">
                <p className="text-xs font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">Registered office</p>
                <address className="mt-3 flex gap-3 text-sm leading-relaxed font-medium text-fg not-italic">
                  <IconBadge name="pin" className="h-10 w-10" />
                  <span>
                    {company.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </address>
                <a
                  href={company.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline dark:text-gold"
                >
                  Get directions <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={160} className="card p-6">
              <p className="text-xs font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">Company details</p>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  { k: "Company", v: company.legal },
                  { k: "CIN", v: company.cin },
                  { k: "GSTIN", v: company.gstin },
                ].map((r) => (
                  <div key={r.k} className="flex justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                    <dt className="text-muted">{r.k}</dt>
                    <dd className="text-right font-semibold break-all text-fg">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── Why ───────────── */}
      <section className="py-16 md:py-20">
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

      <section className="pb-16 md:pb-20">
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
