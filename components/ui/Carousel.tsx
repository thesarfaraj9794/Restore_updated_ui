"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";
import { useAppReady } from "@/lib/loader";

/**
 * Accessible fading carousel with autoplay, pause, prev/next, dots and swipe.
 * Each child is one slide (absolutely stacked inside a sized container).
 */
export default function Carousel({
  children,
  interval = 6000,
  className = "",
  label,
  controls = "overlay",
}: {
  children: ReactNode;
  interval?: number;
  className?: string;
  label: string;
  controls?: "overlay" | "below";
}) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const touch = useRef<number | null>(null);
  // don't start rotating until the preloader has lifted, so slide 1 is actually seen
  const ready = useAppReady();

  const go = useCallback((to: number) => setI(((to % n) + n) % n), [n]);

  useEffect(() => {
    if (!ready || paused || hover || n < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = window.setTimeout(() => go(i + 1), interval);
    return () => window.clearTimeout(t);
  }, [i, paused, hover, interval, n, go, ready]);

  const playing = ready && !paused && !hover;

  const btn =
    controls === "overlay"
      ? "flex h-9 w-9 items-center justify-center rounded-full border border-white/40 sm:h-10 sm:w-10 bg-black/20 text-white backdrop-blur hover:bg-white/20"
      : "flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg hover:border-brand hover:text-brand";

  const controlsEl = (
    <div className={`flex items-center gap-2 ${controls === "overlay" ? "" : "mt-4"}`}>
      <button type="button" className={btn} onClick={() => go(i - 1)} aria-label="Previous slide">
        <Icon name="chevron-left" className="h-5 w-5" />
      </button>
      <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Choose slide">
        {slides.map((_, k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`Slide ${k + 1}`}
            onClick={() => go(k)}
            className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ${k === i ? "w-10" : "w-4"} ${
              controls === "overlay" ? "bg-white/35" : "bg-line"
            }`}
          >
            {k === i && (
              <span
                key={`${i}-${playing}`}
                className={`absolute inset-0 origin-left rounded-full ${controls === "overlay" ? "bg-white" : "bg-brand"}`}
                style={playing ? { animation: `progress ${interval}ms linear forwards` } : undefined}
              />
            )}
          </button>
        ))}
      </div>
      <button type="button" className={btn} onClick={() => go(i + 1)} aria-label="Next slide">
        <Icon name="chevron-right" className="h-5 w-5" />
      </button>
      <button type="button" className={btn} onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
        <Icon name={paused ? "play" : "pause"} className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <div className={className}>
      <div
        className="relative h-full w-full overflow-hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
          touch.current = null;
        }}
      >
        {slides.map((s, k) => (
          <div
            key={k}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}`}
            aria-hidden={k !== i}
            inert={k !== i}
            className={`absolute inset-0 transition-opacity duration-700 ${k === i ? "z-10 opacity-100" : "z-0 opacity-0"}`}
          >
            {s}
          </div>
        ))}
        {controls === "overlay" && <div className="absolute right-3 bottom-3 z-20 sm:right-5 sm:bottom-5">{controlsEl}</div>}
      </div>
      {controls === "below" && controlsEl}
    </div>
  );
}
