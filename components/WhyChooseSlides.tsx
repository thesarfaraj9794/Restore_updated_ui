"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Icon from "./ui/Icon";

/**
 * Tall green "why choose" card: gold headline and copy on top, a photo fading in from the
 * bottom. Slides crossfade on a timer (paused on hover), with side arrows and dots.
 */
const SLIDES = [
  {
    src: "/media/photos/hosp-2.webp",
    alt: "A doctor talking with a patient in a hospital room",
    pos: "45% 30%",
    gold: "Trusted",
    rest: "care",
    body: "Verified doctors, partner hospitals and clear claims — care you can rely on.",
  },
  {
    src: "/media/photos/consult-1.webp",
    alt: "Doctors reviewing a scan on a monitor",
    pos: "40% 40%",
    gold: "Smart",
    rest: "health",
    body: "Consult doctors, book tests and track claims — all from your phone.",
  },
  {
    src: "/media/photos/diag-3.webp",
    alt: "A clean, modern diagnostic laboratory",
    pos: "50% 55%",
    gold: "Wide",
    rest: "network",
    body: "10,000+ providers across India — hospitals, labs and pharmacies near you.",
  },
  {
    src: "/media/photos/about-1.webp",
    alt: "A doctor giving a smiling patient a vaccination",
    pos: "55% 35%",
    gold: "Preventive",
    rest: "care",
    body: "Checkups and blood tests that catch problems early, before they grow.",
  },
];

const EVERY = 5000;
const GREEN = "linear-gradient(160deg,#17663d 0%,#0d4426 60%,#0a2b19 100%)";

export default function WhyChooseSlides() {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const n = SLIDES.length;
  const go = (to: number) => setI(((to % n) + n) % n);

  useEffect(() => {
    if (hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const t = window.setTimeout(() => setI((k) => (k + 1) % n), EVERY);
    return () => window.clearTimeout(t);
  }, [i, hover, n]);

  return (
    <div
      className="group relative h-full min-h-[26rem] overflow-hidden rounded-[1.25rem] bg-brand-900 text-white shadow-[0_30px_60px_-35px_rgba(10,43,25,0.8)]"
      style={{ backgroundImage: GREEN }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Why choose Restore Health"
    >
      {/* soft light + dot texture */}
      <div
        aria-hidden
        className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-leaf/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px]"
      />

      {SLIDES.map((s, k) => {
        const on = k === i;
        return (
          <div
            key={s.src}
            aria-hidden={!on}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {/* photo, fading up into the green */}
            <div className="absolute inset-x-0 bottom-0 h-[56%] [mask-image:linear-gradient(to_bottom,transparent,black_38%)]">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                quality={85}
                className={`object-cover transition-transform ease-out motion-reduce:transition-none ${on ? "scale-105 duration-[6000ms]" : "scale-100 delay-700 duration-0"}`}
                style={{ objectPosition: s.pos }}
                loading={k === 0 ? "eager" : "lazy"}
              />
            </div>

            {/* copy */}
            <div
              className={`relative px-6 pt-7 transition-all delay-150 duration-700 ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
            >
              <h3 className="text-[1.9rem] leading-[1.1] font-extrabold">
                <span className="text-gold">{s.gold}</span>
                <br />
                <span className="text-[#f3e3b3]">{s.rest}</span>
              </h3>
              <p className="mt-4 max-w-[17rem] text-[0.82rem] leading-relaxed text-white/85">
                {s.body}
              </p>
            </div>
          </div>
        );
      })}

      {/* side arrows */}
      {[
        {
          dir: -1,
          icon: "chevron-left" as const,
          side: "left-1.5",
          label: "Previous slide",
        },
        {
          dir: 1,
          icon: "chevron-right" as const,
          side: "right-1.5",
          label: "Next slide",
        },
      ].map((a) => (
        <button
          key={a.label}
          type="button"
          onClick={() => go(i + a.dir)}
          aria-label={a.label}
          className={`absolute top-1/2 ${a.side} flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white`}
        >
          <Icon name={a.icon} className="h-4.5 w-4.5" />
        </button>
      ))}

      {/* dots */}
      <div
        className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/25 px-2.5 py-1.5 backdrop-blur"
        role="tablist"
        aria-label="Choose slide"
      >
        {SLIDES.map((s, k) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`Slide ${k + 1}: ${s.gold} ${s.rest}`}
            onClick={() => go(k)}
            className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-5 bg-gold" : "w-1.5 bg-white/60 hover:bg-white"}`}
          />
        ))}
      </div>
    </div>
  );
}
