"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { services } from "@/lib/content";
import ServiceArt from "@/components/art/ServiceArt";
import { Arrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";

/** Editorial service list with a cursor-following illustration preview. */
export default function ServiceIndex() {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const w = wrap.current;
    const c = card.current;
    if (!w || !c) return;
    const xTo = gsap.quickTo(c, "x", { duration: 0.7, ease: "power3" });
    const yTo = gsap.quickTo(c, "y", { duration: 0.7, ease: "power3" });
    const onMove = (e: PointerEvent) => {
      const r = w.getBoundingClientRect();
      xTo(e.clientX - r.left - c.offsetWidth / 2);
      yTo(e.clientY - r.top - c.offsetHeight / 2);
    };
    w.addEventListener("pointermove", onMove);
    return () => w.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={wrap} className="relative" onPointerLeave={() => setHover(null)}>
      <ul className="border-t border-line">
        {services.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={i * 70} className="border-b border-line">
            <Link
              href={s.href}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className={`group grid grid-cols-12 items-center gap-x-4 gap-y-2 py-7 transition-opacity duration-500 md:py-9 ${
                hover !== null && hover !== i ? "md:opacity-35" : "opacity-100"
              }`}
            >
              <span className="eyebrow col-span-2 text-stone md:col-span-1">{s.index}</span>
              <span className="display col-span-10 text-[2.6rem] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3 md:col-span-6 md:text-7xl">
                {s.name}
              </span>
              <span className="col-span-10 col-start-3 text-[0.95rem] leading-relaxed text-stone md:col-span-4 md:col-start-auto">
                {s.lede}
              </span>
              <span className="col-span-1 hidden justify-self-end md:block">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                  <Arrow className="-rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      <div
        ref={card}
        aria-hidden
        className={`pointer-events-none absolute top-0 left-0 hidden h-72 w-72 overflow-hidden rounded-[2rem] bg-forest shadow-2xl shadow-ink/30 transition-[opacity,scale] duration-500 ease-[var(--ease-out-expo)] md:block ${
          hover !== null ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        {services.map((s, i) => (
          <div
            key={s.slug}
            className={`absolute inset-0 transition-opacity duration-500 ${hover === i ? "opacity-100" : "opacity-0"}`}
          >
            <ServiceArt kind={s.art} />
          </div>
        ))}
      </div>
    </div>
  );
}
