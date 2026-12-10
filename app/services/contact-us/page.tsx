import type { Metadata } from "next";
import { company } from "@/lib/content";
import ContactForm from "@/components/ContactForm";
import ContactHeroArt from "@/components/ContactHeroArt";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import { Breadcrumb, CTABanner, IconBadge, SectionHeading } from "@/components/sections";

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

export default function ContactPage() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-[#f6f5f0] dark:bg-surface">
        {/* soft green arc along the bottom */}
        <div aria-hidden className="absolute -bottom-[40%] left-1/2 h-[80%] w-[160%] -translate-x-1/2 rounded-[50%] bg-[#e3f0e6] dark:bg-brand/15" />
        <div className="container-x relative grid items-center gap-10 py-8 md:py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div>
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Contact Us" }]} />
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand/25 bg-surface/70 px-3.5 py-1.5 text-xs font-semibold text-fg">
              <span className="h-2 w-2 rounded-full bg-brand" /> Have questions?
            </span>
            <h1 className="mt-3 text-4xl leading-[1.1] font-extrabold text-fg md:text-[2.8rem]">
              We&apos;re here to{" "}
              <span className="relative inline-block text-brand dark:text-gold">
                help you
                <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-gold" fill="none">
                  <path d="M3 10C50 3 120 2 197 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-4 max-w-lg leading-relaxed text-muted md:text-lg">
              Questions about a health plan, a membership you already hold, or our services? Our team is a call, message or email away.
            </p>

            <ul className="mt-6 max-w-xl space-y-3">
              {[
                { icon: "phone" as const, k: "Helpline", v: company.phone, href: company.phoneHref, ext: false },
                { icon: "pin" as const, k: "Our location", v: company.address.join(", "), href: company.mapsUrl, ext: true },
                { icon: "mail" as const, k: "Official email", v: company.helpline, href: `mailto:${company.helpline}`, ext: false },
              ].map((r) => (
                <li key={r.k}>
                  <a
                    href={r.href}
                    {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-3 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[var(--shadow-lift)] md:px-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e3f0e6] text-brand transition-colors group-hover:bg-brand group-hover:text-white dark:bg-brand/20 dark:text-gold">
                      <Icon name={r.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">{r.k}</span>
                      <span className="block text-[0.95rem] font-bold break-words text-fg">{r.v}</span>
                    </span>
                    <Icon name="arrow-up-right" className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-brand dark:group-hover:text-gold" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ContactHeroArt />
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
                src={company.mapEmbed}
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
