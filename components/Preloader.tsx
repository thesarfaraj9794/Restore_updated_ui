"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { loader } from "@/lib/loader";

/**
 * Real asset loader: tracks web fonts, eagerly-loaded images, the window
 * `load` event and the WebGL scene (which registers itself). Shows a
 * smoothed percentage, then lifts away and fires `app:ready`.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // 1. Fonts
    loader.register("fonts");
    document.fonts.ready.then(() => loader.done("fonts"));

    // 2. Eager images currently in the document
    loader.register("images");
    const imgs = Array.from(document.images).filter((i) => i.loading !== "lazy");
    let loaded = 0;
    const bump = () => {
      loaded++;
      loader.progress("images", loaded / imgs.length);
    };
    if (imgs.length === 0) loader.done("images");
    imgs.forEach((img) => {
      if (img.complete) bump();
      else {
        img.addEventListener("load", bump, { once: true });
        img.addEventListener("error", bump, { once: true });
      }
    });

    // 3. Window load (scripts, css, remaining resources)
    loader.register("window");
    const onLoad = () => loader.done("window");
    if (document.readyState === "complete") onLoad();
    else {
      window.addEventListener("load", onLoad, { once: true });
      cleanups.push(() => window.removeEventListener("load", onLoad));
    }

    // Animate the counter towards real progress
    const start = performance.now();
    const MIN = reduce ? 300 : 1500;
    const MAX = 9000;
    let shown = 0;
    let raf = 0;
    let finished = false;

    const render = (v: number) => {
      if (count.current) count.current.textContent = String(Math.round(v * 100)).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${v})`;
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      render(1);
      const tl = gsap.timeline({
        onComplete: () => setGone(true),
      });
      tl.to("[data-pl-fade]", { autoAlpha: 0, y: -16, duration: 0.5, ease: "power2.in", stagger: 0.04 })
        .to(
          root.current,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: reduce ? 0.3 : 1.15,
            ease: "expo.inOut",
          },
          "-=0.1",
        )
        .call(() => loader.markReady(), [], reduce ? 0.2 : "-=0.75");
    };

    const loop = () => {
      const target = loader.total();
      shown = Math.min(target, shown + (target - shown) * 0.08 + 0.004);
      render(shown);
      const elapsed = performance.now() - start;
      if ((loader.allDone() && shown > 0.995 && elapsed > MIN) || elapsed > MAX) {
        finish();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      cleanups.forEach((c) => c());
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col bg-surface text-fg"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="container-x flex flex-1 flex-col items-center justify-center gap-6">
        <div data-pl-fade className="relative">
          <span className="absolute inset-[-28px] animate-[spin_8s_linear_infinite] rounded-full border border-dashed border-gold/50" />
          <Image src="/media/logo-mark.png" alt="" width={66} height={80} loading="eager" />
        </div>
        <p data-pl-fade className="eyebrow text-muted">
          Your Partner in Better Health
        </p>
      </div>

      <div className="container-x pb-8 md:pb-12">
        <div data-pl-fade className="flex items-end justify-between gap-6">
          <p className="eyebrow max-w-[14rem] text-muted">Restore Health Services · Noida, India</p>
          <span ref={count} className="text-[clamp(3.5rem,10vw,8rem)] leading-none font-extrabold tracking-tight text-brand tabular-nums dark:text-gold">
            000
          </span>
        </div>
        <div data-pl-fade className="mt-5 h-px w-full bg-line">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-gold" />
        </div>
      </div>
    </div>
  );
}
