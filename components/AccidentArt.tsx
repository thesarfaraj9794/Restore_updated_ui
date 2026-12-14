"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from "./ui/Icon";

/* Animated SVG art for the personal accident page: lottie-style mini icons and section scenes. */

const C = {
  green: "#17663d",
  deep: "#0d4426",
  night: "#0a2b19",
  leaf: "#5fa033",
  leafLight: "#a7cf7a",
  gold: "#d9a72e",
  goldLight: "#f1d48a",
  red: "#b0101c",
  skin: "#c98d6a",
  hair: "#2b211c",
  ink: "#1d2b24",
  line: "#cfdcd3",
  glass: "#dff0f7",
  white: "#ffffff",
};

/** Builds a looping timeline in scope and plays it only while the element is on screen. */
function useLoop<T extends Element>(build: (tl: gsap.core.Timeline, q: (s: string) => Element[]) => void, repeatDelay = 1) {
  const root = useRef<T>(null);
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay, paused: true, defaults: { ease: "power2.out" } });
        build(tl, gsap.utils.selector(root));
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return root;
}

/* ================================================================== */
/* Mini icons (24×24, currentColor)                                    */
/* ================================================================== */

function CoinArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-coin]", { y: -12, autoAlpha: 0 })
      .to("[data-coin]", { y: 0, autoAlpha: 1, duration: 0.55, ease: "bounce.out" })
      .to("[data-wallet]", { scaleY: 0.9, transformOrigin: "50% 100%", duration: 0.1, yoyo: true, repeat: 1 }, "-=0.25")
      .to("[data-shine]", { autoAlpha: 1, scale: 1.3, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 1 })
      .to("[data-coin]", { y: 6, autoAlpha: 0, duration: 0.3 }, "+=0.8");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g data-coin>
        <circle cx="12" cy="7" r="4" fill={C.gold} stroke="#b8871d" strokeWidth="0.8" />
        <text x="12" y="9" textAnchor="middle" fontSize="5.5" fontWeight="900" fill={C.night}>₹</text>
      </g>
      <g data-wallet fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="10" width="18" height="11" rx="2.5" fill="var(--color-surface, #fff)" />
        <path d="M8 10V9.5M16 10V9.5" />
        <path d="M21 14h-3.5a1.5 1.5 0 0 0 0 3H21" />
      </g>
      <path data-shine d="M20 4l.6 1.4L22 6l-1.4.6L20 8l-.6-1.4L18 6l1.4-.6z" fill={C.gold} opacity="0" />
    </svg>
  );
}

function FamilyArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-drop]", { y: -6, autoAlpha: 0 })
      .to("[data-drop]", { y: 4, autoAlpha: 1, duration: 0.5, stagger: 0.15, ease: "none" })
      .to("[data-drop]", { autoAlpha: 0, duration: 0.2, stagger: 0.15 }, "-=0.35")
      .to("[data-umb]", { rotation: -6, transformOrigin: "50% 100%", duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0)
      .fromTo("[data-heart]", { scale: 0.6 }, { scale: 1.15, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.4);
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g data-umb fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 10.5a9.5 7 0 0 1 19 0c-1.6-1-3.2-1-4.75 0-1.6-1-3.2-1-4.75 0-1.6-1-3.2-1-4.75 0-1.6-1-3.2-1-4.75 0z" />
        <path d="M12 3v1.5" />
      </g>
      <circle cx="9" cy="14.2" r="1.6" fill="currentColor" />
      <path d="M6.3 21v-1.6a2.7 2.7 0 0 1 5.4 0V21z" fill="currentColor" />
      <circle cx="15.2" cy="15.6" r="1.25" fill="currentColor" />
      <path d="M13.2 21v-1a2 2 0 0 1 4 0v1z" fill="currentColor" />
      <path data-heart d="M12 13.2c-.6-.8-1.9-.5-1.9.5 0 .9 1.9 1.9 1.9 1.9s1.9-1 1.9-1.9c0-1-1.3-1.3-1.9-.5z" fill={C.red} />
      {[1.2, 22.8].map((x) => (
        <line key={x} data-drop x1={x} y1="11" x2={x} y2="13" stroke={C.leafLight} strokeWidth="1.3" strokeLinecap="round" />
      ))}
    </svg>
  );
}

function WheelchairArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.to("[data-wheel]", { rotation: 360, svgOrigin: "10 16", duration: 1.6, ease: "power1.inOut" })
      .to("[data-chair]", { x: 2.5, duration: 0.8, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0)
      .fromTo("[data-help]", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(3)" }, 0.6)
      .to("[data-help]", { autoAlpha: 0, duration: 0.3 }, "+=0.6");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g data-chair fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="3.6" r="1.7" fill="currentColor" stroke="none" />
        <path d="M9 7v5h6l2.5 5h2" />
        <path d="M9 9.5h4.5" />
        <g data-wheel>
          <circle cx="10" cy="16" r="5" />
          <path d="M10 12.5v7M6.5 16h7" strokeWidth="1.1" />
        </g>
      </g>
      <g data-help>
        <circle cx="20" cy="5" r="3.4" fill={C.gold} />
        <path d="M20 3.4v3.2M18.4 5h3.2" stroke={C.night} strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function ClockArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo("[data-min]", { rotation: 0 }, { rotation: 360, svgOrigin: "12 13", duration: 1.2, ease: "power2.inOut" })
      .fromTo("[data-hr]", { rotation: 0 }, { rotation: 30, svgOrigin: "12 13", duration: 1.2, ease: "power2.inOut" }, 0)
      .fromTo("[data-badge]", { scale: 0 }, { scale: 1, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(3)" })
      .to("[data-badge]", { scale: 0, duration: 0.25 }, "+=0.9");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <circle cx="12" cy="13" r="8.5" />
        <path d="M10 2.5h4" />
        <line data-min x1="12" y1="13" x2="12" y2="7.5" />
        <line data-hr x1="12" y1="13" x2="15" y2="13" />
      </g>
      <g data-badge>
        <circle cx="19.5" cy="5" r="4" fill={C.leaf} />
        <text x="19.5" y="7" textAnchor="middle" fontSize="5.6" fontWeight="900" fill="#fff">1</text>
      </g>
    </svg>
  );
}

function BedArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo("[data-ecg]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "none" })
      .to("[data-ecg]", { strokeDashoffset: -1, duration: 0.6, ease: "none" })
      .fromTo("[data-zzz]", { y: 2, autoAlpha: 0 }, { y: -3, autoAlpha: 1, duration: 0.6, stagger: 0.2 }, 0.2)
      .to("[data-zzz]", { autoAlpha: 0, duration: 0.3 }, "-=0.2");
  }, 0.3);
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 9v11M2.5 16h19v4M21.5 16v-2.5a2 2 0 0 0-2-2h-8V16" />
        <circle cx="7" cy="13" r="1.7" />
        <rect x="12" y="2.5" width="9.5" height="6.5" rx="1.3" strokeWidth="1.5" />
      </g>
      <path data-ecg d="M13 6h2l.8-1.8 1.2 3.4.9-1.6H20.5" fill="none" stroke={C.red} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" />
      <text data-zzz x="5" y="9.5" fontSize="3.6" fontWeight="800" fill={C.gold}>z</text>
      <text data-zzz x="7.4" y="7.5" fontSize="3" fontWeight="800" fill={C.gold}>z</text>
    </svg>
  );
}

function RecoveryArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.to("[data-heart]", { scale: 1.12, transformOrigin: "50% 55%", duration: 0.16, yoyo: true, repeat: 3, ease: "sine.inOut" })
      .fromTo("[data-band]", { scale: 1, rotation: 0 }, { scale: 0, rotation: 45, transformOrigin: "50% 50%", duration: 0.4, ease: "back.in(2)" }, "+=0.2")
      .fromTo("[data-spark]", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, transformOrigin: "50% 50%", duration: 0.35, stagger: 0.1, ease: "back.out(3)" })
      .to("[data-spark]", { autoAlpha: 0, duration: 0.3 }, "+=0.6")
      .to("[data-band]", { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(2)" });
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <path
        data-heart
        d="M12 20.5s-8.5-5-8.5-11A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.5c0 6-8.5 11-8.5 11z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <g data-band>
        <rect x="7.5" y="10.8" width="9" height="3.6" rx="1.8" transform="rotate(-35 12 12.6)" fill={C.goldLight} stroke="#b8871d" strokeWidth="0.7" />
      </g>
      <path data-spark d="M20.5 3.5l.6 1.3 1.3.6-1.3.6-.6 1.3-.6-1.3-1.3-.6 1.3-.6z" fill={C.gold} />
      <path data-spark d="M3.5 2.5l.45 1 1 .45-1 .45-.45 1-.45-1-1-.45 1-.45z" fill={C.leaf} />
    </svg>
  );
}

const MINI = {
  coin: CoinArt,
  family: FamilyArt,
  wheelchair: WheelchairArt,
  clock: ClockArt,
  bed: BedArt,
  recovery: RecoveryArt,
};

export type AccidentIconName = keyof typeof MINI;

/** Lottie-style animated icon for the accident page. Size it with className (e.g. "h-6 w-6"). */
export function AccidentIcon({ name, className = "h-6 w-6" }: { name: AccidentIconName; className?: string }) {
  const Art = MINI[name];
  return (
    <span className={`inline-block ${className}`}>
      <Art />
    </span>
  );
}

/* ================================================================== */
/* Cover scene — shield with the four kinds of support around it       */
/* ================================================================== */

const SATS: { icon: AccidentIconName; label: string; pos: string; to: [number, number] }[] = [
  { icon: "family", label: "Accidental death", pos: "left-[4%] top-[8%]", to: [20, 20] },
  { icon: "wheelchair", label: "Disability", pos: "right-[4%] top-[8%]", to: [80, 20] },
  { icon: "bed", label: "Trauma care", pos: "left-[4%] top-[50%]", to: [20, 60] },
  { icon: "recovery", label: "Recovery", pos: "right-[4%] top-[50%]", to: [80, 60] },
];

export function CoverScene({ title, body }: { title: string; body: string }) {
  const root = useLoop<HTMLDivElement>((tl) => {
    tl.set("[data-link]", { strokeDashoffset: 1 })
      .set("[data-sat]", { scale: 0.8, autoAlpha: 0.5 })
      .fromTo("[data-shield]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" })
      .fromTo("[data-shield-fill]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, "-=0.3")
      .fromTo("[data-amt]", { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.5)" }, "-=0.2");
    [0, 1, 2, 3].forEach((i) => {
      tl.to(`[data-link='${i}']`, { strokeDashoffset: 0, duration: 0.45, ease: "power1.inOut" }).to(
        `[data-sat='${i}']`,
        { scale: 1, autoAlpha: 1, duration: 0.4, ease: "back.out(2.5)" },
        "-=0.1",
      );
    });
    tl.to("[data-ring]", { scale: 1.5, autoAlpha: 0, transformOrigin: "50% 50%", duration: 1.2, ease: "power1.out" }, "+=0.1")
      .set("[data-ring]", { scale: 1, autoAlpha: 0.6 })
      .to({}, { duration: 1.6 })
      .to("[data-link]", { strokeDashoffset: -1, duration: 0.5 })
      .to("[data-sat]", { scale: 0.8, autoAlpha: 0.5, duration: 0.3 }, "<");
  }, 0.4);

  return (
    <div ref={root} className="relative flex h-full min-h-[24rem] flex-col overflow-hidden rounded-[1.5rem] bg-brand-900 text-white">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_35%,#1f7a4a_0%,#0e3a22_60%,#0a2b19_100%)]" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.1] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(circle_at_50%_35%,#000_25%,transparent_70%)]"
      />

      <div className="relative h-64 shrink-0 sm:h-72">
        {/* connector lines */}
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {SATS.map((s, i) => (
            <line
              key={s.label}
              data-link={i}
              x1="50"
              y1="42"
              x2={s.to[0]}
              y2={s.to[1]}
              stroke={C.gold}
              strokeWidth="1.5"
              strokeDasharray="1"
              pathLength={1}
              vectorEffect="non-scaling-stroke"
              strokeOpacity="0.7"
            />
          ))}
        </svg>

        {/* shield */}
        <svg viewBox="0 0 120 130" className="absolute top-[42%] left-1/2 h-40 w-36 -translate-x-1/2 -translate-y-1/2 sm:h-44 sm:w-40" aria-hidden>
          <circle data-ring cx="60" cy="64" r="54" fill="none" stroke={C.gold} strokeOpacity="0.5" />
          <path data-shield-fill d="M60 10 L104 26 V62 C104 92 84 112 60 122 C36 112 16 92 16 62 V26 Z" fill={C.gold} fillOpacity="0.14" />
          <path
            data-shield
            d="M60 10 L104 26 V62 C104 92 84 112 60 122 C36 112 16 92 16 62 V26 Z"
            fill="none"
            stroke={C.gold}
            strokeWidth="3"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
          />
          <g data-amt>
            <text x="60" y="62" textAnchor="middle" fontSize="22" fontWeight="900" fill={C.white}>₹5L</text>
            <text x="60" y="78" textAnchor="middle" fontSize="8" fontWeight="700" fill={C.goldLight} letterSpacing="1.2">SUM COVERED</text>
          </g>
        </svg>

        {/* satellites */}
        {SATS.map((s, i) => (
          <div key={s.label} data-sat={i} className={`absolute ${s.pos} flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-1.5 pr-3 backdrop-blur-md`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold p-1.5 text-brand-900">
              <AccidentIcon name={s.icon} className="h-6 w-6" />
            </span>
            <span className="text-xs font-bold">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="relative mt-auto p-6 md:p-8">
        <p className="text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">{title}</p>
        <p className="mt-2 text-2xl leading-snug font-extrabold">{body}</p>
      </div>
    </div>
  );
}

/* ================================================================== */
/* Emergency route — call → ambulance → hospital                       */
/* ================================================================== */

const ROUTE = "M70 236 H140 V150 H258 V96 H284";

const EM_STEPS = [
  { icon: "phone" as const, label: "Call us" },
  { icon: "truck" as const, label: "Ambulance" },
  { icon: "bed" as const, label: "Cashless admit" },
];

export function EmergencyScene({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  const root = useLoop<HTMLDivElement>((tl, q) => {
    const path = q("[data-route]")[0] as SVGPathElement;
    const amb = q("[data-amb]")[0];
    const steps = q("[data-em-step]") as HTMLElement[];
    const statusText = q("[data-em-text]")[0] as HTMLElement;
    const len = path.getTotalLength();
    const pos = { p: 0 };
    const place = () => {
      const at = pos.p * len;
      const pt = path.getPointAtLength(at);
      const nx = path.getPointAtLength(Math.min(len, at + 2));
      const angle = (Math.atan2(nx.y - pt.y, nx.x - pt.x) * 180) / Math.PI;
      gsap.set(amb, { x: pt.x, y: pt.y, rotation: pos.p >= 1 ? 0 : angle, svgOrigin: "0 0" });
    };
    const stage = (i: number, text: string) => () => {
      steps.forEach((s, k) => {
        s.toggleAttribute("data-on", k <= i);
        s.toggleAttribute("data-now", k === i);
      });
      statusText.textContent = text;
    };

    tl.call(() => {
      pos.p = 0;
      place();
    })
      .call(stage(0, "Call received — we take over"))
      .set("[data-route]", { strokeDashoffset: 1 })
      .set("[data-amb]", { autoAlpha: 0 })
      .set("[data-fill]", { scaleX: 0, transformOrigin: "0% 50%" })
      .set("[data-arrive]", { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" })
      .to("[data-ring]", { scale: 2.4, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.9, repeat: 1, ease: "power1.out" })
      .to("[data-route]", { strokeDashoffset: 0, duration: 1.1, ease: "power1.inOut" }, "<0.3")
      .to("[data-fill]", { scaleX: 0.5, duration: 0.6 }, "<0.5")
      .call(stage(1, "Ambulance on the way"))
      .to("[data-amb]", { autoAlpha: 1, duration: 0.2 })
      .to(pos, { p: 1, duration: 2.6, ease: "power1.inOut", onUpdate: place }, "<")
      .to("[data-siren]", { autoAlpha: 0.15, duration: 0.15, yoyo: true, repeat: 17 }, "<")
      .to("[data-fill]", { scaleX: 1, duration: 0.6 })
      .call(stage(2, "Admitted — cashless treatment"))
      .to("[data-arrive]", { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(3)" }, "<")
      .to("[data-hosp]", { scale: 1.06, transformOrigin: "50% 100%", duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, "<")
      .to({}, { duration: 1.6 })
      .to("[data-amb], [data-arrive]", { autoAlpha: 0, duration: 0.3 });
  }, 0.4);

  return (
    <div ref={root} className="max-w-md rounded-[1.75rem] border border-line bg-surface p-2.5 shadow-[var(--shadow-lift)]">
      {/* map */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.3rem] bg-[#eef6f0]">
        <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
          {/* blocks + park */}
          <g fill="#dcebe0">
            <rect x="12" y="12" width="116" height="126" rx="10" />
            <rect x="152" y="12" width="94" height="126" rx="10" />
            <rect x="12" y="162" width="116" height="62" rx="10" />
            <rect x="152" y="162" width="94" height="128" rx="10" />
            <rect x="270" y="142" width="118" height="148" rx="10" />
            <rect x="12" y="248" width="116" height="42" rx="10" />
          </g>
          <rect x="20" y="20" width="100" height="70" rx="8" fill={C.leaf} opacity="0.16" />
          <g fill={C.leaf} opacity="0.45">
            <circle cx="46" cy="48" r="12" />
            <circle cx="72" cy="64" r="9" />
            <circle cx="96" cy="44" r="10" />
            <circle cx="196" cy="214" r="11" />
            <circle cx="330" cy="220" r="12" />
          </g>
          <g fill="#c9ddcf">
            {[0, 1, 2].map((i) => (
              <rect key={i} x={166 + i * 26} y="30" width="18" height="22" rx="3" />
            ))}
            {[0, 1].map((i) => (
              <rect key={i} x={290 + i * 40} y="170" width="28" height="30" rx="3" />
            ))}
          </g>

          {/* streets */}
          <path d="M0 150 H400 M140 0 V300 M258 0 V300 M0 236 H140" stroke="#fff" strokeWidth="18" fill="none" />
          <path d="M0 150 H400 M140 0 V300 M258 0 V300 M0 236 H140" stroke={C.line} strokeWidth="1.2" strokeDasharray="7 9" fill="none" />

          {/* hospital */}
          <g data-hosp>
            <rect x="284" y="40" width="96" height="84" rx="8" fill="#fff" stroke={C.green} strokeWidth="2" />
            <rect x="284" y="40" width="96" height="16" rx="7" fill={C.green} />
            <text x="332" y="51.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff" letterSpacing="0.8">
              HOSPITAL
            </text>
            <path d="M332 66v22M321 77h22" stroke={C.red} strokeWidth="5" strokeLinecap="round" />
            {[0, 1].map((r) =>
              [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={296 + c * 26} y={96 + r * 12} width="14" height="7" rx="1.5" fill={C.glass} />),
            )}
          </g>
          <g data-arrive>
            <circle cx="372" cy="44" r="11" fill={C.leaf} stroke="#fff" strokeWidth="2.5" />
            <path d="M366.8 44.2l3.4 3.4 6-6.2" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* route */}
          <path d={ROUTE} stroke={C.gold} strokeOpacity="0.22" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path
            data-route
            d={ROUTE}
            stroke={C.gold}
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
          />

          {/* accident spot */}
          <circle data-ring cx="70" cy="236" r="11" fill={C.red} opacity="0.35" />
          <path d="M70 236c-7-8-12-13-12-19a12 12 0 0 1 24 0c0 6-5 11-12 19z" fill={C.red} />
          <path d="M70 210v7M70 221v.5" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
          <g>
            <rect x="34" y="174" width="72" height="18" rx="9" fill="#fff" stroke={C.line} />
            <text x="70" y="186" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={C.red}>
              Accident spot
            </text>
          </g>

          {/* ambulance (top view) */}
          <g data-amb transform="translate(284 96)">
            <rect x="-14" y="-8" width="28" height="16" rx="4" fill="#fff" stroke={C.red} strokeWidth="2" />
            <rect x="6" y="-6" width="6" height="12" rx="2" fill={C.glass} />
            <path d="M-6 -4.5v9M-10.5 0h9" stroke={C.red} strokeWidth="2.6" strokeLinecap="round" />
            <rect data-siren x="0" y="-9.5" width="4" height="3" rx="1" fill={C.red} />
            <rect data-siren x="0" y="6.5" width="4" height="3" rx="1" fill={C.gold} />
          </g>
        </svg>

        {/* status */}
        <span
          aria-live="polite"
          className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-brand-900/90 px-3 py-1.5 text-[0.7rem] font-bold text-white shadow-lg backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
          </span>
          <span data-em-text>Admitted — cashless treatment</span>
        </span>

        {/* progress */}
        <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-line bg-surface/95 px-3 py-2.5 shadow-md backdrop-blur">
          <div className="relative mx-4 h-1 rounded-full bg-line">
            <span data-fill className="absolute inset-0 rounded-full bg-gold" />
          </div>
          <ol className="-mt-3 grid grid-cols-3">
            {EM_STEPS.map((s, i) => (
              <li
                key={s.label}
                data-em-step
                data-on=""
                {...(i === 2 ? { "data-now": "" } : {})}
                className={`group flex flex-col gap-1 text-[0.62rem] font-bold text-muted data-[on]:text-fg ${
                  i === 0 ? "items-start" : i === 2 ? "items-end" : "items-center"
                }`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-line bg-surface text-muted transition-colors group-data-[on]:border-gold group-data-[on]:bg-gold group-data-[on]:text-brand-900 group-data-[now]:ring-4 group-data-[now]:ring-gold/25">
                  <Icon name={s.icon} className="h-3 w-3" strokeWidth={2.4} />
                </span>
                {s.label}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* helpline */}
      <a href={phoneHref} className="group mt-2.5 flex items-center gap-3 rounded-[1.2rem] bg-brand-900 p-3 pr-4 text-white transition-colors hover:bg-brand-700">
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold text-brand-900">
          <span className="absolute inset-0 animate-ping rounded-xl bg-gold/40" />
          <Icon name="phone" className="relative h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.65rem] font-bold tracking-[0.12em] text-white/60 uppercase">Emergency helpline</span>
          <span className="block text-lg leading-tight font-extrabold">{phone}</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-gold transition-colors group-hover:bg-gold group-hover:text-brand-900">
          Call now <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
        </span>
      </a>
    </div>
  );
}

/* ================================================================== */
/* Peace of mind — family under an umbrella while it rains             */
/* ================================================================== */

const DROPS = Array.from({ length: 22 }, (_, i) => {
  const x = 14 + ((i * 47) % 372);
  const under = x > 108 && x < 292; // falls onto the canopy
  return { x, end: under ? 66 + Math.abs(200 - x) * 0.28 : 252, delay: (i * 0.37) % 1.4 };
});

export function UmbrellaScene({ children }: { children?: ReactNode }) {
  const root = useLoop<HTMLDivElement>((tl, q) => {
    q("[data-drop]").forEach((d) => {
      const end = Number((d as SVGElement).dataset.end);
      const delay = Number((d as SVGElement).dataset.delay);
      tl.fromTo(d, { y: 0, autoAlpha: 0.9 }, { y: end, duration: 0.9, ease: "power1.in" }, delay).to(d, { autoAlpha: 0, duration: 0.1 }, ">-0.05");
    });
    tl.to("[data-umb]", { rotation: -3, svgOrigin: "200 250", duration: 1.1, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0)
      .fromTo("[data-heart]", { scale: 0.85 }, { scale: 1.1, transformOrigin: "50% 50%", duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.4)
      .fromTo("[data-puddle]", { scale: 0.4, autoAlpha: 0.7 }, { scale: 1.3, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.8, stagger: 0.4 }, 0.8);
  }, 0);

  return (
    <div ref={root} className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(180deg,#dcebe0_0%,#eef6f0_70%)] shadow-[var(--shadow-lift)]">
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
        {/* clouds */}
        <g fill="#c4dccb">
          <ellipse cx="80" cy="28" rx="60" ry="20" />
          <ellipse cx="200" cy="18" rx="80" ry="22" />
          <ellipse cx="330" cy="30" rx="70" ry="20" />
        </g>
        {/* rain */}
        {DROPS.map((d, i) => (
          <line
            key={i}
            data-drop
            data-end={d.end}
            data-delay={d.delay}
            x1={d.x}
            y1="36"
            x2={d.x - 2}
            y2="46"
            stroke="#8fb9a0"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0"
          />
        ))}
        {/* ground */}
        <rect y="262" width="400" height="38" fill="#cfe3d5" />
        <ellipse data-puddle cx="70" cy="272" rx="22" ry="4" fill="none" stroke="#8fb9a0" strokeWidth="1.5" />
        <ellipse data-puddle cx="340" cy="276" rx="20" ry="4" fill="none" stroke="#8fb9a0" strokeWidth="1.5" />

        {/* umbrella */}
        <g data-umb>
          <path d="M200 76 V250" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M200 250 q0 10 -9 10" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M96 128 A104 64 0 0 1 304 128 Q278 114 252 128 Q226 114 200 128 Q174 114 148 128 Q122 114 96 128 Z" fill={C.gold} />
          <path d="M148 128 Q160 92 200 66 Q240 92 252 128" fill="none" stroke="#b8871d" strokeWidth="2" />
          <path d="M200 64 V128" stroke="#b8871d" strokeWidth="2" />
          <circle cx="200" cy="62" r="4" fill={C.deep} />
          {/* shield crest */}
          <path d="M200 84 L212 89 V98 C212 105 207 109 200 112 C193 109 188 105 188 98 V89 Z" fill={C.deep} />
          <path d="M200 91v13M193.5 97.5h13" stroke={C.goldLight} strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* family */}
        {[
          { x: 152, h: 1, shirt: C.green },
          { x: 186, h: 0.95, shirt: C.leaf },
          { x: 226, h: 0.7, shirt: C.gold },
          { x: 252, h: 0.62, shirt: "#2f8f6a" },
        ].map((p) => {
          const top = 262 - 92 * p.h;
          return (
            <g key={p.x}>
              <rect x={p.x - 9 * p.h} y={top + 30 * p.h} width={18 * p.h} height={44 * p.h} rx={8 * p.h} fill={p.shirt} />
              <rect x={p.x - 7 * p.h} y={top + 70 * p.h} width={5 * p.h} height={22 * p.h} rx="2" fill={C.ink} />
              <rect x={p.x + 2 * p.h} y={top + 70 * p.h} width={5 * p.h} height={22 * p.h} rx="2" fill={C.ink} />
              <circle cx={p.x} cy={top + 16 * p.h} r={12 * p.h} fill={C.skin} />
              <path d={`M${p.x - 12 * p.h} ${top + 14 * p.h} a${12 * p.h} ${12 * p.h} 0 0 1 ${24 * p.h} 0 q-${12 * p.h} -${5 * p.h} -${24 * p.h} 0z`} fill={C.hair} />
            </g>
          );
        })}
        {/* heart */}
        <path data-heart d="M200 156c-4-6-14-4-14 3 0 7 14 14 14 14s14-7 14-14c0-7-10-9-14-3z" fill={C.red} opacity="0.9" />
      </svg>
      {children}
    </div>
  );
}

/* ================================================================== */
/* "Included" stamp on a membership card                               */
/* ================================================================== */

export function IncludedStamp() {
  const root = useLoop<HTMLDivElement>((tl) => {
    tl.set("[data-stamp]", { scale: 2.2, rotation: -30, autoAlpha: 0 })
      .set("[data-card]", { y: 0 })
      .to("[data-stamp]", { scale: 1, rotation: -10, autoAlpha: 1, duration: 0.35, ease: "power4.in" })
      .to("[data-card]", { y: 3, duration: 0.08, yoyo: true, repeat: 1 })
      .fromTo("[data-dust]", { scale: 0.4, autoAlpha: 1 }, { scale: 1.6, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.5 }, "<")
      .to("[data-stamp]", { autoAlpha: 0, duration: 0.4 }, "+=2");
  }, 0.6);

  return (
    <div ref={root} className="relative mt-7 w-full max-w-xs" aria-hidden>
      <div data-card className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur">
        <div className="flex items-center justify-between text-[0.65rem] font-bold tracking-[0.16em] text-white/60 uppercase">
          <span>Membership</span>
          <span className="text-gold">Restore</span>
        </div>
        <div className="mt-3 space-y-2">
          {["Doctor consultations", "Lab tests & pharmacy", "Accident cover · ₹5 Lacs"].map((r, i) => (
            <div key={r} className="flex items-center gap-2 text-xs text-white/85">
              <span className={`flex h-4 w-4 items-center justify-center rounded-full ${i === 2 ? "bg-gold text-brand-900" : "bg-white/15 text-white"}`}>
                <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.2} />
              </span>
              <span className={i === 2 ? "font-bold text-gold" : ""}>{r}</span>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 120 120" className="absolute -right-3 -bottom-4 h-28 w-28">
          <circle data-dust cx="60" cy="60" r="44" fill="none" stroke={C.gold} strokeWidth="2" opacity="0" />
          <g data-stamp>
            <circle cx="60" cy="60" r="38" fill="none" stroke={C.gold} strokeWidth="3" />
            <circle cx="60" cy="60" r="31" fill="none" stroke={C.gold} strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="60" y="57" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.gold} letterSpacing="1">INCLUDED</text>
            <text x="60" y="72" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={C.goldLight}>₹0 add-on</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
