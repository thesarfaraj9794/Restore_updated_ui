import type { Metadata } from "next";
import HeroCanvas from "@/components/three/HeroCanvas";
import { AfterIntro, Lines, Reveal, ScrubText } from "@/components/ui/motion";
import { ClosingCTA, Leaf, SectionLabel } from "@/components/blocks";
import { services, values } from "@/lib/content";
import ServiceArt from "@/components/art/ServiceArt";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Restore Health Services is building a calmer, connected way for Indian families to access care.",
};

const mission = [
  ["Find care faster", "Show people the right doctor, test or service in moments, not days."],
  ["Connect what's scattered", "Bring providers, records and cover into a single, simple journey."],
  ["Make it feel human", "Pair technology with real people who know your name and your history."],
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative isolate min-h-[92svh] overflow-hidden bg-ink text-ivory">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_50%_45%,#1b4430_0%,#10301f_40%,#0a1d15_78%)]"
        />
        <div className="absolute inset-0 opacity-70">
          <HeroCanvas layout="center" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink via-ink/75 to-transparent" />
        <div className="container-x pointer-events-none relative z-10 flex min-h-[92svh] flex-col items-center justify-end pb-20 text-center">
          <AfterIntro>
            <p className="eyebrow text-gold">About RESTORE</p>
          </AfterIntro>
          <Lines as="h1" className="display mt-8 max-w-6xl text-[clamp(3.4rem,9vw,8.5rem)]">
            Building the calm
            <br />
            <em className="text-gold-soft">in Indian healthcare.</em>
          </Lines>
        </div>
      </section>

      {/* Story */}
      <section className="bg-paper py-28 md:py-44">
        <div className="container-x">
          <SectionLabel n="01">Our story</SectionLabel>
          <ScrubText className="display mt-10 max-w-6xl text-[clamp(2.1rem,4.4vw,4.2rem)] leading-[1.1]">
            Getting care in India often means juggling apps, queues, receipts and phone numbers — usually
            at the worst possible moment. We started RESTORE to replace all of that with one membership
            and one team that answers when you call.
          </ScrubText>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-paper pb-28 md:pb-44">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel n="02">Mission</SectionLabel>
            <Lines className="display mt-8 text-[clamp(2.8rem,5.5vw,5rem)]">
              Make good care
              <br />
              <em className="text-moss">easy to reach.</em>
            </Lines>
          </div>
          <ol className="md:col-span-7">
            {mission.map(([t, b], i) => (
              <Reveal as="li" key={t} delay={i * 100} className="grid grid-cols-12 gap-4 border-b border-line py-8 first:border-t">
                <span className="display col-span-2 text-4xl text-gold">{i + 1}</span>
                <div className="col-span-10">
                  <h3 className="display text-3xl md:text-4xl">{t}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-stone">{b}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision */}
      <section className="grain relative overflow-hidden bg-forest py-32 text-ivory md:py-48">
        <div className="container-x text-center">
          <SectionLabel n="03" light>
            <span className="mx-auto">Vision</span>
          </SectionLabel>
          <Lines className="display mx-auto mt-10 max-w-5xl text-[clamp(2.6rem,6vw,5.6rem)]">
            A country where every family has a doctor, a plan and a person on their side —{" "}
            <em className="text-gold-soft">connected by technology.</em>
          </Lines>
        </div>
      </section>

      {/* Values */}
      <section className="bg-ivory py-28 md:py-44">
        <div className="container-x">
          <SectionLabel n="04">What we believe</SectionLabel>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90} className="flex min-h-72 flex-col rounded-[1.75rem] border border-line bg-paper p-7">
                <Leaf className="h-6 w-6 text-leaf" />
                <h3 className="display mt-auto text-3xl">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we connect */}
      <section className="bg-paper py-28 md:py-40">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel n="05">What we connect</SectionLabel>
              <Lines className="display mt-8 text-[clamp(2.8rem,5.5vw,5rem)]">One journey, five doors.</Lines>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <Link href={s.href} className="group block">
                  <div className="aspect-square overflow-hidden rounded-[1.5rem] bg-forest transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5">
                    <ServiceArt kind={s.art} />
                  </div>
                  <p className="mt-4 text-sm font-medium">{s.name}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA
        title={
          <>
            Let&apos;s make care
            <br />
            <em className="text-gold-soft">simpler, together.</em>
          </>
        }
      />
    </>
  );
}
