import Link from "next/link";
import type { Metadata } from "next";
import { company, services } from "@/lib/content";
import ServiceArt from "@/components/art/ServiceArt";
import Button, { Arrow } from "@/components/ui/Button";
import { Lines, Reveal } from "@/components/ui/motion";
import { ClosingCTA, MembershipList, SectionLabel } from "@/components/blocks";

export function serviceMetadata(slug: string): Metadata {
  const s = services.find((x) => x.slug === slug)!;
  return { title: s.name, description: `${s.lede} ${s.intro}`.slice(0, 160) };
}

export default function ServiceDetail({ slug }: { slug: string }) {
  const i = services.findIndex((x) => x.slug === slug);
  const s = services[i];
  const next = services[(i + 1) % services.length];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <nav aria-label="Breadcrumb" className="eyebrow flex items-center gap-2 text-stone">
                <Link href="/services" className="hover:text-ink">
                  Services
                </Link>
                <span>/</span>
                <span className="text-moss">{s.index}</span>
              </nav>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-moss/25 px-3 py-1.5 text-xs text-moss">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                {s.tag}
              </p>
            </Reveal>
            <Lines as="h1" className="display mt-6 text-[clamp(3rem,6.4vw,6.2rem)]">
              {s.headline}
            </Lines>
            <Reveal delay={200}>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-stone">{s.intro}</p>
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-wrap gap-3">
              <Button href={company.whatsapp} variant="ink">
                Start on WhatsApp
              </Button>
              <Button href="/plans" variant="ghost-dark">
                See plans
              </Button>
            </Reveal>
          </div>
          <Reveal image delay={150} className="lg:col-span-6">
            <div className="grain relative aspect-square overflow-hidden rounded-[2rem] bg-forest">
              <ServiceArt kind={s.art} />
              <p className="eyebrow absolute bottom-6 left-6 text-ivory/50">
                {s.index} — {s.name}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Points */}
      <section className="bg-paper pb-28 md:pb-40">
        <div className="container-x">
          <div className="grid border-t border-line md:grid-cols-3">
            {s.points.map((p, k) => (
              <Reveal
                key={p.title}
                delay={k * 100}
                className={`py-10 md:py-14 ${k > 0 ? "border-t border-line md:border-t-0 md:border-l md:pl-10" : ""} md:pr-10`}
              >
                <p className="eyebrow text-moss">0{k + 1}</p>
                <h2 className="display mt-6 text-4xl">{p.title}</h2>
                <p className="mt-4 leading-relaxed text-stone">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="grain relative overflow-hidden bg-ink py-28 text-ivory md:py-40">
        <div className="container-x">
          <SectionLabel light>How it works</SectionLabel>
          <Lines className="display mt-8 max-w-3xl text-[clamp(2.8rem,6vw,5.5rem)]">
            Three steps.
            <br />
            <em className="text-gold-soft">That&apos;s genuinely it.</em>
          </Lines>
          <ol className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8">
            <span aria-hidden className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0 md:block" />
            {s.steps.map((step, k) => (
              <Reveal as="li" key={step} delay={k * 140} className="relative text-center">
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-ink font-serif text-2xl text-gold">
                  {k + 1}
                </span>
                <p className="display mt-6 text-3xl">{step}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Included */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel>Part of every plan</SectionLabel>
            <Lines className="display mt-8 text-[clamp(2.6rem,5vw,4.6rem)]">
              {s.name} comes with the whole membership.
            </Lines>
            <Reveal delay={150} className="mt-8">
              <Link href="/plans" className="link-u inline-flex items-center gap-2 text-sm font-medium">
                Compare plans <Arrow />
              </Link>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <MembershipList />
            <Reveal className="mt-8 rounded-2xl border border-line bg-paper/70 p-5 text-sm leading-relaxed text-stone">
              <strong className="font-medium text-ink">Please note:</strong> plans can&apos;t be cancelled or
              refunded once issued, as fees are passed to our service partners.{" "}
              <Link href="/refund-policy" className="link-u text-ink">
                Read the refund policy
              </Link>
              .
            </Reveal>
          </div>
        </div>
      </section>

      {/* Next service */}
      <Link href={next.href} className="group block border-t border-line bg-paper">
        <div className="container-x flex items-center justify-between gap-8 py-16 md:py-24">
          <div>
            <p className="eyebrow text-stone">Next service</p>
            <p className="display mt-4 text-[clamp(2.8rem,7vw,6.5rem)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4">
              {next.name}
            </p>
          </div>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-colors duration-500 group-hover:bg-ink group-hover:text-ivory md:h-24 md:w-24">
            <Arrow className="h-5 w-5" />
          </span>
        </div>
      </Link>

      <ClosingCTA
        title={
          <>
            {s.closer.split(" ").slice(0, -2).join(" ")}{" "}
            <em className="text-gold-soft">{s.closer.split(" ").slice(-2).join(" ")}</em>
          </>
        }
      />
    </>
  );
}
