import AppBanner from "@/components/AppBanner";
import CareMarquee from "@/components/CareMarquee";
import HomeHero, { FeaturedCards } from "@/components/HomeHero";
import LeafCelebration from "@/components/LeafCelebration";
import PartnersFlip from "@/components/PartnersFlip";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { partners } from "@/lib/content";
import {
  BeforeAfter,
  CTABanner,
  FAQ,
  Highlights,
  PlanShowcase,
  SectionHeading,
  ServiceCards,
  ServiceTiles,
  StatsBar,
  Steps,
  WhyChoose,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <HomeHero />
      {/* one-time full-screen leaf celebration when the visitor first scrolls past the hero */}
      <LeafCelebration />

      <section className="bg-surface pt-8 pb-10 md:pt-10">
        {/* illustrated care cards, scrolling right → left */}
        <div>
          <CareMarquee />
        </div>

        {/* service tiles — sit below the hero */}
        <div className="container-x mt-8 md:mt-10">
          <ServiceTiles />
        </div>

        {/* ---------- Popular right now ---------- */}
        <div className="container-x mt-14 md:mt-20">
          <SectionHeading
            eyebrow="Popular right now"
            icon="spark"
            title="Care your family uses most"
            action={
              <Button href="/services" variant="outline" size="md" icon="none">
                All services ↗
              </Button>
            }
          />
          <FeaturedCards />
        </div>

        {/* ---------- Partners — under the service tiles ---------- */}
        <div className="mt-12 md:mt-16">
          <div className="container-x">
            <div className="mb-8 grid items-end gap-6 md:mb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">
                  <Icon name="users" className="h-3.5 w-3.5" /> A connected care network
                </p>
                <h2 className="mt-4 text-4xl leading-[1.08] font-extrabold text-fg md:text-5xl">
                  Our partner{" "}
                  <span className="relative inline-block text-brand dark:text-gold">
                    companies
                    <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3.5 w-full">
                      <path d="M3 10 C 50 2, 140 2, 197 8" fill="none" stroke="#d9a72e" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                  </span>
                </h2>
              </div>
              <div className="lg:border-l lg:border-line lg:pl-10">
                <p className="text-lg leading-relaxed text-muted">
                  Bringing healthcare services together through a trusted network of partners.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <p className="leading-tight">
                    <span className="block text-2xl font-extrabold text-brand dark:text-gold">{partners.length}+</span>
                    <span className="text-xs font-semibold text-muted">Trusted partners</span>
                  </p>
                  <span className="hidden h-9 w-px bg-line sm:block" />
                  <p className="leading-tight">
                    <span className="block text-2xl font-extrabold text-brand dark:text-gold">10,000+</span>
                    <span className="text-xs font-semibold text-muted">Providers nationwide</span>
                  </p>
                  <span className="hidden h-9 w-px bg-line sm:block" />
                  <ul className="flex flex-wrap gap-2">
                    {[...new Set(partners.map((p) => p.kind))].map((k) => (
                      <li key={k} className="rounded-full bg-brand/8 px-3 py-1 text-xs font-semibold text-brand dark:bg-white/10 dark:text-gold">
                        {k}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <PartnersFlip />
        </div>
      </section>

      {/* ---------- Trust ---------- */}
      <section className="bg-surface pb-16">
        <div className="container-x space-y-4">
          <Highlights />
          <StatsBar />
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our services"
            icon="heart"
            title="Healthcare, all in one journey."
            lede="RESTORE is designed around your complete healthcare journey — not a set of disconnected services."
            action={
              <Button href="/services/contact-us" variant="outline" size="md" icon="none">
                Contact us ↗
              </Button>
            }
          />
          <ServiceCards />
        </div>
      </section>

      {/* ---------- Plans ---------- */}
      <PlanShowcase />

      {/* ---------- Before / after ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <BeforeAfter />
        </div>
      </section>

      {/* ---------- Why choose + compare ---------- */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Clear advantage"
            icon="shield"
            title="Why people choose Restore Health Services"
            lede="A smarter, simpler approach to healthcare — more value, better support and a seamless digital experience."
          />
          <WhyChoose />
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Simple process" icon="clock" title="How RESTORE works" />
          <Steps />
        </div>
      </section>

      {/* ---------- App download ---------- */}
      <section>
        <AppBanner />
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <FAQ />
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <CTABanner />
        </div>
      </section>
    </>
  );
}
