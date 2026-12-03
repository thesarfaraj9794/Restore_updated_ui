"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Leaf colours taken from the RESTORE logo. */
const COLOURS = ["#5fa033", "#4a8a2a", "#7cb342", "#17663d", "#d9a72e", "#c99520", "#8bc34a"];

/** Deterministic pseudo-random so every visitor sees the same, balanced spread. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

type Leaf = { x: number; drift: number; size: number; spin: number; dur: number; delay: number; sway: number; colour: string };

/** When the logo has risen into place and the leaves start to fall (seconds). */
const LEAVES_START = 1.0;
const COUNT = 90;
const leaves: Leaf[] = Array.from({ length: COUNT }, (_, i) => {
  const r = (k: number) => rand(i * 11 + k);
  return {
    x: r(1) * 100, // vw across the full width
    drift: (r(2) - 0.5) * 260,
    size: 16 + r(3) * 20,
    spin: (r(4) > 0.5 ? 1 : -1) * (300 + r(5) * 540),
    dur: 2.8 + r(6) * 2,
    delay: LEAVES_START + r(7) * 1.6,
    sway: 1.2 + r(8) * 1.2,
    colour: COLOURS[Math.floor(r(9) * COLOURS.length)],
  };
});

const TOTAL_MS = 7500; // overlay lifetime (last leaf: 1.0 s + 1.6 s delay + 4.8 s fall)

function LeafShape({ colour }: { colour: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_3px_4px_rgb(10_43_25/0.25)]" aria-hidden>
      <path d="M12 2C6 6 4 11 5 16c.6 3 3.4 5.5 7 6 3.6-.5 6.4-3 7-6 1-5-1-10-7-14Z" fill={colour} />
      <path d="M12 4v17M12 10l-3-2M12 14l3-2.5M12 17.5l-3-2" stroke="rgb(255 255 255 / 0.45)" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Full-screen celebration that plays once per page load, the first time the visitor
 * scrolls from the hero into the second section: the RESTORE logo rises from the
 * bottom of the screen to the centre, then leaves start falling from the top across
 * the whole screen — and as they start, the logo disappears. Never blocks clicks.
 * Place it directly after the hero — it is its own scroll trigger.
 */
export default function LeafCelebration() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Plays once per page load. Fires when the hero's bottom edge rises above 70% of the
    // screen height. Position is checked on every scroll (not an IntersectionObserver)
    // so a fast fling or a scrollbar jump straight past the line still triggers it.
    // It only arms while the line is still below that point, so a page restored
    // mid-way down doesn't fire until the visitor has come back up to the hero.
    let armed = false;
    let done = false;
    let hide: number | undefined;
    const check = () => {
      if (done) return;
      const below = el.getBoundingClientRect().top >= window.innerHeight * 0.7;
      if (below) {
        armed = true;
        return;
      }
      if (!armed) return;
      done = true;
      window.removeEventListener("scroll", check);
      setPlaying(true);
      hide = window.setTimeout(() => setPlaying(false), TOTAL_MS);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.removeEventListener("scroll", check);
      window.clearTimeout(hide);
    };
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden className="h-px" />
      {playing && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
          {/* soft veil so the logo reads on any section */}
          <div className="celebrate-veil absolute inset-0 bg-bg/60 backdrop-blur-[3px]" />

          {/* logo — rises from the bottom, then vanishes as the leaves start */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="celebrate-logo flex flex-col items-center">
              <span className="relative">
                <Image src="/media/logo-mark.png" alt="" width={150} height={181} priority className="relative" />
              </span>
              <span className="mt-6 text-3xl font-extrabold tracking-[0.32em] text-brand md:text-4xl dark:text-white">RESTORE</span>
              <span className="mt-2 text-sm font-semibold text-gold-600 md:text-base dark:text-gold">Your Partner in Better Health</span>
            </div>
          </div>

          {/* leaves */}
          {leaves.map((l, i) => (
            <span
              key={i}
              className="celebrate-rain absolute -top-12"
              style={
                {
                  left: `${l.x}vw`,
                  "--drift": `${l.drift}px`,
                  "--spin": `${l.spin}deg`,
                  "--dur": `${l.dur}s`,
                  "--delay": `${l.delay}s`,
                  width: l.size,
                  height: l.size,
                } as CSSProperties
              }
            >
              <span className="leaf-sway block h-full w-full" style={{ "--sway": `${l.sway}s` } as CSSProperties}>
                <LeafShape colour={l.colour} />
              </span>
            </span>
          ))}
        </div>
      )}
    </>
  );
}
