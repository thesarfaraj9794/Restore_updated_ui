"use client";

import { useEffect, useRef } from "react";
import type { IconName } from "@/lib/content";
import Icon from "./ui/Icon";

/**
 * Icon tiles that travel around an ellipse (given in % of the parent box). Tiles on the far
 * side get slightly smaller so the orbit reads in depth. Stops for reduced motion.
 */
export default function OrbitTiles({
  icons,
  cx = 50,
  cy = 51.25,
  rx = 42,
  ry = 27.5,
  seconds = 28,
}: {
  icons: IconName[];
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  seconds?: number;
}) {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const place = (now: number) => {
      const turn = reduced ? 0 : ((now - start) / 1000 / seconds) * Math.PI * 2;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const a = turn + (i / icons.length) * Math.PI * 2 - Math.PI / 2;
        const depth = (Math.sin(a) + 1) / 2; // 0 = far (top), 1 = near (bottom)
        el.style.left = `${cx + Math.cos(a) * rx}%`;
        el.style.top = `${cy + Math.sin(a) * ry}%`;
        el.style.transform = `translate(-50%, -50%) scale(${0.82 + depth * 0.22})`;
        el.style.zIndex = String(Math.round(depth * 10));
      });
      if (!reduced) raf = requestAnimationFrame(place);
    };
    raf = requestAnimationFrame(place);
    return () => cancelAnimationFrame(raf);
  }, [icons.length, cx, cy, rx, ry, seconds]);

  return (
    <>
      {icons.map((icon, i) => {
        // starting spot, so the server render already shows the tiles on the ellipse
        const a = (i / icons.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <span
            key={icon}
            ref={(el) => {
              refs.current[i] = el;
            }}
            aria-hidden
            className="absolute flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-brand shadow-[0_10px_24px_-10px_rgba(10,43,25,0.45)] ring-1 ring-line will-change-transform md:h-14 md:w-14 dark:text-gold"
            style={{ left: `${cx + Math.cos(a) * rx}%`, top: `${cy + Math.sin(a) * ry}%`, transform: "translate(-50%, -50%)" }}
          >
            <Icon name={icon} className="h-5.5 w-5.5 md:h-6 md:w-6" />
          </span>
        );
      })}
    </>
  );
}
