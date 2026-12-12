"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { GlanceItem } from "./LegalPage";
import Icon from "./ui/Icon";

const C = {
  green: "#17663d",
  deep: "#0d4426",
  leaf: "#5fa033",
  gold: "#d9a72e",
  goldLight: "#f1d48a",
  red: "#b0101c",
  line: "#cfdcd3",
  white: "#ffffff",
};

/** Plays `tl` only while `el` is on screen. */
function playWhileVisible(el: Element | null, tl: gsap.core.Timeline) {
  const st = ScrollTrigger.create({
    trigger: el,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
  });
  return () => st.kill();
}

/* ------------------------------------------------------------------ */
/* Timeline scene: purchase → free-look window → issued & locked       */
/* ------------------------------------------------------------------ */

function JourneyScene() {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8, paused: true, defaults: { ease: "power2.out" } });

        tl.set("[data-fill1], [data-fill2]", { strokeDashoffset: 1 })
          .set("[data-node]", { scale: 0.6, transformOrigin: "50% 50%" })
          .set("[data-doc]", { x: 0, autoAlpha: 0 })
          .set("[data-shackle]", { y: -6 })
          .set("[data-coin]", { x: 0, autoAlpha: 0 })
          .set("[data-block]", { scaleY: 0, transformOrigin: "50% 100%" })
          .set("[data-tag]", { scale: 0, transformOrigin: "50% 50%" })
          .set("[data-cal-tick]", { strokeDashoffset: 1 })
          // purchase
          .to("[data-node='1']", { scale: 1, duration: 0.45, ease: "back.out(3)" })
          .to("[data-doc]", { autoAlpha: 1, duration: 0.25 }, "<0.1")
          // travel through the free-look window
          .to("[data-fill1]", { strokeDashoffset: 0, duration: 1.4, ease: "none" })
          .to("[data-doc]", { x: 120, duration: 1.4, ease: "none" }, "<")
          .to("[data-node='2']", { scale: 1, duration: 0.45, ease: "back.out(3)" }, ">-0.15")
          .to("[data-cal-tick]", { strokeDashoffset: 0, duration: 0.35 }, "<0.1")
          // on to issuance
          .to("[data-fill2]", { strokeDashoffset: 0, duration: 1.1, ease: "none" })
          .to("[data-doc]", { x: 240, duration: 1.1, ease: "none" }, "<")
          .to("[data-doc]", { autoAlpha: 0, duration: 0.2 })
          .to("[data-node='3']", { scale: 1, duration: 0.45, ease: "back.out(3)" }, "<")
          .to("[data-shackle]", { y: 0, duration: 0.25, ease: "bounce.out" })
          .to("[data-lock]", { rotation: -8, svgOrigin: "280 64", duration: 0.07, yoyo: true, repeat: 3 }, ">-0.05")
          // a refund coin tries to go back — and gets blocked
          .to("[data-coin]", { autoAlpha: 1, duration: 0.2 }, "+=0.2")
          .to("[data-block]", { scaleY: 1, duration: 0.3, ease: "back.out(2.5)" }, "<")
          .to("[data-coin]", { x: -42, duration: 0.6, ease: "power2.in" })
          .to("[data-coin]", { x: -30, duration: 0.25, ease: "power2.out" })
          .to("[data-block]", { x: -2, duration: 0.05, yoyo: true, repeat: 5 }, "<")
          .to("[data-tag]", { scale: 1, duration: 0.45, ease: "back.out(2.5)" }, "<")
          .to("[data-coin]", { y: 10, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, "+=0.2")
          .to({}, { duration: 1.4 })
          .to("[data-tag], [data-block]", { scale: 0, duration: 0.3, ease: "back.in(2)" });

        return playWhileVisible(root.current, tl);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <svg ref={root} viewBox="0 0 320 112" className="h-auto w-full" role="img" aria-label="Purchase, free-look period, then the policy is issued and locked — no refund after that">
      {/* free-look window band */}
      <rect x="40" y="52" width="120" height="24" rx="12" fill={C.leaf} opacity="0.12" />
      <text x="100" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill={C.leaf} letterSpacing="0.6">
        FREE-LOOK PERIOD
      </text>

      {/* track */}
      <line x1="40" y1="64" x2="280" y2="64" stroke={C.line} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 5" />
      <line data-fill1 x1="40" y1="64" x2="160" y2="64" stroke={C.leaf} strokeWidth="3.5" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
      <line data-fill2 x1="160" y1="64" x2="280" y2="64" stroke={C.gold} strokeWidth="3.5" strokeLinecap="round" pathLength={1} strokeDasharray="1" />

      {/* node 1 — purchase (cart) */}
      <g data-node="1">
        <circle cx="40" cy="64" r="15" fill={C.white} stroke={C.green} strokeWidth="2" />
        <path d="M32 58h3l2.5 9h8l2-6.5h-11.5" fill="none" stroke={C.green} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38.5" cy="70" r="1.3" fill={C.green} />
        <circle cx="44.5" cy="70" r="1.3" fill={C.green} />
      </g>

      {/* node 2 — free-look ends (calendar + tick) */}
      <g data-node="2">
        <circle cx="160" cy="64" r="15" fill={C.white} stroke={C.leaf} strokeWidth="2" />
        <rect x="152.5" y="57" width="15" height="14" rx="2.5" fill="none" stroke={C.leaf} strokeWidth="1.8" />
        <line x1="152.5" y1="61.5" x2="167.5" y2="61.5" stroke={C.leaf} strokeWidth="1.8" />
        <line x1="156" y1="55" x2="156" y2="58.5" stroke={C.leaf} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="164" y1="55" x2="164" y2="58.5" stroke={C.leaf} strokeWidth="1.8" strokeLinecap="round" />
        <path data-cal-tick d="M156.5 66l2.3 2.3 4.5-4.5" fill="none" stroke={C.green} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" />
      </g>

      {/* node 3 — issued (padlock) */}
      <g data-node="3">
        <circle cx="280" cy="64" r="15" fill={C.deep} />
        <g data-lock>
          <path data-shackle d="M275.5 62v-3.5a4.5 4.5 0 0 1 9 0V62" fill="none" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
          <rect x="273" y="61.5" width="14" height="10" rx="2.2" fill={C.gold} />
          <circle cx="280" cy="66" r="1.4" fill={C.deep} />
        </g>
      </g>

      {/* travelling policy document */}
      <g data-doc>
        <rect x="33" y="22" width="14" height="17" rx="2" fill={C.white} stroke={C.green} strokeWidth="1.5" />
        <line x1="36" y1="27" x2="44" y2="27" stroke={C.green} strokeWidth="1.2" strokeLinecap="round" />
        <line x1="36" y1="30.5" x2="44" y2="30.5" stroke={C.line} strokeWidth="1.2" strokeLinecap="round" />
        <line x1="36" y1="34" x2="41" y2="34" stroke={C.line} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M40 39v5" stroke={C.green} strokeWidth="1" strokeDasharray="1.5 1.5" />
      </g>

      {/* refund coin trying to head back */}
      <g data-coin>
        <circle cx="262" cy="34" r="7" fill={C.gold} stroke="#b8871d" strokeWidth="1.2" />
        <text x="262" y="37.3" textAnchor="middle" fontSize="9" fontWeight="800" fill={C.deep}>
          ₹
        </text>
      </g>
      {/* barrier */}
      <g data-block>
        <rect x="214" y="22" width="4" height="24" rx="2" fill={C.red} />
        <line x1="207" y1="27" x2="225" y2="41" stroke={C.red} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      </g>
      {/* "no refund" tag */}
      <g data-tag>
        <rect x="236" y="88" width="72" height="18" rx="9" fill={C.red} opacity="0.1" />
        <text x="272" y="100" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={C.red} letterSpacing="0.3">
          NO REFUND
        </text>
      </g>

      {/* labels */}
      <text x="40" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={C.deep}>Purchase</text>
      <text x="160" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={C.deep}>Window ends</text>
      <text x="280" y="86" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={C.deep}>Issued</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Lottie-style mini icons for the glance rows                         */
/* ------------------------------------------------------------------ */

function useMiniLoop(build: (tl: gsap.core.Timeline) => void) {
  const root = useRef<SVGSVGElement>(null);
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, paused: true, defaults: { ease: "power2.out" } });
        build(tl);
        return playWhileVisible(root.current, tl);
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return root;
}

/** Wallet: a coin pops out, a red slash strikes through, the coin drops back in. */
function WalletArt() {
  const root = useMiniLoop((tl) => {
    tl.set("[data-c]", { y: 6, autoAlpha: 0 })
      .set("[data-slash]", { strokeDashoffset: 1 })
      .to("[data-c]", { y: -5, autoAlpha: 1, duration: 0.45, ease: "back.out(2.5)" })
      .to("[data-slash]", { strokeDashoffset: 0, duration: 0.35 }, "+=0.15")
      .to("[data-w]", { x: 1.2, duration: 0.05, yoyo: true, repeat: 5 }, "<0.2")
      .to("[data-c]", { y: 6, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, "+=0.5")
      .to("[data-slash]", { strokeDashoffset: -1, duration: 0.35 }, "+=0.3");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-6 w-6 overflow-visible" aria-hidden>
      <g data-c>
        <circle cx="15" cy="6" r="3.2" fill={C.gold} stroke="#b8871d" strokeWidth="0.8" />
        <text x="15" y="7.6" textAnchor="middle" fontSize="4.4" fontWeight="800" fill={C.deep}>₹</text>
      </g>
      <g data-w fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="18" height="12" rx="2.5" fill="var(--color-surface, #fff)" />
        <path d="M21 12.5h-4a1.7 1.7 0 0 0 0 3.4h4" />
      </g>
      <line data-slash x1="3" y1="21" x2="21" y2="6" stroke={C.red} strokeWidth="2.2" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
    </svg>
  );
}

/** Cancel: a ring draws itself, the cross strikes in and gives a little shake. */
function CancelArt() {
  const root = useMiniLoop((tl) => {
    tl.set("[data-ring], [data-x1], [data-x2]", { strokeDashoffset: 1 })
      .to("[data-ring]", { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" })
      .to("[data-x1]", { strokeDashoffset: 0, duration: 0.2 })
      .to("[data-x2]", { strokeDashoffset: 0, duration: 0.2 })
      .to("[data-g]", { rotation: 10, transformOrigin: "50% 50%", duration: 0.07, yoyo: true, repeat: 5, ease: "sine.inOut" })
      .to("[data-ring], [data-x1], [data-x2]", { strokeDashoffset: -1, duration: 0.45, stagger: 0.05 }, "+=1");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
      <g data-g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
        <circle data-ring cx="12" cy="12" r="9" pathLength={1} strokeDasharray="1" transform="rotate(-90 12 12)" />
        <line data-x1 x1="8.5" y1="8.5" x2="15.5" y2="15.5" pathLength={1} strokeDasharray="1" />
        <line data-x2 x1="15.5" y1="8.5" x2="8.5" y2="15.5" pathLength={1} strokeDasharray="1" />
      </g>
    </svg>
  );
}

/** Support: headset with pulsing sound waves and a chat dot that types. */
function SupportArt() {
  const root = useMiniLoop((tl) => {
    tl.set("[data-wv]", { autoAlpha: 0, scale: 0.6, transformOrigin: "50% 50%" })
      .set("[data-dot]", { y: 0 })
      .to("[data-wv]", { autoAlpha: 1, scale: 1, duration: 0.35, stagger: 0.15 })
      .to("[data-wv]", { autoAlpha: 0, duration: 0.35, stagger: 0.15 }, "+=0.3")
      .to("[data-dot]", { y: -1.6, duration: 0.18, stagger: 0.1, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.2)
      .to("[data-hs]", { rotation: -6, transformOrigin: "50% 80%", duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0);
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-6 w-6 overflow-visible" aria-hidden>
      <g data-hs fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13" width="4" height="6" rx="1.6" />
        <rect x="17" y="13" width="4" height="6" rx="1.6" />
        <path d="M19 19c0 1.5-1.5 2.5-4 2.5h-1.5" />
      </g>
      <path data-wv d="M-0.5 12.5a6 6 0 0 0 0 5" fill="none" stroke={C.gold} strokeWidth="1.6" strokeLinecap="round" />
      <path data-wv d="M24.5 12.5a6 6 0 0 1 0 5" fill="none" stroke={C.gold} strokeWidth="1.6" strokeLinecap="round" />
      {[9.5, 12, 14.5].map((cx) => (
        <circle key={cx} data-dot cx={cx} cy="16" r="0.95" fill={C.gold} />
      ))}
    </svg>
  );
}

const ART: Partial<Record<GlanceItem["icon"], () => React.JSX.Element>> = {
  wallet: WalletArt,
  x: CancelArt,
  headset: SupportArt,
};

/* ------------------------------------------------------------------ */

/** Hero visual for the refund page: animated policy journey + glance rows with animated icons. */
export default function RefundVisual({ items }: { items: GlanceItem[] }) {
  return (
    <div className="card relative overflow-hidden p-4 sm:p-5">
      <div aria-hidden className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-gold-600 uppercase dark:text-gold">
          <Icon name="spark" className="h-4 w-4" /> At a glance
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-2.5 py-1 text-[0.65rem] font-semibold text-muted">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-leaf" />
          </span>
          How it works
        </span>
      </div>

      <div className="relative mt-3 rounded-2xl border border-line bg-bg px-2 pt-1 pb-0.5">
        <JourneyScene />
      </div>

      <ul className="relative mt-3 grid gap-2.5 sm:grid-cols-3">
        {items.map((g) => {
          const Art = ART[g.icon];
          const warn = g.tone === "warn";
          return (
            <li
              key={g.title}
              className="group rounded-xl border border-line bg-bg p-3 transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-brand/40"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  warn ? "bg-red-500/10 text-[#b0101c] dark:text-red-400" : "bg-brand/10 text-brand dark:text-gold"
                }`}
              >
                {Art ? <Art /> : <Icon name={g.icon} className="h-5 w-5" strokeWidth={2.2} />}
              </span>
              <span className="mt-2.5 block text-sm font-bold text-fg">{g.title}</span>
              <span className="mt-0.5 block text-xs leading-snug text-muted">{g.body}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
