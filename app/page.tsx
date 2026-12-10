import AppBanner from "@/components/AppBanner";
import CareMarquee from "@/components/CareMarquee";
import HomeHero, { FeaturedCards } from "@/components/HomeHero";
import LeafCelebration from "@/components/LeafCelebration";
import PartnersFlip from "@/components/PartnersFlip";
import Button from "@/components/ui/Button";
import {
  BeforeAfter,
  CTABanner,
  FAQ,
  Highlights,
  PlanCards,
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

      <section className="pb-10">
        {/* illustrated care cards, scrolling right → left */}
        <div className="mt-8 md:mt-10">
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
            <SectionHeading
              center
              eyebrow="A connected care network"
              icon="users"
              title="Our partner companies"
              lede="Bringing healthcare services together through a trusted network of partners."
            />
          </div>
          <PartnersFlip />
        </div>
      </section>

      {/* ---------- Trust ---------- */}
      <section className="pb-16">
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
      <section className="py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Annual membership plans"
            icon="award"
            title="Comprehensive health & wellness plans"
            lede="Choose a package to see its complete health, wellness and protection benefits."
          />
          <PlanCards />
        </div>
      </section>

      {/* ---------- Before / after ---------- */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Before & after RESTORE"
            icon="activity"
            title="Healthcare is hard. It shouldn't be."
            lede="You don't wake up wanting healthcare — you wake up wanting peace of mind. Here's the gap between how care usually feels and how RESTORE changes it."
          />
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
