"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Icon from "./ui/Icon";

/** Photo slides for the "why choose" card: crossfade with a slow zoom, autoplay, dots and arrows. */
const SLIDES = [
  {
    src: "/media/photos/family-sunset.webp",
    alt: "A family walking together at sunset",
    pos: "50% 60%",
    tag: "Better healthcare",
    title: "Healthcare designed around you.",
    body: "Connected care, transparent support and technology that puts your health first.",
  },
  {
    src: "/media/photos/hero-doctor.webp",
    alt: "A doctor in a white coat with a stethoscope",
    pos: "48% 30%",
    tag: "Expert doctors",
    title: "Specialists, a call away.",
    body: "Verified doctors across 20+ specialties, whenever you need them.",
  },
  {
    src: "/media/photos/hero-family.webp",
    alt: "A father smiling with his two children",
    pos: "50% 35%",
    tag: "Family plans",
    title: "One plan for the whole family.",
    body: "Cover you, your spouse and children under one membership.",
  },
  {
    src: "/media/photos/about-1.webp",
    alt: "A doctor giving a smiling patient a vaccination",
    pos: "55% 40%",
    tag: "Preventive care",
    title: "Catch problems early.",
    body: "Checkups, tests and wellness care that keep you a step ahead.",
  },
];

const EVERY = 5000;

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
      className="group relative h-full min-h-72 overflow-hidden rounded-[1.25rem]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Restore Health highlights"
    >
      {SLIDES.map((s, k) => {
        const on = k === i;
        return (
          <div
            key={s.src}
            aria-hidden={!on}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${on ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              quality={85}
              className={`object-cover transition-transform ease-out motion-reduce:transition-none ${on ? "scale-110 duration-[6000ms]" : "scale-100 delay-1000 duration-0"}`}
              style={{ objectPosition: s.pos }}
              loading={k === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-900/35 to-transparent" />
            <div
              className={`absolute inset-x-0 bottom-0 p-6 pb-8 text-white transition-all delay-200 duration-700 ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
            >
              <span className="rounded-full border border-gold/50 bg-brand-900/30 px-3 py-1 text-[0.65rem] font-bold tracking-widest text-gold uppercase backdrop-blur">
                {s.tag}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold">{s.title}</h3>
              <p className="mt-2 max-w-sm text-sm text-white/80">{s.body}</p>
            </div>
          </div>
        );
      })}

      {/* arrows */}
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100">
        <button
          type="button"
          onClick={() => go(i - 1)}
          aria-label="Previous slide"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur hover:bg-white/20"
        >
          <Icon name="chevron-left" className="h-4.5 w-4.5" />
        </button>
        <button
          type="button"
          onClick={() => go(i + 1)}
          aria-label="Next slide"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur hover:bg-white/20"
        >
          <Icon name="chevron-right" className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* progress dots */}
      <div
        className="absolute right-6 bottom-3 left-6 flex gap-1.5"
        role="tablist"
        aria-label="Choose slide"
      >
        {SLIDES.map((s, k) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`Slide ${k + 1}: ${s.tag}`}
            onClick={() => go(k)}
            className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/25"
          >
            {k === i && (
              <span
                key={`${i}-${hover}`}
                className="absolute inset-0 origin-left rounded-full bg-gold"
                style={
                  hover
                    ? undefined
                    : { animation: `progress ${EVERY}ms linear` }
                }
              />
            )}
            {k < i && (
              <span className="absolute inset-0 rounded-full bg-white/70" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
