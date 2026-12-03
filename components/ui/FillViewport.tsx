"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A <section> that stretches from wherever it starts down to the bottom of the
 * first screen, so it fills the view above the fold. Re-measures when the window
 * resizes or the header above it changes height (e.g. the announcement bar is closed).
 */
export default function FillViewport({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      el.style.setProperty("--fill-h", `${Math.max(window.innerHeight - top, 0)}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    document.querySelectorAll("header, body > div:first-child").forEach((n) => ro.observe(n));
    return () => {
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  return (
    <section ref={ref} className={`flex min-h-[var(--fill-h,calc(100svh-151px))] flex-col ${className}`}>
      {children}
    </section>
  );
}
