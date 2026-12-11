"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";
import { partners } from "@/lib/content";
import Icon from "./ui/Icon";

const CX = 50;
const CY = 50;
const RX = 40;
const RY = 30;

const kinds = [...new Set(partners.map((p) => p.kind))];
const titleWords = ["Our", "partner"];

/**
 * Partner section intro: left-aligned heading whose words flip up in 3D, counting stats and
 * category chips; on the right a RESTORE hub with partner logos orbiting it in depth,
 * data lines flowing out to every partner, and a pointer-driven 3D tilt (GSAP).
 */
export default function PartnersIntro() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLDivElement | null)[]>([]);
  const lines = useRef<(SVGLineElement | null)[]>([]);
  const ready = useAppReady();
  const n = partners.length;

  useGSAP(
    (_, contextSafe) => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const orbit = { turn: 0, spread: 0, speed: 1 };

        const place = () => {
          for (let i = 0; i < n; i++) {
            const el = tiles.current[i];
            const ln = lines.current[i];
            if (!el) continue;
            const a = orbit.turn + (i / n) * Math.PI * 2 - Math.PI / 2;
            const depth = (Math.sin(a) + 1) / 2; // 0 far (top) → 1 near (bottom)
            const x = CX + Math.cos(a) * RX * orbit.spread;
            const y = CY + Math.sin(a) * RY * orbit.spread;
            el.style.left = `${x}%`;
            el.style.top = `${y}%`;
            el.style.transform = `translate(-50%, -50%) scale(${(0.72 + depth * 0.38) * Math.min(1, orbit.spread * 1.4)})`;
            el.style.opacity = String(0.5 + depth * 0.5);
            el.style.zIndex = String(depth > 0.5 ? 30 : 10);
            if (ln) {
              ln.setAttribute("x2", String(x));
              ln.setAttribute("y2", String(y));
              ln.style.opacity = String((0.25 + depth * 0.55) * orbit.spread);
            }
          }
        };

        const tick = (_t: number, dt: number) => {
          orbit.turn += (dt / 1000) * 0.22 * orbit.speed;
          place();
        };
        place();

        // run the orbit only while on screen
        ScrollTrigger.create({
          trigger: stage.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
        });

        // intro
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
        });
        tl.from("[data-pi-eyebrow]", { y: 20, autoAlpha: 0, duration: 0.8 })
          .from("[data-pi-word]", { rotateX: -95, y: 40, autoAlpha: 0, transformOrigin: "50% 100% -20px", duration: 1.1, stagger: 0.12 }, 0.1)
          .fromTo("[data-pi-swoosh]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0.6)
          .from("[data-pi-fade]", { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.5)
          .from("[data-pi-chip]", { scale: 0.6, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: "back.out(2.5)" }, 0.9)
          .from("[data-pi-hub]", { scale: 0, rotate: -120, duration: 1.2, ease: "back.out(1.8)" }, 0.2)
          .from("[data-pi-ring]", { scale: 0.4, autoAlpha: 0, duration: 1.4, stagger: 0.15 }, 0.35)
          .to(orbit, { spread: 1, duration: 1.8, ease: "expo.out", onUpdate: place }, 0.5);

        // stat counters
        gsap.utils.toArray<HTMLElement>("[data-pi-count]").forEach((el) => {
          const end = Number(el.dataset.piCount);
          const c = { v: 0 };
          tl.to(c, { v: end, duration: 1.6, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(c.v).toLocaleString("en-IN")) }, 0.7);
        });

        // hub heartbeat + data flow along the lines
        gsap.to("[data-pi-pulse]", { scale: 2.4, autoAlpha: 0, duration: 2.4, ease: "power1.out", repeat: -1, stagger: 0.8 });
        gsap.fromTo("[data-pi-line]", { strokeDashoffset: 0 }, { strokeDashoffset: -20, duration: 1.4, ease: "none", repeat: -1 });
        gsap.to("[data-pi-ellipse] ellipse", { strokeDashoffset: -50, duration: 6, ease: "none", repeat: -1 });

        // slow down when hovering a partner
        const slow = contextSafe!(() => gsap.to(orbit, { speed: 0.15, duration: 0.6 }));
        const fast = contextSafe!(() => gsap.to(orbit, { speed: 1, duration: 0.8 }));
        const st = stage.current;
        st?.addEventListener("pointerenter", slow);
        st?.addEventListener("pointerleave", fast);

        return () => {
          gsap.ticker.remove(tick);
          st?.removeEventListener("pointerenter", slow);
          st?.removeEventListener("pointerleave", fast);
        };
      });

      // pointer tilt of the whole hub
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const el = stage.current;
        if (!el) return;
        const rx = gsap.quickTo(el, "rotateX", { duration: 0.8, ease: "power3.out" });
        const ry = gsap.quickTo(el, "rotateY", { duration: 0.8, ease: "power3.out" });
        const move = contextSafe!((e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 18);
          rx((0.5 - (e.clientY - r.top) / r.height) * 14);
        });
        const leave = contextSafe!(() => {
          rx(0);
          ry(0);
        });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <div ref={root} className="mb-8 grid items-center gap-10 md:mb-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
      {/* text */}
      <div>
        <p
          data-pi-eyebrow
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold"
        >
          <Icon name="users" className="h-3.5 w-3.5" /> A connected care network
        </p>
        <h2 className="mt-4 text-4xl leading-[1.1] font-extrabold text-fg [perspective:600px] md:text-5xl">
          {titleWords.map((w) => (
            <span key={w} data-pi-word className="mr-[0.25em] inline-block">
              {w}
            </span>
          ))}
          <span data-pi-word className="relative inline-block text-brand dark:text-gold">
            companies
            <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3.5 w-full">
              <path
                data-pi-swoosh
                d="M3 10 C 50 2, 140 2, 197 8"
                fill="none"
                stroke="#d9a72e"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={0}
              />
            </svg>
          </span>
        </h2>
        <p data-pi-fade className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
          Bringing healthcare services together through a trusted network of partners — insurers, labs, doctors and pharmacies, all in
          one membership.
        </p>

        <div data-pi-fade className="mt-6 grid max-w-md grid-cols-2 gap-3">
          {[
            { value: n, suffix: "+", label: "Trusted partners", icon: "shield" as const },
            { value: 10000, suffix: "+", label: "Providers nationwide", icon: "pin" as const },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 shadow-[0_14px_30px_-24px_rgba(10,43,25,0.5)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-gold">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <p className="leading-tight">
                <span className="block text-xl font-extrabold text-fg">
                  <span data-pi-count={s.value}>{s.value.toLocaleString("en-IN")}</span>
                  {s.suffix}
                </span>
                <span className="text-xs font-semibold text-muted">{s.label}</span>
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {kinds.map((k) => (
            <li
              key={k}
              data-pi-chip
              className="rounded-full bg-brand/8 px-3 py-1.5 text-xs font-semibold text-brand ring-1 ring-brand/10 dark:bg-white/10 dark:text-gold"
            >
              {k}
            </li>
          ))}
        </ul>
      </div>

      {/* 3D network hub */}
      <div className="relative mx-auto w-full max-w-[30rem] [perspective:1100px]" aria-hidden>
        <div ref={stage} className="relative aspect-[5/4] [transform-style:preserve-3d]">
          <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-leaf/25 via-gold/10 to-transparent blur-3xl" />

          {/* orbit rings + data lines */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <g data-pi-ellipse>
              <ellipse data-pi-ring cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#d9a72e" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
            </g>
            <ellipse data-pi-ring cx={CX} cy={CY} rx={RX * 0.62} ry={RY * 0.62} fill="none" stroke="#17663d" strokeOpacity="0.2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            {partners.map((p, i) => {
              const a = (i / n) * Math.PI * 2 - Math.PI / 2;
              return (
                <line
                  key={p.name}
                  ref={(el) => {
                    lines.current[i] = el;
                  }}
                  data-pi-line
                  x1={CX}
                  y1={CY}
                  x2={CX + Math.cos(a) * RX}
                  y2={CY + Math.sin(a) * RY}
                  stroke="#5fa033"
                  strokeWidth="1.6"
                  strokeDasharray="3 5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          {/* RESTORE hub */}
          <div data-pi-hub className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <span data-pi-pulse className="absolute inset-0 rounded-full bg-leaf/35" />
            <span data-pi-pulse className="absolute inset-0 rounded-full bg-gold/30" />
            <span data-pi-pulse className="absolute inset-0 rounded-full bg-leaf/25" />
            <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white shadow-[0_20px_45px_-15px_rgba(10,43,25,0.8)] ring-4 ring-white md:h-28 md:w-28 dark:ring-white/20">
              <Icon name="leaf" className="h-7 w-7 text-gold" />
              <span className="mt-1 text-[0.7rem] font-extrabold tracking-[0.18em]">RESTORE</span>
            </div>
          </div>

          {/* partner tiles */}
          {partners.map((p, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            return (
              <div
                key={p.name}
                ref={(el) => {
                  tiles.current[i] = el;
                }}
                className="group absolute flex flex-col items-center will-change-transform"
                style={{ left: `${CX + Math.cos(a) * RX}%`, top: `${CY + Math.sin(a) * RY}%`, transform: "translate(-50%, -50%)" }}
              >
                <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_14px_30px_-12px_rgba(10,43,25,0.5)] ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16">
                  {p.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.logo} alt="" width={56} height={56} loading="lazy" className="h-full w-full object-contain" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center rounded-xl text-xl font-extrabold text-white" style={{ background: p.color }}>
                      {p.name.charAt(0)}
                    </span>
                  )}
                </span>
                <span className="mt-1.5 rounded-full bg-surface/90 px-2 py-0.5 text-[0.62rem] font-bold whitespace-nowrap text-fg shadow-sm ring-1 ring-line backdrop-blur">
                  {p.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
