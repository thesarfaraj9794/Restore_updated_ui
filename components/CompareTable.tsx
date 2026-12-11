"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";
import { comparison, type Avail, type IconName } from "@/lib/content";
import Icon from "./ui/Icon";

const compareIcons: IconName[] = ["pin", "clock", "phone", "activity", "heart", "headset", "wallet", "users"];
const availScore = (v: Avail) => (v === "yes" ? 1 : v === "partial" ? 0.5 : 0);
const RING = 2 * Math.PI * 26;

function ScoreRing({ value, total, tone }: { value: number; total: number; tone: "gold" | "muted" }) {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden>
      <circle cx="32" cy="32" r="26" fill="none" strokeWidth="6" className={tone === "gold" ? "stroke-white/12" : "stroke-fg/8"} />
      <circle
        data-ring
        data-ring-value={value / total}
        cx="32"
        cy="32"
        r="26"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={RING}
        strokeDashoffset={RING * (1 - value / total)}
        className={tone === "gold" ? "stroke-gold" : "stroke-muted/60"}
      />
    </svg>
  );
}

/**
 * RESTORE vs traditional, as two 3D cards. On scroll the cards flip in, rows flip down
 * one by one, ticks pop and the score rings fill (GSAP). The RESTORE card tilts with the
 * pointer, with layered depth (translateZ) and a moving glare.
 */
export default function CompareTable() {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);
  const score = useRef<HTMLSpanElement>(null);
  const ready = useAppReady();
  const total = comparison.length;
  const restoreScore = comparison.reduce((n, r) => n + availScore(r.restore), 0);
  const tradScore = comparison.reduce((n, r) => n + availScore(r.traditional), 0);

  useGSAP(
    (_, contextSafe) => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
        });
        tl.from("[data-cmp-card='restore']", { rotateY: -70, rotateX: 12, z: -300, autoAlpha: 0, duration: 1.5 })
          .from("[data-cmp-card='trad']", { rotateY: 70, z: -300, autoAlpha: 0, duration: 1.5 }, 0.12)
          .from("[data-cmp-vs]", { scale: 0, rotateY: 360, duration: 1.2, ease: "back.out(2)" }, 0.45)
          .from("[data-cmp-row]", { rotateX: -90, autoAlpha: 0, transformOrigin: "50% 0%", duration: 0.8, stagger: 0.06 }, 0.55)
          .from("[data-cmp-yes]", { scale: 0, rotate: -120, duration: 0.6, stagger: 0.06, ease: "back.out(3)" }, 0.75)
          .from("[data-ring]", { strokeDashoffset: RING, duration: 1.6, ease: "power3.out" }, 0.8);

        const counter = { v: 0 };
        tl.to(
          counter,
          {
            v: restoreScore,
            duration: 1.6,
            ease: "power3.out",
            onUpdate: () => {
              if (score.current) score.current.textContent = String(Math.round(counter.v));
            },
          },
          0.8,
        );

        // idle float of the VS badge
        gsap.to("[data-cmp-vs]", { y: -8, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2 });
      });

      // pointer tilt on devices with a real cursor
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const el = card.current;
        const shine = glare.current;
        if (!el || !shine) return;
        const rx = gsap.quickTo(el, "rotateX", { duration: 0.6, ease: "power3.out" });
        const ry = gsap.quickTo(el, "rotateY", { duration: 0.6, ease: "power3.out" });
        const move = contextSafe!((e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          ry((x - 0.5) * 16);
          rx((0.5 - y) * 12);
          shine.style.setProperty("--gx", `${x * 100}%`);
          shine.style.setProperty("--gy", `${y * 100}%`);
          shine.style.opacity = "1";
        });
        const leave = contextSafe!(() => {
          rx(0);
          ry(0);
          shine.style.opacity = "0";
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
    { scope: root, dependencies: [ready, restoreScore] },
  );

  return (
    <div ref={root} className="relative [perspective:1600px]">
      {/* ambient glow */}
      <div aria-hidden className="absolute top-1/2 left-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-leaf/25 blur-3xl" />
      <div aria-hidden className="absolute right-0 bottom-0 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative grid items-center gap-6 md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] md:gap-0">
        {/* RESTORE card */}
        <div
          ref={card}
          data-cmp-card="restore"
          className="relative z-10 rounded-[1.75rem] bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 p-5 text-white shadow-[0_40px_80px_-30px_rgba(10,43,25,0.75)] ring-1 ring-white/10 [transform-style:preserve-3d] sm:p-6 md:-mr-4"
        >
          {/* pattern + glare (flat layers) */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-[1.75rem] opacity-[0.08] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"
          />
          <div
            ref={glare}
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 transition-opacity duration-300 [background:radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,0.22),transparent_45%)]"
          />

          {/* header — lifted */}
          <div className="relative flex items-center justify-between gap-4 [transform:translateZ(60px)]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-2.5 py-1 text-[0.6rem] font-extrabold tracking-wider text-brand-900 uppercase">
                <Icon name="star" className="h-3 w-3" /> Recommended
              </span>
              <p className="mt-3 flex items-center gap-2 text-2xl font-extrabold tracking-wide">
                <Icon name="leaf" className="h-6 w-6 text-gold" /> RESTORE
              </p>
              <p className="text-xs text-white/65">Connected, digital-first care</p>
            </div>
            <div className="relative flex items-center justify-center">
              <ScoreRing value={restoreScore} total={total} tone="gold" />
              <p className="absolute text-center leading-none">
                <span ref={score} className="text-lg font-extrabold text-gold">
                  {restoreScore}
                </span>
                <span className="text-[0.65rem] text-white/60">/{total}</span>
              </p>
            </div>
          </div>

          {/* rows — mid depth */}
          <ul className="relative mt-5 space-y-2 [transform:translateZ(35px)] [transform-style:preserve-3d] [perspective:800px]">
            {comparison.map((r, i) => (
              <li
                key={r.label}
                data-cmp-row
                className="group flex items-center gap-3 rounded-xl bg-white/[0.07] px-3 py-2.5 ring-1 ring-white/10 backdrop-blur-sm transition-colors hover:bg-white/[0.14]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold">
                  <Icon name={compareIcons[i % compareIcons.length]} className="h-4 w-4" />
                </span>
                <span className="flex-1 text-sm font-medium">{r.label}</span>
                <span
                  data-cmp-yes
                  role="img"
                  aria-label={r.restore === "yes" ? "Available" : r.restore === "partial" ? "Partially available" : "Not available"}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-brand-900 shadow-[0_6px_16px_-6px_rgba(217,167,46,0.95)] transition-transform duration-300 group-hover:scale-125"
                >
                  <Icon name={r.restore === "yes" ? "check" : r.restore === "partial" ? "minus" : "x"} className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* VS badge */}
        <div
          data-cmp-vs
          aria-hidden
          className="relative z-20 mx-auto -my-9 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f5d77a] to-[#c9921d] text-lg font-black text-brand-900 shadow-[0_15px_35px_-10px_rgba(201,146,29,0.8)] ring-4 ring-surface md:absolute md:top-1/2 md:left-[56%] md:my-0 md:-translate-x-1/2 md:-translate-y-1/2"
        >
          VS
        </div>

        {/* Traditional card — receded */}
        <div
          data-cmp-card="trad"
          className="relative rounded-[1.5rem] border border-line bg-surface p-5 shadow-[0_25px_50px_-30px_rgba(0,0,0,0.35)] sm:p-6 md:origin-left md:[transform:rotateY(-14deg)_scale(0.94)] md:pl-10"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="inline-flex rounded-full bg-fg/[0.06] px-2.5 py-1 text-[0.6rem] font-extrabold tracking-wider text-muted uppercase">
                The old way
              </span>
              <p className="mt-3 flex items-center gap-2 text-xl font-extrabold text-fg/70">
                <Icon name="home" className="h-5 w-5 text-muted" /> Traditional
              </p>
              <p className="text-xs text-muted">Paperwork, queues &amp; waiting</p>
            </div>
            <div className="relative flex items-center justify-center">
              <ScoreRing value={tradScore} total={total} tone="muted" />
              <p className="absolute text-center leading-none">
                <span className="text-lg font-extrabold text-muted">{tradScore}</span>
                <span className="text-[0.65rem] text-muted/70">/{total}</span>
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-2 [perspective:800px]">
            {comparison.map((r) => (
              <li key={r.label} data-cmp-row className="flex items-center gap-3 rounded-xl bg-fg/[0.03] px-3 py-2.5">
                <span
                  role="img"
                  aria-label={r.traditional === "yes" ? "Available" : r.traditional === "partial" ? "Partially available" : "Not available"}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    r.traditional === "partial" ? "bg-gold/20 text-gold-600 dark:text-gold" : r.traditional === "yes" ? "bg-brand/12 text-brand" : "bg-fg/[0.07] text-muted"
                  }`}
                >
                  <Icon name={r.traditional === "yes" ? "check" : r.traditional === "partial" ? "minus" : "x"} className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className={`flex-1 text-sm ${r.traditional === "no" ? "text-muted line-through decoration-muted/40" : "text-fg/80"}`}>
                  {r.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
