import type { Metadata } from "next";
import { company } from "@/lib/content";
import ContactForm from "@/components/ContactForm";
import { Lines, Reveal } from "@/components/ui/motion";
import { SectionLabel } from "@/components/blocks";
import { Arrow } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to a RESTORE care advisor by phone, WhatsApp or email.",
};

const channels = [
  { label: "WhatsApp", value: "Chat with a care advisor", href: company.whatsapp, primary: true },
  { label: "Helpline", value: company.phone, href: company.phoneHref },
  { label: "Email", value: company.helpline, href: `mailto:${company.helpline}` },
  { label: "Plan issuance", value: `${company.phone2} · ${company.issuance}`, href: `mailto:${company.issuance}` },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-paper pt-36 pb-28 md:pt-48 md:pb-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgb(110_155_60/0.14),transparent_65%)]"
      />
      <div className="container-x relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel>Contact</SectionLabel>
          <Lines as="h1" className="display mt-8 text-[clamp(3.6rem,8vw,7.5rem)]">
            Let&apos;s talk
            <br />
            <em className="text-moss">about you.</em>
          </Lines>
          <Reveal delay={150}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-stone">
              Questions about a plan, a service or a claim? A real person from our care team will get
              back to you as soon as possible.
            </p>
          </Reveal>

          <ul className="mt-12 border-t border-line">
            {channels.map((c, i) => (
              <Reveal as="li" key={c.label} delay={200 + i * 70} className="border-b border-line">
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span>
                    <span className="eyebrow block text-stone">{c.label}</span>
                    <span className={`mt-1 block break-all ${c.primary ? "display text-3xl" : "text-[0.95rem]"}`}>{c.value}</span>
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-colors group-hover:bg-ink group-hover:text-ivory">
                    <Arrow className="-rotate-45" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={500}>
            <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-10 block text-sm leading-relaxed text-stone hover:text-ink">
              <span className="eyebrow mb-2 block">Office</span>
              {company.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[2rem] border border-line bg-white/70 p-7 shadow-[0_40px_80px_-50px_rgb(10_29_21/0.35)] backdrop-blur md:p-12">
            <h2 className="display text-4xl md:text-5xl">Send us a note</h2>
            <p className="mt-3 mb-10 text-sm text-stone">We&apos;ll reply on the channel you choose.</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
