import Link from "next/link";
import HeroCanvas from "@/components/three/HeroCanvas";
import ServiceIndex from "@/components/home/ServiceIndex";
import Button, { Arrow } from "@/components/ui/Button";
import { AfterIntro, Counter, Lines, Reveal, ScrubText } from "@/components/ui/motion";
import {
  ClosingCTA,
  CredentialCards,
  FAQ,
  MembershipList,
  PartnerMarquee,
  PlanCards,
  SectionLabel,
} from "@/components/blocks";
import { shifts, stats } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="grain relative isolate min-h-[100svh] overflow-hidden bg-ink text-ivory">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_72%_42%,#1b4430_0%,#10301f_38%,#0a1d15_75%)]"
        />
        <HeroCanvas layout="side" />

        <div className="container-x pointer-events-none relative z-10 flex min-h-[100svh] flex-col pt-32 pb-8 md:pt-36">
          <AfterIntro className="pointer-events-auto">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
              </span>
              Healthcare membership · India
            </p>
          </AfterIntro>

          <div className="mt-auto">
            <Lines as="h1" className="display text-[clamp(4.6rem,15vw,15rem)] leading-[0.86]">
              Care,
              <br />
              <em className="text-gold-soft">restored.</em>
            </Lines>

            <div className="mt-10 grid items-end gap-10 md:grid-cols-12">
              <AfterIntro delay={250} className="pointer-events-auto md:col-span-5">
                <p className="max-w-md text-lg leading-relaxed text-ivory/75">
                  Doctors on call, diagnostics at home, medicines at your door and cover when life
                  turns — one annual membership for you and the people you love.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/plans" variant="gold">
                    View membership plans
                  </Button>
                  <Button href="/contact" variant="ghost-light">
                    Talk to an advisor
                  </Button>
                </div>
              </AfterIntro>
            </div>
          </div>

          <AfterIntro delay={650} className="mt-10 flex items-center justify-between text-ivory/45">
            <span className="eyebrow">Scroll to explore</span>
            <span className="relative h-10 w-px overflow-hidden bg-ivory/15">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-gold" />
            </span>
            <span className="eyebrow">Noida · Est. 2026</span>
          </AfterIntro>
        </div>
      </section>

      {/* ---------------- Manifesto + numbers ---------------- */}
      <section className="bg-paper py-28 md:py-44">
        <div className="container-x">
          <SectionLabel n="01">Why we exist</SectionLabel>
          <ScrubText className="display mt-10 max-w-6xl text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.08]">
            Nobody wakes up wanting healthcare. They want to feel well, and to know the people they
            love are looked after. So we take care of everything in between — the doctor, the tests,
            the medicine and the money — and give you back the calm.
          </ScrubText>

          <dl className="mt-24 grid grid-cols-2 border-t border-line md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 90}
                className={`py-8 pr-6 md:py-10 ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""} ${
                  i % 2 === 1 ? "border-l border-line pl-6 md:pl-8" : ""
                } ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}
              >
                <dt className="display text-[clamp(3.4rem,6vw,5.5rem)] leading-none">
                  <Counter value={s.value} suffix={s.suffix} />
                </dt>
                <dd className="mt-3 max-w-[12rem] text-sm text-stone">{s.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <section className="bg-paper pb-28 md:pb-44">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
            <div>
              <SectionLabel n="02">What&apos;s inside</SectionLabel>
              <Lines className="display mt-8 text-[clamp(3rem,7vw,6.5rem)]">
                Five services.
                <br />
                <em className="text-moss">One membership.</em>
              </Lines>
            </div>
            <Reveal className="max-w-sm">
              <p className="leading-relaxed text-stone">
                Each one works on its own. Together they cover the whole journey — from the first
                symptom to the last day of recovery.
              </p>
              <Link href="/services" className="link-u mt-5 inline-flex items-center gap-2 text-sm font-medium">
                All services <Arrow />
              </Link>
            </Reveal>
          </div>
          <ServiceIndex />
        </div>
      </section>

      {/* ---------------- Shifts ---------------- */}
      <section className="grain relative overflow-hidden bg-forest py-28 text-ivory md:py-44">
        <div className="container-x">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionLabel n="03" light>
                The difference
              </SectionLabel>
              <Lines className="display mt-8 text-[clamp(3rem,6vw,5.6rem)]">
                What changes
                <br />
                <em className="text-gold-soft">when you join.</em>
              </Lines>
            </div>
            <ol className="md:col-span-7">
              {shifts.map((s, i) => (
                <Reveal as="li" key={s.to} delay={i * 90} className="group border-b border-ivory/10 py-8 first:border-t">
                  <div className="grid grid-cols-12 items-baseline gap-4">
                    <span className="eyebrow col-span-2 text-ivory/35 md:col-span-1">0{i + 1}</span>
                    <div className="col-span-10 md:col-span-11">
                      <p className="relative inline-block text-ivory/45">
                        {s.from}
                        <span className="absolute top-1/2 left-0 h-px w-full origin-left bg-ivory/45" />
                      </p>
                      <p className="display mt-2 flex items-center gap-4 text-4xl md:text-5xl">
                        <Arrow className="h-5 w-5 shrink-0 text-gold" />
                        {s.to}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------------- Plans ---------------- */}
      <section className="bg-ivory py-28 md:py-44">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SectionLabel n="04">Membership</SectionLabel>
              <Lines className="display mt-8 text-[clamp(3rem,7vw,6.5rem)]">
                Priced plainly.
                <br />
                <em className="text-moss">Renewed yearly.</em>
              </Lines>
            </div>
            <Reveal className="max-w-sm leading-relaxed text-stone">
              One annual fee, no surprise add‑ons. Pick the cover that fits your household and
              upgrade whenever life changes.
            </Reveal>
          </div>
          <PlanCards />

          <div className="mt-24 grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <Reveal>
                <h3 className="display text-4xl">Built into every plan</h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone">
                  The platform behind your membership, included at every tier.
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-8">
              <MembershipList />
            </div>
          </div>
        </div>
      </section>

      <PartnerMarquee />

      {/* ---------------- Credentials ---------------- */}
      <section className="bg-ink py-28 text-ivory md:py-40">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SectionLabel n="05" light>
                Credentials
              </SectionLabel>
              <Lines className="display mt-8 text-[clamp(2.8rem,6vw,5.5rem)]">
                Registered, recognised,
                <br />
                <em className="text-gold-soft">and accountable.</em>
              </Lines>
            </div>
            <Reveal>
              <Link href="/credentials" className="link-u inline-flex items-center gap-2 text-sm text-ivory/80">
                See the documents <Arrow />
              </Link>
            </Reveal>
          </div>
          <CredentialCards dark />
        </div>
      </section>

      <FAQ />
      <ClosingCTA />
    </>
  );
}
