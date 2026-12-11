"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";
import { beforeAfter } from "@/lib/content";
import Icon from "./ui/Icon";
import Button from "./ui/Button";

/* ------------------------------------------------------------------ */
/*  Hand-made "lottie style" SVG icons (animated with GSAP)            */
/*  data-draw   → stroke draws on      data-pop    → pops in           */
/*  data-pulse  → heartbeat scale      data-in     → drops in          */
/*  data-spin   → slow rotation        data-jiggle → restless wobble    */
/*  data-bounce → bobbing              data-scan   → slides across      */
/* ------------------------------------------------------------------ */

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const draw = {
  pathLength: 1,
  strokeDasharray: 1,
  strokeDashoffset: 0,
} as const;

function BeforeArt({ i }: { i: number }) {
  switch (i) {
    case 0: // waiting — slow clock + zzz
      return (
        <>
          <circle cx="30" cy="36" r="20" {...S} />
          <line data-spin x1="30" y1="36" x2="30" y2="24" {...S} />
          <line x1="30" y1="36" x2="38" y2="40" {...S} />
          <text
            data-bounce
            x="48"
            y="16"
            fontSize="11"
            fontWeight="800"
            fill="currentColor"
          >
            z
          </text>
          <text
            data-bounce
            x="55"
            y="9"
            fontSize="8"
            fontWeight="800"
            fill="currentColor"
          >
            z
          </text>
        </>
      );
    case 1: // scattered papers
      return (
        <>
          <rect
            data-jiggle
            x="6"
            y="18"
            width="20"
            height="26"
            rx="3"
            {...S}
            transform="rotate(-14 16 31)"
          />
          <rect
            data-jiggle
            x="36"
            y="10"
            width="20"
            height="26"
            rx="3"
            {...S}
            transform="rotate(12 46 23)"
          />
          <rect
            data-jiggle
            x="24"
            y="34"
            width="20"
            height="24"
            rx="3"
            {...S}
            transform="rotate(-4 34 46)"
          />
        </>
      );
    case 2: // surprise bill
      return (
        <>
          <rect x="14" y="6" width="36" height="52" rx="4" {...S} />
          <line x1="21" y1="16" x2="38" y2="16" {...S} />
          <text
            data-bounce
            x="32"
            y="45"
            fontSize="24"
            fontWeight="900"
            textAnchor="middle"
            fill="currentColor"
          >
            ?
          </text>
        </>
      );
    default: // impersonal — flatline
      return (
        <>
          <path d="M4 36 H60" {...S} />
          <circle data-scan cx="4" cy="36" r="3.5" fill="currentColor" />
          <path
            d="M32 22 C28 14 18 14 16 22 C15 26 18 29 20 31"
            {...S}
            strokeDasharray="3 5"
            opacity="0.6"
          />
        </>
      );
  }
}

function AfterArt({ i }: { i: number }) {
  switch (i) {
    case 0: // instant booking — calendar + tick
      return (
        <>
          <rect x="8" y="12" width="48" height="44" rx="7" {...S} />
          <line x1="8" y1="24" x2="56" y2="24" {...S} />
          <line x1="21" y1="7" x2="21" y2="16" {...S} />
          <line x1="43" y1="7" x2="43" y2="16" {...S} />
          <path
            data-draw
            d="M21 40 L29 47 L44 32"
            {...S}
            {...draw}
            className="text-gold"
          />
          <circle data-pop cx="52" cy="14" r="6" className="fill-gold" />
        </>
      );
    case 1: // unified profile — papers drop into folder
      return (
        <>
          <rect
            data-in
            x="18"
            y="10"
            width="24"
            height="22"
            rx="3"
            {...S}
            className="text-gold"
          />
          <rect data-in x="24" y="6" width="24" height="22" rx="3" {...S} />
          <path
            d="M6 26 H22 L27 31 H58 V54 A4 4 0 0 1 54 58 H10 A4 4 0 0 1 6 54 Z"
            {...S}
            className="fill-brand-700"
          />
          <g data-pop>
            <circle cx="49" cy="47" r="9" className="fill-gold" />
            <path
              d="M45 47 L48 50 L53 44"
              fill="none"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-brand-900"
            />
          </g>
        </>
      );
    case 2: // transparent pricing — receipt with ₹
      return (
        <>
          <path
            d="M14 6 H50 V58 L44 54 L38 58 L32 54 L26 58 L20 54 L14 58 Z"
            {...S}
          />
          <text
            x="32"
            y="27"
            fontSize="16"
            fontWeight="900"
            textAnchor="middle"
            className="fill-gold"
          >
            ₹
          </text>
          <path data-draw d="M21 36 H43" {...S} {...draw} />
          <path data-draw d="M21 44 H36" {...S} {...draw} />
          <g data-pop>
            <circle cx="50" cy="48" r="9" className="fill-gold" />
            <path
              d="M46 48 L49 51 L54 45"
              fill="none"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-brand-900"
            />
          </g>
        </>
      );
    default: // dedicated care — beating heart + ECG
      return (
        <>
          <path
            data-pulse
            d="M32 20 C28 12 17 12 15 20 C13 28 23 34 32 40 C41 34 51 28 49 20 C47 12 36 12 32 20 Z"
            className="fill-gold stroke-gold"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            data-draw
            d="M4 52 H18 L22 46 L27 58 L32 44 L36 52 H60"
            {...S}
            {...draw}
          />
        </>
      );
  }
}

/* ------------------------------------------------------------------ */

export default function BeforeAfterArt() {
  const root = useRef<HTMLDivElement>(null);
  const ready = useAppReady();

  useGSAP(
    () => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // intro column
        const intro = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 78%",
            once: true,
          },
        });
        intro
          .from("[data-ba-intro] > *", {
            y: 30,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.1,
          })
          .fromTo(
            "[data-ba-strike]",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" },
            0.6,
          )
          .fromTo(
            "[data-ba-swoosh]",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
            0.9,
          );

        // entrance
        gsap.from("[data-ba-card]", {
          y: 50,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 78%",
            once: true,
          },
        });

        // per-card icon loops, playing only while the card is on screen
        gsap.utils.toArray<HTMLElement>("[data-ba-card]").forEach((card) => {
          const q = gsap.utils.selector(card);
          const loops: gsap.core.Animation[] = [];

          // RESTORE side — a "lottie" style sequence that replays
          const tl = gsap.timeline({
            repeat: -1,
            repeatDelay: 1.4,
            paused: true,
          });
          tl.fromTo(
            q("[data-in]"),
            { y: -26, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.18,
              ease: "bounce.out",
            },
          )
            .fromTo(
              q("[data-draw]"),
              { strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.inOut",
              },
              0.1,
            )
            .fromTo(
              q("[data-pop]"),
              { scale: 0, transformOrigin: "50% 50%" },
              { scale: 1, duration: 0.6, ease: "back.out(3)" },
              ">-0.1",
            )
            .to(
              q("[data-after-badge]"),
              {
                scale: 1.08,
                duration: 0.25,
                yoyo: true,
                repeat: 1,
                ease: "power1.inOut",
              },
              "<",
            )
            .to({}, { duration: 1.2 })
            .to(q("[data-draw], [data-pop], [data-in]"), {
              autoAlpha: 0,
              duration: 0.35,
            })
            .set(q("[data-draw], [data-pop], [data-in]"), { autoAlpha: 1 });
          loops.push(tl);

          loops.push(
            gsap.to(q("[data-pulse]"), {
              scale: 1.14,
              transformOrigin: "50% 50%",
              duration: 0.32,
              ease: "power2.out",
              yoyo: true,
              repeat: -1,
              repeatDelay: 0.5,
              paused: true,
            }),
            gsap.to(q("[data-spin]"), {
              rotation: 360,
              svgOrigin: "30 36",
              duration: 7,
              ease: "none",
              repeat: -1,
              paused: true,
            }),
            gsap.to(q("[data-jiggle]"), {
              rotation: "+=7",
              transformOrigin: "50% 50%",
              duration: 0.5,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              stagger: 0.15,
              paused: true,
            }),
            gsap.to(q("[data-bounce]"), {
              y: -4,
              duration: 0.8,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              stagger: 0.25,
              paused: true,
            }),
            gsap.fromTo(
              q("[data-scan]"),
              { x: 0 },
              { x: 56, duration: 2.6, ease: "none", repeat: -1, paused: true },
            ),
            gsap.to(q("[data-ba-arrow]"), {
              x: 5,
              duration: 0.6,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              paused: true,
            }),
          );

          ScrollTrigger.create({
            trigger: card,
            start: "top 90%",
            end: "bottom 10%",
            onToggle: (self) =>
              loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <div
      ref={root}
      className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14"
    >
      {/* intro — left aligned, sticks while the cards scroll */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div data-ba-intro>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">
            <Icon name="activity" className="h-3.5 w-3.5" /> Before &amp; after
            RESTORE
          </p>
          <h2 className="mt-5 text-4xl leading-[1.08] font-extrabold text-fg md:text-5xl">
            <span className="text-fg/55">Healthcare is </span>
            <span className="relative inline-block text-fg/55">
              hard
              <svg
                aria-hidden
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="absolute inset-x-[-6%] top-[18%] h-[70%] w-[112%] overflow-visible"
              >
                <path
                  data-ba-strike
                  d="M4 26 C 25 14, 60 30, 96 12 M10 32 C 40 20, 70 28, 92 20"
                  fill="none"
                  stroke="#b0101c"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={0}
                />
              </svg>
            </span>
            <span className="text-fg/55">.</span>
            <br />
            <span className="relative inline-block text-brand dark:text-gold">
              It shouldn&apos;t be.
              <svg
                aria-hidden
                viewBox="0 0 200 14"
                preserveAspectRatio="none"
                className="absolute -bottom-3 left-0 h-3.5 w-full"
              >
                <path
                  data-ba-swoosh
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
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
            You don&apos;t wake up wanting healthcare — you wake up wanting
            peace of mind. Here&apos;s how care usually feels, and how RESTORE
            changes it.
          </p>

          <div className="mt-7 flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
            <div className="flex -space-x-2">
              {beforeAfter.map((c) => (
                <span
                  key={c.icon}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-gold ring-4 ring-surface"
                >
                  <Icon name={c.icon} className="h-4.5 w-4.5" />
                </span>
              ))}
            </div>
            <p className="text-sm leading-snug text-muted">
              <span className="block font-extrabold text-fg">
                {beforeAfter.length} everyday problems
              </span>
              solved by one simple membership
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Button href="/plans">Explore plans</Button>
            <span className="flex items-center gap-4 text-xs font-semibold text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#b0101c]" /> Before
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-brand" /> With RESTORE
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* cards */}
      <div className="grid gap-4">
        {beforeAfter.map((c, i) => (
          <article
            key={c.after.title}
            data-ba-card
            className="group relative overflow-hidden rounded-[1.6rem] bg-line p-[2px] shadow-[0_20px_45px_-32px_rgba(10,43,25,0.45)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(10,43,25,0.55)]"
          >
            {/* rotating gradient — only a 2px rim of it shows around the card */}
            <span
              data-ba-spin
              aria-hidden
              style={{ animationDuration: "6s", animationDelay: `${-i * 1.5}s` }}
              className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-spin bg-[conic-gradient(from_0deg,transparent_0deg,transparent_120deg,#d9a72e_165deg,#f5d77a_180deg,transparent_215deg,transparent_300deg,#5fa033_340deg,#17663d_355deg,transparent_360deg)] opacity-90 transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="relative grid items-stretch gap-3 rounded-[calc(1.6rem-2px)] bg-surface p-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:p-4">
              {/* before */}
              <div className="flex flex-col rounded-2xl bg-subtle p-4">
                <div className="flex items-start justify-between gap-3">
                  <svg
                    viewBox="0 0 64 64"
                    className="h-14 w-14 text-muted/70"
                    aria-hidden
                  >
                    <BeforeArt i={i} />
                  </svg>
                  <span className="rounded-full bg-[#b0101c]/10 px-2.5 py-1 text-[0.6rem] font-extrabold tracking-wider text-[#b0101c] uppercase dark:text-[#ff8a8a]">
                    Before
                  </span>
                </div>
                <h3 className="mt-4 font-extrabold text-fg/65 line-through decoration-[#b0101c]/35 decoration-2">
                  {c.before.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {c.before.body}
                </p>
              </div>

              {/* connector */}
              <div className="flex items-center justify-center">
                <span className="flex h-10 w-10 rotate-90 items-center justify-center rounded-full bg-gold text-brand-900 shadow-[0_8px_20px_-8px_rgba(217,167,46,0.9)] ring-4 ring-surface sm:rotate-0">
                  <span data-ba-arrow className="flex">
                    <Icon name="arrow" className="h-4 w-4" strokeWidth={2.6} />
                  </span>
                </span>
              </div>

              {/* after */}
              <div className="relative flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 p-4 text-white">
                <div
                  aria-hidden
                  className="absolute -right-12 -bottom-12 h-36 w-36 rounded-full bg-gold/20 blur-2xl"
                />
                <div className="relative flex items-start justify-between gap-3">
                  <svg
                    viewBox="0 0 64 64"
                    className="h-14 w-14 overflow-visible text-white"
                    aria-hidden
                  >
                    <AfterArt i={i} />
                  </svg>
                  <span
                    data-after-badge
                    className="rounded-full border border-gold/50 bg-gold/15 px-2.5 py-1 text-[0.6rem] font-extrabold tracking-wider text-gold uppercase"
                  >
                    With RESTORE
                  </span>
                </div>
                <h3 className="relative mt-4 font-extrabold">
                  {c.after.title}
                </h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-white/75">
                  {c.after.body}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
