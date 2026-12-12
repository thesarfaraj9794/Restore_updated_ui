"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { plans } from "@/lib/content";
import Icon from "./ui/Icon";

type IconName = React.ComponentProps<typeof Icon>["name"];

type Theme = { bg: string; ink: string; sub: string; accent: string; badge: string };

const THEMES: Record<string, Theme> = {
  green: {
    bg: "bg-[linear-gradient(135deg,#1f7a4a_0%,#17663d_45%,#0a2b19_100%)]",
    ink: "text-white",
    sub: "text-white/65",
    accent: "#e0ad2e",
    badge: "bg-white/15 text-white",
  },
  leaf: {
    bg: "bg-[linear-gradient(135deg,#7bb84a_0%,#5fa033_40%,#17663d_100%)]",
    ink: "text-white",
    sub: "text-white/70",
    accent: "#f1d48a",
    badge: "bg-white/20 text-white",
  },
  teal: {
    bg: "bg-[linear-gradient(135deg,#2f8f6a_0%,#1d6b52_45%,#0d4426_100%)]",
    ink: "text-white",
    sub: "text-white/65",
    accent: "#a7cf7a",
    badge: "bg-white/15 text-white",
  },
  gold: {
    bg: "bg-[linear-gradient(135deg,#f1d48a_0%,#e0ad2e_45%,#b8871d_100%)]",
    ink: "text-[#0a2b19]",
    sub: "text-[#0a2b19]/65",
    accent: "#0d4426",
    badge: "bg-[#0a2b19]/10 text-[#0a2b19]",
  },
  exec: {
    bg: "bg-[linear-gradient(135deg,#123d27_0%,#0a2b19_55%,#05170d_100%)] ring-2! ring-[#e0ad2e]/70!",
    ink: "text-white",
    sub: "text-white/60",
    accent: "#e0ad2e",
    badge: "bg-[#e0ad2e] text-[#0a2b19]",
  },
  custom: {
    bg: "bg-[linear-gradient(135deg,#ffffff_0%,#eef5ef_55%,#dcebe0_100%)]",
    ink: "text-[#0a2b19]",
    sub: "text-[#0a2b19]/60",
    accent: "#17663d",
    badge: "bg-[#17663d]/10 text-[#17663d]",
  },
};

type Member = "a" | "c";

const THEME_ORDER = [THEMES.green, THEMES.leaf, THEMES.teal, THEMES.gold];

/** Members drawn on a card, from the plan's cover code (e.g. "2A + 2C"). */
function membersFor(cover: string): Member[] {
  const adults = Number(/(\d)A/.exec(cover)?.[1] ?? 0);
  const kids = Number(/(\d)C/.exec(cover)?.[1] ?? 0);
  if (!adults && !kids) return ["a", "c"];
  return [...Array<Member>(adults).fill("a"), ...Array<Member>(kids).fill("c")];
}

/** Every plan from the plan list, as a membership card. */
const CARDS = plans.map((p, i) => ({
  name: p.tier ? `${p.name} ${p.tier}` : p.name,
  tier: p.tier ?? (p.type === "Individual" ? p.cover : p.type),
  who: p.who,
  price: p.price,
  members: membersFor(p.cover),
  plus: p.price === null,
  theme: p.price === null ? THEMES.custom : p.featured ? THEMES.exec : THEME_ORDER[i % THEME_ORDER.length],
}));

const ORBIT: { icon: IconName; angle: number }[] = [
  { icon: "heart", angle: 20 },
  { icon: "flask", angle: 110 },
  { icon: "pill", angle: 200 },
  { icon: "shield", angle: 290 },
];

/** Back-to-front slot positions in the deck (index 0 = front). */
const SLOTS = [
  { x: 0, y: 0, scale: 1, rotation: -3 },
  { x: 18, y: -26, scale: 0.92, rotation: 4 },
  { x: -16, y: -48, scale: 0.84, rotation: -7 },
];

const inr = (n: number) => n.toLocaleString("en-IN");

function MemberGlyph({ kind, color }: { kind: "a" | "c"; color: string }) {
  const child = kind === "c";
  return (
    <svg data-mem viewBox="0 0 20 24" className={child ? "h-4 w-3.5" : "h-5.5 w-4.5"} aria-hidden>
      <circle cx="10" cy="6" r="4.5" fill={color} />
      <path d="M2 23v-3a8 8 0 0 1 16 0v3z" fill={color} />
    </svg>
  );
}

/**
 * Hero visual for the plans page: a deck of RESTORE membership cards that shuffles
 * through every plan, inside a slowly turning orbit of care icons.
 * GSAP drives the shuffle and the "card comes alive" reveal (members pop, pulse line draws,
 * price counts up). Static deck for reduced motion.
 */
export default function PlansVisual() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
      const pips = gsap.utils.toArray<HTMLElement>("[data-pip]", root.current);
      let order = cards.map((_, i) => i); // Individual in front by default

      // only the top three cards show; the rest wait hidden behind the last slot
      const place = (animate: boolean) => {
        order.forEach((ci, si) => {
          const vars = { ...SLOTS[Math.min(si, SLOTS.length - 1)], zIndex: 10 - si, autoAlpha: si < SLOTS.length ? 1 : 0 };
          if (animate) gsap.to(cards[ci], { ...vars, duration: 0.75, ease: "power3.out" });
          else gsap.set(cards[ci], vars);
        });
        pips.forEach((p, i) => p.toggleAttribute("data-on", i === order[0]));
      };
      place(false);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = (card: HTMLElement) => {
          const q = gsap.utils.selector(card);
          const priceEl = q("[data-price]")[0] as HTMLElement | undefined;
          const c = { v: 0 };
          const tl = gsap
            .timeline({ defaults: { ease: "power2.out" } })
            .fromTo(q("[data-mem]"), { scale: 0, transformOrigin: "50% 100%" }, { scale: 1, duration: 0.45, stagger: 0.09, ease: "back.out(2.6)" }, 0.25)
            .fromTo(q("[data-ecg]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power1.inOut" }, 0.2)
            .fromTo(q("[data-wave]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, stagger: 0.12, repeat: 3, yoyo: true }, 0.3)
            .fromTo(q("[data-shine]"), { xPercent: 0 }, { xPercent: 360, duration: 0.9, ease: "power2.inOut" }, 0.1);
          if (priceEl) {
            const target = Number(priceEl.dataset.value);
            tl.to(c, { v: target, duration: 0.9, onUpdate: () => (priceEl.textContent = inr(Math.round(c.v / 500) * 500)) }, 0.2);
          }
        };

        const shuffle = () => {
          const front = cards[order[0]];
          gsap
            .timeline()
            .to(front, { y: 70, x: -30, rotation: -14, scale: 1.02, duration: 0.38, ease: "power2.in" })
            .set(front, { zIndex: 1 })
            .add(() => {
              order = [...order.slice(1), order[0]];
              place(true);
              reveal(cards[order[0]]);
            });
        };

        let dc: gsap.core.Tween | null = null;
        const loop = () => {
          shuffle();
          dc = gsap.delayedCall(3.2, loop);
        };

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => reveal(cards[order[0]]),
          onToggle: (self) => {
            dc?.kill();
            if (self.isActive) dc = gsap.delayedCall(2.6, loop);
          },
        });

        // gentle float of the whole deck
        const float = gsap.to("[data-deck]", { y: -8, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });

        return () => {
          st.kill();
          dc?.kill();
          float.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto flex h-[21rem] w-full max-w-md items-center justify-center sm:h-[23rem]">
      {/* orbit of care icons */}
      <div aria-hidden className="absolute top-1/2 left-1/2 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 sm:h-[22rem] sm:w-[22rem]">
        <div className="absolute inset-0 rounded-full border border-dashed border-brand/25" />
        <div className="absolute inset-10 rounded-full border border-gold/30" />
        <div className="absolute inset-16 rounded-full bg-[radial-gradient(circle,rgba(217,167,46,0.18),transparent_70%)]" />
        <div className="absolute inset-0 animate-spin motion-reduce:animate-none" style={{ animationDuration: "36s" }}>
          {ORBIT.map((o) => (
            <span
              key={o.icon}
              className="absolute top-1/2 left-1/2 h-0 w-0"
              style={{ transform: `rotate(${o.angle}deg) translateY(-9.5rem)` }}
            >
              <span
                className="absolute -top-5 -left-5 flex h-10 w-10 animate-spin items-center justify-center rounded-2xl border border-line bg-surface text-brand shadow-lg motion-reduce:animate-none dark:text-gold"
                style={{ animationDuration: "36s", animationDirection: "reverse", rotate: `${-o.angle}deg` }}
              >
                <Icon name={o.icon} className="h-4.5 w-4.5" />
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* card deck */}
      <div data-deck className="relative mt-10 h-44 w-[min(19rem,88%)]">
        {CARDS.map((c) => (
          <article
            key={c.name}
            data-card
            className={`absolute inset-0 overflow-hidden rounded-[1.25rem] p-4 shadow-[0_18px_40px_-14px_rgba(10,43,25,0.55)] ring-1 ring-white/15 ${c.theme.bg} ${c.theme.ink}`}
          >
            {/* shine sweep + texture */}
            <span data-shine aria-hidden className="pointer-events-none absolute inset-y-0 -left-[40%] w-[40%] bg-[linear-gradient(105deg,transparent_10%,rgba(255,255,255,0.35)_50%,transparent_90%)]" />
            <svg aria-hidden viewBox="0 0 300 170" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <circle cx="270" cy="20" r="70" fill="#fff" opacity="0.07" />
              <circle cx="290" cy="150" r="50" fill="#fff" opacity="0.05" />
              <path
                data-ecg
                d="M0 112 H120 L130 112 L138 96 L147 128 L156 104 L162 112 H300"
                fill="none"
                stroke={c.theme.accent}
                strokeOpacity="0.55"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="0"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="relative flex h-full flex-col">
              {/* top row */}
              <div className="flex items-start justify-between">
                <span className="flex items-center gap-1.5 text-[0.7rem] font-extrabold tracking-[0.18em]">
                  <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                    <path d="M8 1.5C3.5 4 2.5 9 4.5 13.5 9 13 13.5 9.5 13 2.5 11 1.8 9.5 1.5 8 1.5z" fill={c.theme.accent} />
                    <path d="M4.8 13.2C6.5 9.5 8.5 6.8 11 4.6" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" fill="none" />
                  </svg>
                  RESTORE
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[0.62rem] font-bold ${c.theme.badge}`}>{c.tier}</span>
              </div>

              {/* chip + contactless */}
              <div className="mt-3 flex items-center gap-2">
                <svg viewBox="0 0 30 22" className="h-6 w-8" aria-hidden>
                  <rect x="0.5" y="0.5" width="29" height="21" rx="4" fill="#f1d48a" stroke="#b8871d" />
                  <path d="M10 0.5v21M20 0.5v21M0.5 8h9.5M20 8h9.5M0.5 14h9.5M20 14h9.5" stroke="#b8871d" strokeWidth="0.8" />
                </svg>
                <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                  {[3, 6, 9].map((r) => (
                    <path key={r} data-wave d={`M${4 + r * 0.4} ${8 - r * 0.55}a${r} ${r} 0 0 1 0 ${r * 1.1}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  ))}
                </svg>
              </div>

              {/* bottom */}
              <div className="mt-auto flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <span className="flex items-end gap-0.5">
                    {c.members.map((m, i) => (
                      <MemberGlyph key={i} kind={m} color={c.theme.accent} />
                    ))}
                    {c.plus && (
                      <span data-mem className="mb-0.5 ml-0.5 text-sm leading-none font-extrabold" style={{ color: c.theme.accent }}>
                        +
                      </span>
                    )}
                  </span>
                  <p className="mt-1.5 truncate text-sm leading-tight font-extrabold">{c.name}</p>
                  <p className={`truncate text-[0.65rem] font-medium ${c.theme.sub}`}>{c.who}</p>
                </div>
                {c.price === null ? (
                  <p className="shrink-0 text-right">
                    <span className="block text-lg leading-none font-extrabold tracking-tight">Custom</span>
                    <span className={`text-[0.6rem] font-semibold ${c.theme.sub}`}>Pricing on request</span>
                  </p>
                ) : (
                  <p className="shrink-0 text-right">
                    <span className="block text-lg leading-none font-extrabold tracking-tight">
                      ₹<span data-price data-value={c.price}>{inr(c.price)}</span>
                    </span>
                    <span className={`text-[0.6rem] font-semibold ${c.theme.sub}`}>+ GST / year</span>
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* which plan is in front */}
      <div aria-hidden className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-surface/90 px-2.5 py-1.5 shadow-sm backdrop-blur">
        {CARDS.map((c, i) => (
          <span
            key={c.name}
            data-pip
            {...(i === 0 ? { "data-on": "" } : {})}
            className="h-1.5 w-1.5 rounded-full bg-line transition-all duration-300 data-[on]:w-5 data-[on]:bg-brand dark:data-[on]:bg-gold"
          />
        ))}
      </div>

      {/* floating chips */}
      <div aria-hidden className="pointer-events-none absolute top-4 -left-2 sm:-left-6">
        <div className="care-float flex items-center gap-2 rounded-2xl border border-line bg-surface/90 px-3 py-2 shadow-xl backdrop-blur">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/10 text-brand dark:text-gold">
            <Icon name="users" className="h-4 w-4" />
          </span>
          <span className="text-[0.7rem] leading-tight font-bold text-fg">
            1 plan, whole family
            <br />
            <span className="font-normal text-muted">One dashboard</span>
          </span>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute -right-2 bottom-12 sm:-right-6">
        <div className="care-float care-float-delayed flex items-center gap-2 rounded-2xl border border-line bg-surface/90 px-3 py-2 shadow-xl backdrop-blur">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold/15 text-gold-600 dark:text-gold">
            <Icon name="wallet" className="h-4 w-4" />
          </span>
          <span className="text-[0.7rem] leading-tight font-bold text-fg">
            From ₹30,000
            <br />
            <span className="font-normal text-muted">+ GST per year</span>
          </span>
        </div>
      </div>
    </div>
  );
}
