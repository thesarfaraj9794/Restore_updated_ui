import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/lib/content";
import ServiceArt from "@/components/art/ServiceArt";
import { Arrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";
import { ClosingCTA, PageHero } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Services",
  description: "Consultations, home diagnostics, pharmacy delivery, Hospicash and accident cover — all within one membership.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title={
          <>
            Everything a family needs
            <br />
            <em className="text-moss">to stay well.</em>
          </>
        }
        lede="Five services designed to work as one. Use them on their own, or let your membership join them up for you."
      />

      <section className="bg-paper pb-28 md:pb-40">
        <div className="container-x grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 120} className={i === 0 ? "md:col-span-2" : ""}>
              <Link
                href={s.href}
                className={`group grain relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-forest text-ivory ${
                  i === 0 ? "md:flex-row" : ""
                }`}
              >
                <div className={`relative ${i === 0 ? "aspect-square md:aspect-auto md:w-1/2" : "aspect-[4/3]"}`}>
                  <div className="absolute inset-0 transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-105">
                    <ServiceArt kind={s.art} />
                  </div>
                </div>
                <div className={`flex flex-1 flex-col p-8 md:p-10 ${i === 0 ? "md:justify-center md:p-16" : ""}`}>
                  <p className="eyebrow text-gold">
                    {s.index} · {s.tag}
                  </p>
                  <h2 className={`display mt-5 ${i === 0 ? "text-6xl md:text-7xl" : "text-5xl"}`}>{s.name}</h2>
                  <p className="mt-4 max-w-md leading-relaxed text-ivory/70">{s.lede}</p>
                  <span className="mt-8 inline-flex items-center gap-3 text-sm text-gold-soft">
                    Explore
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                      <Arrow />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
