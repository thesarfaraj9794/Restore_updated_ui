import Link from "next/link";
import { company, faqs as allFaqs, inr, membership, partners, plans, certificates } from "@/lib/content";
import Button, { Arrow } from "@/components/ui/Button";
import { Lines, Reveal } from "@/components/ui/motion";

/* Shared building blocks used across pages. */

export function SectionLabel({ n, children, light = false }: { n?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${light ? "text-gold" : "text-moss"}`}>
      {n && <span className={light ? "text-ivory/40" : "text-stone"}>{n}</span>}
      <span className={`h-px w-8 ${light ? "bg-gold/50" : "bg-moss/40"}`} />
      {children}
    </p>
  );
}

export function PageHero({
  label,
  title,
  lede,
  children,
}: {
  label: string;
  title: React.ReactNode;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-paper pt-40 pb-16 md:pt-52 md:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgb(201_160_74/0.18),transparent_65%)]"
      />
      <div className="container-x relative">
        <Reveal>
          <SectionLabel>{label}</SectionLabel>
        </Reveal>
        <Lines as="h1" className="display mt-8 max-w-5xl text-[clamp(3.2rem,8vw,7.5rem)]">
          {title}
        </Lines>
        {lede && (
          <Reveal delay={200}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone">{lede}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function PlanCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {plans.map((p, i) => (
        <Reveal
          key={p.name}
          delay={i * 80}
          className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] p-6 transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 ${
            p.featured ? "grain bg-ink text-ivory lg:-my-4 lg:py-10" : "border border-line bg-white/60"
          }`}
        >
          {p.featured && (
            <span className="eyebrow absolute top-6 right-6 rounded-full bg-gold px-2.5 py-1 text-[0.6rem] text-ink">
              Complete
            </span>
          )}
          <p className={`eyebrow ${p.featured ? "text-gold" : "text-moss"}`}>{p.cover}</p>
          <h3 className="display mt-5 text-[2rem]">{p.name}</h3>
          <p className={`mt-1 text-sm ${p.featured ? "text-ivory/60" : "text-stone"}`}>{p.who}</p>

          <div className={`my-8 h-px ${p.featured ? "bg-ivory/15" : "bg-line"}`} />

          <p className="display text-[2.6rem] leading-none tabular-nums">{inr(p.price)}</p>
          <p className={`mt-2 text-xs ${p.featured ? "text-ivory/50" : "text-stone"}`}>+ GST · billed yearly</p>
          <p className={`mt-6 text-sm leading-relaxed ${p.featured ? "text-ivory/75" : "text-ink/75"}`}>{p.note}</p>

          <Link
            href={`/contact?plan=${encodeURIComponent(p.name)}`}
            className={`mt-auto inline-flex items-center justify-between rounded-full px-5 py-3 pt-3 text-sm font-medium transition-colors ${
              p.featured ? "mt-10 bg-gold text-ink hover:bg-gold-soft" : "mt-10 bg-ink text-ivory hover:bg-pine"
            }`}
          >
            Enquire
            <Arrow />
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function MembershipList({ light = false }: { light?: boolean }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {membership.map((m, i) => (
        <Reveal
          as="li"
          key={m}
          delay={i * 50}
          className={`flex items-start gap-4 border-b py-4 text-[0.95rem] ${light ? "border-ivory/10 text-ivory/85" : "border-line text-ink/85"}`}
        >
          <Leaf className="mt-1 h-4 w-4 shrink-0 text-leaf" />
          {m}
        </Reveal>
      ))}
    </ul>
  );
}

export function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d="M8 1c3 2.2 4.5 4.6 4.5 7.2A4.5 4.5 0 0 1 8 13a4.5 4.5 0 0 1-4.5-4.8C3.5 5.6 5 3.2 8 1z" fill="currentColor" />
      <path d="M8 4v11" stroke="#0a1d15" strokeOpacity=".35" strokeWidth=".8" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export function PartnerMarquee() {
  const row = [...partners, ...partners];
  return (
    <section className="border-y border-line bg-paper py-10" aria-label="Care partners">
      <div className="container-x mb-6 flex items-center justify-between">
        <p className="eyebrow text-stone">Care delivered with</p>
        <p className="eyebrow hidden text-stone sm:block">Insurance · Diagnostics · Telemedicine · Pharmacy</p>
      </div>
      <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max items-center" style={{ ["--speed" as string]: "45s" }}>
          {[...row, ...row].map((p, i) => (
            <span key={i} className="flex items-center" aria-hidden={i >= partners.length}>
              <span className="display px-10 text-4xl whitespace-nowrap text-ink/80 italic md:text-5xl">{p}</span>
              <Leaf className="h-4 w-4 text-gold" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function CredentialCards({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {certificates.map((c, i) => (
        <Reveal
          key={c.code}
          delay={i * 90}
          className={`relative flex min-h-64 flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 ${
            dark ? "border border-ivory/10 bg-ivory/[0.03]" : "border border-line bg-white/60"
          }`}
        >
          <Seal className={`absolute -top-8 -right-8 h-40 w-40 ${dark ? "text-gold/20" : "text-gold/30"}`} />
          <p className={`display text-6xl ${dark ? "text-gold" : "text-moss"}`}>{c.code}</p>
          <div>
            <h3 className="text-lg font-medium">{c.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-ivory/60" : "text-stone"}`}>{c.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g fill="none" stroke="currentColor">
        <circle cx="50" cy="50" r="46" strokeDasharray="2 3" />
        <circle cx="50" cy="50" r="38" />
        <path d="M34 51l11 11 22-24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export function FAQ({ items = allFaqs, title }: { items?: typeof allFaqs; title?: React.ReactNode }) {
  return (
    <section className="bg-paper py-28 md:py-40">
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionLabel>Questions</SectionLabel>
          <Lines className="display mt-8 text-[clamp(2.8rem,5.5vw,5rem)]">
            {title ?? (
              <>
                Straight answers,
                <br />
                <em className="text-moss">no fine print.</em>
              </>
            )}
          </Lines>
          <Reveal delay={150}>
            <p className="mt-6 max-w-sm leading-relaxed text-stone">
              Still unsure? Our care advisors are a call away on{" "}
              <a href={company.phoneHref} className="link-u text-ink">
                {company.phone}
              </a>
              .
            </p>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          {items.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="group border-b border-line py-2" name="faq">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg md:text-xl">
                  {f.q}
                  <span className="relative h-9 w-9 shrink-0 rounded-full border border-ink/15 transition-colors group-open:bg-ink">
                    <span className="absolute top-1/2 left-1/2 h-px w-3 -translate-1/2 bg-current group-open:bg-ivory" />
                    <span className="absolute top-1/2 left-1/2 h-3 w-px -translate-1/2 bg-current transition-transform duration-500 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-stone">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function ClosingCTA({
  title,
  lede = "Speak to a care advisor today. No forms to fill, no pressure — just answers.",
}: {
  title?: React.ReactNode;
  lede?: string;
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-forest py-32 text-ivory md:py-44">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -z-10 h-[60rem] w-[60rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(201_160_74/0.28),transparent_60%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-40">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-gold/20"
            style={{ width: `${24 + i * 14}rem`, height: `${24 + i * 14}rem` }}
          />
        ))}
      </div>
      <div className="container-x text-center">
        <Lines className="display mx-auto max-w-5xl text-[clamp(3rem,8vw,7.5rem)]">
          {title ?? (
            <>
              Your family&apos;s health,
              <br />
              <em className="text-gold-soft">finally in one place.</em>
            </>
          )}
        </Lines>
        <Reveal delay={150}>
          <p className="mx-auto mt-8 max-w-md leading-relaxed text-ivory/70">{lede}</p>
        </Reveal>
        <Reveal delay={250} className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={company.whatsapp} variant="gold">
            Chat on WhatsApp
          </Button>
          <Button href="/plans" variant="ghost-light">
            Compare plans
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
