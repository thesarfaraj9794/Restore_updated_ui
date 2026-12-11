"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";
import { howItWorks } from "@/lib/content";

const STEP_CHIPS: Record<string, string> = {
  "Choose a plan": "Takes 2 minutes",
  "Get onboarded": "Under 24 hours",
  "Use your benefits": "Unlimited access",
  "We support you": "24/7 care team",
};

/* ------------------------------------------------------------------ */
/*  Animated SVG step icons (64×64)                                    */
/*  data-draw → stroke draws on   data-pop → pops in                   */
/*  data-grow → grows from left   data-pulse → heartbeat               */
/*  data-bounce → bobs            data-wave / data-dot → blink in turn */
/* ------------------------------------------------------------------ */

const S = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const draw = { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 0 } as const;

function StepArt({ i }: { i: number }) {
  switch (i % 4) {
    case 0: // choose a plan — a row gets picked and ticked
      return (
        <>
          <rect x="12" y="7" width="40" height="50" rx="6" {...S} />
          <rect data-grow x="15" y="27" width="34" height="12" rx="4" className="fill-gold/30" />
          {[21, 33, 45].map((y) => (
            <g key={y}>
              <circle cx="21" cy={y} r="3.4" {...S} strokeWidth={2.4} />
              <line x1="28" y1={y} x2={y === 33 ? 44 : 42} y2={y} {...S} strokeWidth={2.4} opacity={y === 33 ? 1 : 0.45} />
            </g>
          ))}
          <path data-draw d="M19.2 33 L20.8 34.6 L23.4 31.4" {...S} strokeWidth={2.2} {...draw} className="text-gold" />
          <path data-pop d="M54 6 L55.6 10.4 L60 12 L55.6 13.6 L54 18 L52.4 13.6 L48 12 L52.4 10.4 Z" className="fill-gold" />
        </>
      );
    case 1: // get onboarded — profile fills up, then verified
      return (
        <>
          <rect x="17" y="4" width="30" height="56" rx="6" {...S} />
          <line x1="28" y1="9" x2="36" y2="9" {...S} strokeWidth={2} />
          <circle cx="32" cy="21" r="5" {...S} strokeWidth={2.6} />
          <path d="M23 34 Q32 26 41 34" {...S} strokeWidth={2.6} />
          <line x1="23" y1="41" x2="41" y2="41" {...S} strokeWidth={3} opacity={0.2} />
          <path data-draw d="M23 41 H41" {...S} strokeWidth={3} {...draw} className="text-gold" />
          <g data-pop>
            <circle cx="32" cy="51" r="5.5" className="fill-brand" />
            <path d="M29.4 51 L31.4 53 L34.8 49" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      );
    case 2: // use your benefits — heart beats, pulse runs, pill bobs
      return (
        <>
          <path
            data-pulse
            d="M28 18 C24 10 13 10 11 18 C9 26 19 32 28 38 C37 32 47 26 45 18 C43 10 32 10 28 18 Z"
            className="fill-brand stroke-brand"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path data-draw d="M4 50 H16 L20 44 L25 56 L30 42 L34 50 H46" {...S} {...draw} />
          <g data-bounce transform="rotate(-35 53 26)">
            <rect x="46" y="21" width="15" height="9" rx="4.5" className="fill-gold" />
            <rect x="53.5" y="21" width="7.5" height="9" rx="4.5" className="fill-gold/50" />
          </g>
        </>
      );
    default: // we support you — headset, sound waves, typing dots
      return (
        <>
          <path d="M14 36 V30 A18 18 0 0 1 50 30 V36" {...S} />
          <rect x="10" y="33" width="9" height="15" rx="4" className="fill-brand" />
          <rect x="45" y="33" width="9" height="15" rx="4" className="fill-brand" />
          <path d="M50 46 Q50 56 38 56 H33" {...S} strokeWidth={2.4} />
          <circle cx="31" cy="56" r="2.6" className="fill-gold" />
          <path data-wave d="M5 37 Q2 40.5 5 44" {...S} strokeWidth={2.2} className="text-gold" />
          <path data-wave d="M59 37 Q62 40.5 59 44" {...S} strokeWidth={2.2} className="text-gold" />
          <g>
            <rect x="22" y="3" width="22" height="13" rx="6.5" className="fill-gold" />
            {[28, 33, 38].map((x) => (
              <circle key={x} data-dot cx={x} cy="9.5" r="1.7" fill="#fff" />
            ))}
          </g>
        </>
      );
  }
}

/**
 * "How it works" as a connected journey: each step has an animated SVG icon on a pedestal;
 * on scroll a progress line draws through the steps (GSAP scrub), lighting each step up as it
 * passes. Icons loop their little animation while on screen and replay on hover.
 */
export default function StepsFlow({ items = howItWorks }: { items?: { title: string; body: string }[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const loops = useRef<gsap.core.Timeline[]>([]);
  const ready = useAppReady();
  const n = items.length;

  useGSAP(
    () => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // cards enter
        const tl = gsap.timeline({ scrollTrigger: { trigger: wrap.current, start: "top 78%", once: true } });
        tl.from("[data-step]", { y: 60, autoAlpha: 0, duration: 1, stagger: 0.15, ease: "expo.out" })
          .from("[data-step-art]", { scale: 0, rotate: -40, duration: 0.8, stagger: 0.15, ease: "back.out(2.4)" }, 0.25)
          .from("[data-step-num]", { scale: 0, rotate: -90, duration: 0.6, stagger: 0.15, ease: "back.out(3)" }, 0.4);

        // progress line scrubbed by scroll, lighting each step up as it passes
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
        gsap
          .timeline({
            scrollTrigger: {
              trigger: wrap.current,
              start: "top 70%",
              end: "bottom 65%",
              scrub: 0.6,
              onUpdate: (self) =>
                steps.forEach((el, i) => {
                  el.dataset.on = self.progress >= i / Math.max(n - 1, 1) - 0.02 ? "true" : "false";
                }),
            },
          })
          .fromTo("[data-step-fill='x']", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
          .fromTo("[data-step-fill='y']", { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0);

        gsap.to("[data-step-dot]", { scale: 1.7, autoAlpha: 0, duration: 1.4, repeat: -1, ease: "power1.out" });

        // one looping icon animation per step
        loops.current = steps.map((step, i) => {
          const q = gsap.utils.selector(step);
          const loop = gsap.timeline({ repeat: -1, repeatDelay: 1, paused: true, delay: i * 0.3 });
          loop
            .fromTo(q("[data-grow]"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.5, ease: "power3.out" })
            .fromTo(q("[data-draw]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0.1)
            .fromTo(q("[data-pop]"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "back.out(3)" }, ">-0.15")
            .to(q("[data-pulse]"), { scale: 1.14, transformOrigin: "50% 50%", duration: 0.18, yoyo: true, repeat: 3, ease: "power2.out" }, 0)
            .to(q("[data-bounce]"), { y: -5, duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0)
            .fromTo(q("[data-wave]"), { autoAlpha: 0, x: 0 }, { autoAlpha: 1, duration: 0.2, yoyo: true, repeat: 5, stagger: 0.1 }, 0)
            .to(q("[data-dot]"), { y: -2.5, duration: 0.22, yoyo: true, repeat: 5, stagger: 0.12, ease: "sine.inOut" }, 0)
            .to({}, { duration: 0.8 });
          return loop;
        });

        const st = ScrollTrigger.create({
          trigger: wrap.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => loops.current.forEach((l) => (self.isActive ? l.play() : l.pause())),
        });
        return () => {
          st.kill();
          loops.current = [];
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => (el.dataset.on = "true"));
      });

      return () => mm.revert();
    },
    { scope: wrap, dependencies: [ready, items] },
  );

  return (
    <div ref={wrap} className="relative">
      {/* connecting track — horizontal on large screens, vertical on small */}
      <div aria-hidden className="absolute top-16 right-[12.5%] left-[12.5%] hidden h-1 rounded-full bg-line lg:block">
        <div data-step-fill="x" className="h-full origin-left rounded-full bg-gradient-to-r from-brand via-leaf to-gold" />
      </div>
      <div aria-hidden className="absolute top-16 bottom-16 left-[2.4rem] w-1 rounded-full bg-line lg:hidden">
        <div data-step-fill="y" className="h-full w-full origin-top rounded-full bg-gradient-to-b from-brand via-leaf to-gold" />
      </div>

      <ol className={`relative grid gap-5 ${n === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {items.map((s, i) => (
          <li
            key={s.title}
            data-step
            data-on="false"
            onPointerEnter={() => loops.current[i]?.restart()}
            className="group relative flex gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
          >
            {/* animated icon on a pedestal */}
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center lg:h-32 lg:w-32">
              <span className="absolute inset-0 rounded-full bg-surface shadow-[0_18px_40px_-20px_rgba(10,43,25,0.55)] ring-1 ring-line transition-all duration-500 group-hover:scale-105 group-data-[on=true]:ring-2 group-data-[on=true]:ring-brand/40" />
              <span className="absolute inset-2 rounded-full bg-gradient-to-br from-[#eef7f1] to-[#fbf5e6] dark:from-white/90 dark:to-white/80" />
              <svg
                data-step-art
                viewBox="0 0 64 64"
                className="relative h-11 w-11 overflow-visible text-brand lg:h-16 lg:w-16"
                aria-hidden
              >
                <StepArt i={i} />
              </svg>
              {/* step number */}
              <span
                data-step-num
                className="absolute -top-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-line text-xs font-extrabold text-muted ring-4 ring-bg transition-colors duration-500 group-data-[on=true]:bg-brand group-data-[on=true]:text-gold"
              >
                {String(i + 1).padStart(2, "0")}
                <span data-step-dot className="absolute inset-0 rounded-full bg-gold/40 opacity-0 group-data-[on=true]:opacity-100" />
              </span>
            </div>

            {/* text card */}
            <div className="flex-1 rounded-2xl border border-line bg-surface p-4 shadow-[0_14px_34px_-28px_rgba(10,43,25,0.6)] transition-all duration-500 group-hover:-translate-y-1 group-data-[on=true]:border-brand/25 lg:mt-5 lg:w-full lg:p-5">
              <h3 className="font-extrabold text-fg">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
              {STEP_CHIPS[s.title] && (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-2.5 py-1 text-[0.68rem] font-bold text-gold-600 dark:text-gold">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {STEP_CHIPS[s.title]}
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
