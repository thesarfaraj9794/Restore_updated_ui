"use client";

import { useLoop } from "@/lib/useLoop";
import Icon from "./ui/Icon";

/* Animated SVG art for the blood test page: lottie-style mini icons and section scenes. */

const C = {
  green: "#17663d",
  deep: "#0d4426",
  night: "#0a2b19",
  leaf: "#5fa033",
  leafLight: "#a7cf7a",
  gold: "#d9a72e",
  goldLight: "#f1d48a",
  blood: "#c8102e",
  bloodDark: "#8e0b20",
  skin: "#c98d6a",
  hair: "#2b211c",
  ink: "#1d2b24",
  line: "#cfdcd3",
  glass: "#dff0f7",
  white: "#ffffff",
};

const DROP = "M0 -9 C0 -9 -6 -2 -6 2.4 A6 6 0 0 0 6 2.4 C6 -2 0 -9 0 -9 Z";

/* ================================================================== */
/* Mini icons (24×24, currentColor)                                    */
/* ================================================================== */

function HomeArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.to("[data-door]", { scaleX: 0.15, transformOrigin: "0% 50%", duration: 0.45, ease: "power2.inOut" })
      .fromTo("[data-kit]", { x: -6, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.4 }, "-=0.1")
      .fromTo("[data-heart]", { scale: 0 }, { scale: 1, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)" })
      .to("[data-kit], [data-heart]", { autoAlpha: 0, duration: 0.3 }, "+=0.8")
      .to("[data-door]", { scaleX: 1, duration: 0.4 }, "<");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11L12 3.5 21 11" />
        <path d="M5 9.5V21h14V9.5" />
      </g>
      <rect data-door x="10" y="14" width="4.5" height="7" rx="0.6" fill="currentColor" />
      <g data-kit>
        <rect x="5.5" y="16" width="4" height="3.6" rx="0.8" fill={C.white} stroke={C.blood} strokeWidth="0.9" />
        <path d="M7.5 16.9v1.8M6.6 17.8h1.8" stroke={C.blood} strokeWidth="0.8" />
      </g>
      <path data-heart d="M19.5 3.2c-.6-.9-2.1-.6-2.1.6 0 1 2.1 2.2 2.1 2.2s2.1-1.2 2.1-2.2c0-1.2-1.5-1.5-2.1-.6z" fill={C.blood} />
    </svg>
  );
}

function ReportArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo("[data-ln]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, stagger: 0.15 })
      .fromTo("[data-ck]", { scale: 0 }, { scale: 1, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(3)" })
      .to("[data-ln]", { strokeDashoffset: -1, duration: 0.3, stagger: 0.08 }, "+=0.9")
      .to("[data-ck]", { scale: 0, duration: 0.25 }, "<");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2.5" width="13" height="19" rx="2.5" />
        {[8, 11.5, 15].map((y, i) => (
          <line key={y} data-ln x1="8" y1={y} x2={i === 2 ? 12 : 15} y2={y} pathLength={1} strokeDasharray="1" />
        ))}
      </g>
      <g data-ck>
        <circle cx="18.5" cy="18" r="4" fill={C.leaf} />
        <path d="M16.6 18.1l1.3 1.3 2.4-2.5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function LabArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-bub]", { y: 0, autoAlpha: 0 })
      .fromTo("[data-liq]", { scaleY: 0.3 }, { scaleY: 1, transformOrigin: "50% 100%", duration: 0.7, ease: "power1.inOut" })
      .to("[data-bub]", { y: -8, autoAlpha: 1, duration: 0.6, stagger: 0.18, ease: "sine.out" }, "-=0.3")
      .to("[data-bub]", { autoAlpha: 0, duration: 0.2, stagger: 0.18 }, "-=0.4")
      .to("[data-fl]", { rotation: 7, transformOrigin: "50% 100%", duration: 0.14, yoyo: true, repeat: 3, ease: "sine.inOut" })
      .to("[data-liq]", { scaleY: 0.3, duration: 0.5 }, "+=0.4");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <clipPath id="blood-flask-clip">
          <path d="M9.5 3.5v5.2L4.6 17.4A2.2 2.2 0 0 0 6.5 20.7h11a2.2 2.2 0 0 0 1.9-3.3l-4.9-8.7V3.5z" />
        </clipPath>
      </defs>
      <g data-fl>
        <g clipPath="url(#blood-flask-clip)">
          <rect data-liq x="3" y="12.5" width="18" height="9" fill={C.blood} opacity="0.85" />
        </g>
        <path
          d="M9.5 3.5v5.2L4.6 17.4A2.2 2.2 0 0 0 6.5 20.7h11a2.2 2.2 0 0 0 1.9-3.3l-4.9-8.7V3.5M8 3.5h8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {[11, 13.6, 12.2].map((cx, i) => (
        <circle key={i} data-bub cx={cx} cy={15 + i} r={1 - i * 0.15} fill="currentColor" opacity="0" />
      ))}
    </svg>
  );
}

function AwardArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.to("[data-medal]", { rotation: 12, transformOrigin: "50% 0%", duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" })
      .fromTo("[data-shine]", { x: -10, autoAlpha: 0 }, { x: 10, autoAlpha: 1, duration: 0.5, ease: "power1.inOut" }, 0.3)
      .to("[data-shine]", { autoAlpha: 0, duration: 0.15 })
      .fromTo("[data-star]", { scale: 0.5 }, { scale: 1.2, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 1 }, 0.5);
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <path d="M8 2.5l2.5 6M16 2.5l-2.5 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <g data-medal>
        <defs>
          <clipPath id="blood-medal-clip">
            <circle cx="12" cy="14.5" r="6.5" />
          </clipPath>
        </defs>
        <circle cx="12" cy="14.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
        <path data-star d="M12 11.3l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill={C.gold} />
        <g clipPath="url(#blood-medal-clip)">
          <rect data-shine x="9" y="6" width="3" height="18" fill="#fff" opacity="0" transform="rotate(20 12 14)" />
        </g>
      </g>
    </svg>
  );
}

function ClockArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo("[data-min]", { rotation: 0 }, { rotation: 360, svgOrigin: "12 13", duration: 1.3, ease: "power2.inOut" })
      .fromTo("[data-hr]", { rotation: 0 }, { rotation: 30, svgOrigin: "12 13", duration: 1.3, ease: "power2.inOut" }, 0)
      .fromTo("[data-ck]", { scale: 0 }, { scale: 1, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)" })
      .to("[data-ck]", { scale: 0, duration: 0.25 }, "+=0.8");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <circle cx="12" cy="13" r="8.5" />
        <path d="M10 2.5h4" />
        <line data-min x1="12" y1="13" x2="12" y2="7.5" />
        <line data-hr x1="12" y1="13" x2="15" y2="13" />
      </g>
      <g data-ck>
        <circle cx="19.5" cy="5" r="4" fill={C.leaf} />
        <path d="M17.6 5.1l1.3 1.3 2.4-2.5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function PercentArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.to("[data-tag]", { rotation: -14, svgOrigin: "18 5", duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" })
      .fromTo("[data-pc]", { scale: 0.6 }, { scale: 1.15, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 1, ease: "back.out(3)" }, 0.3)
      .fromTo("[data-sp]", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, transformOrigin: "50% 50%", duration: 0.3, stagger: 0.1 }, 0.6)
      .to("[data-sp]", { autoAlpha: 0, duration: 0.3 }, "+=0.5");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g data-tag fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
        <path d="M18 3.5h-6.4L3.3 11.8a1.6 1.6 0 0 0 0 2.3l6.6 6.6a1.6 1.6 0 0 0 2.3 0l8.3-8.3V6a2.5 2.5 0 0 0-2.5-2.5z" />
        <circle cx="16.5" cy="7.5" r="1.2" fill="currentColor" />
        <g data-pc strokeLinecap="round" strokeWidth="1.6">
          <path d="M9 15.5l4-4" />
          <circle cx="9.3" cy="11.8" r="0.9" />
          <circle cx="12.7" cy="15.2" r="0.9" />
        </g>
      </g>
      <path data-sp d="M21 15l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5z" fill={C.gold} opacity="0" />
      <path data-sp d="M4 3l.4.9.9.4-.9.4-.4.9-.4-.9-.9-.4.9-.4z" fill={C.leaf} opacity="0" />
    </svg>
  );
}

function CalendarArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo("[data-page]", { scaleY: 1 }, { scaleY: 0, transformOrigin: "50% 0%", duration: 0.3, ease: "power2.in" })
      .set("[data-page]", { scaleY: 1 })
      .fromTo("[data-ck]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.35 })
      .fromTo("[data-dot]", { scale: 0 }, { scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(3)" })
      .to("[data-ck]", { strokeDashoffset: -1, duration: 0.3 }, "+=0.9")
      .to("[data-dot]", { scale: 0, duration: 0.2 }, "<");
  });
  return (
    <svg ref={root} viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
        <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
      </g>
      <rect data-page x="4" y="10.5" width="16" height="9.5" rx="1.5" fill="currentColor" opacity="0.12" />
      <path data-ck d="M8.5 15l2.3 2.3 4.7-4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" />
      <circle data-dot cx="19.5" cy="4.5" r="3" fill={C.blood} />
    </svg>
  );
}

const MINI = {
  home: HomeArt,
  report: ReportArt,
  lab: LabArt,
  award: AwardArt,
  clock: ClockArt,
  percent: PercentArt,
  calendar: CalendarArt,
};

export type BloodIconName = keyof typeof MINI;

/** Lottie-style animated icon for the blood test page. Size it with className. */
export function BloodIcon({ name, className = "h-6 w-6" }: { name: BloodIconName; className?: string }) {
  const Art = MINI[name];
  return (
    <span className={`inline-block ${className}`}>
      <Art />
    </span>
  );
}

/* ================================================================== */
/* Hero — booked → home visit → sample → lab → report                  */
/* ================================================================== */

const STAGES = [
  { text: "Test booked", icon: "calendar" },
  { text: "Phlebotomist at your door", icon: "home" },
  { text: "Sample collected · sealed kit", icon: "flask" },
  { text: "Analysing at partner lab", icon: "activity" },
  { text: "Report ready on your phone", icon: "check" },
] as const;

const REPORT = [
  { name: "Haemoglobin", to: 0.58 },
  { name: "WBC count", to: 0.5 },
  { name: "Platelets", to: 0.64 },
];

export function BloodHeroVisual() {
  const root = useLoop<HTMLDivElement>((tl, q) => {
    const text = q("[data-st-text]")[0] as HTMLElement;
    const icons = q("[data-st-icon]") as HTMLElement[];
    const stage = (i: number) => () => {
      text.textContent = STAGES[i].text;
      icons.forEach((el, k) => el.classList.toggle("hidden", k !== i));
    };

    tl.call(stage(0))
      .set("[data-ph]", { x: -60, autoAlpha: 1 })
      .set("[data-door]", { scaleX: 1, transformOrigin: "0% 50%" })
      .set("[data-tube]", { x: 0, y: 0, autoAlpha: 1 })
      .set("[data-liq]", { scaleY: 0, transformOrigin: "50% 100%" })
      .set("[data-cap]", { y: -26, autoAlpha: 0 })
      .set("[data-fall]", { y: -40, autoAlpha: 0 })
      .set("[data-bar]", { scaleY: 0.2, transformOrigin: "50% 100%" })
      .set("[data-row-fill]", { scaleX: 0, transformOrigin: "0% 50%" })
      .set("[data-ok]", { scale: 0, autoAlpha: 0 })
      .set("[data-phone]", { y: 20, autoAlpha: 0 })
      .fromTo("[data-cal]", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(3)" })
      .to("[data-cal]", { autoAlpha: 0, y: -10, duration: 0.3 }, "+=0.5")

      // home visit
      .call(stage(1))
      .to("[data-ph]", { x: 0, duration: 1.4, ease: "power1.inOut" })
      .fromTo("[data-ph-leg='1']", { rotation: 18 }, { rotation: -18, svgOrigin: "0 -16", duration: 0.28, yoyo: true, repeat: 4, ease: "sine.inOut" }, "<")
      .fromTo("[data-ph-leg='2']", { rotation: -18 }, { rotation: 18, svgOrigin: "0 -16", duration: 0.28, yoyo: true, repeat: 4, ease: "sine.inOut" }, "<")
      .to("[data-door]", { scaleX: 0.15, duration: 0.45, ease: "power2.inOut" })

      // sample collected
      .call(stage(2))
      .to("[data-fall]", { y: 0, autoAlpha: 1, duration: 0.5, ease: "power2.in" })
      .to("[data-fall]", { autoAlpha: 0, duration: 0.1 })
      .to("[data-liq]", { scaleY: 1, duration: 0.8, ease: "power1.inOut" }, "<")
      .to("[data-cap]", { y: 0, autoAlpha: 1, duration: 0.4, ease: "bounce.out" })
      .to("[data-door]", { scaleX: 1, duration: 0.4 }, "<")
      .to("[data-ph]", { autoAlpha: 0, duration: 0.3 }, "<")

      // lab
      .call(stage(3))
      .to("[data-tube]", { x: 160, y: -6, duration: 0.9, ease: "power2.inOut" })
      .to("[data-tube]", { y: 50, duration: 0.5, ease: "power2.in" })
      .to("[data-rotor]", { rotation: 1080, svgOrigin: "306 176", duration: 1.8, ease: "power2.inOut" })
      .to("[data-bar]", { scaleY: 1, duration: 0.35, stagger: { each: 0.08, yoyo: true, repeat: 3 } }, "<")
      .to("[data-led]", { autoAlpha: 0.2, duration: 0.15, yoyo: true, repeat: 9 }, "<")

      // report
      .call(stage(4))
      .to("[data-phone]", { y: 0, autoAlpha: 1, duration: 0.5, ease: "back.out(2)" })
      .to("[data-row-fill]", { scaleX: (i) => REPORT[i].to, duration: 0.8, stagger: 0.15, ease: "power3.out" }, "<")
      .to("[data-ok]", { scale: 1, autoAlpha: 1, duration: 0.35, stagger: 0.15, ease: "back.out(3)" }, "<0.5")
      .to({}, { duration: 2 })
      .to("[data-phone]", { autoAlpha: 0, duration: 0.3 });
  }, 0.4);

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[36rem]">
      <div className="rounded-[2.4rem] border border-line bg-surface p-2.5 shadow-[var(--shadow-lift)]">
        {/* scene */}
        <div className="relative overflow-hidden rounded-[1.9rem]">
          <svg viewBox="0 0 400 250" className="block h-auto w-full" role="img" aria-label="A phlebotomist collects a blood sample at home, it is analysed at a lab and the report reaches your phone">
            <defs>
              <linearGradient id="bt-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f3f8f4" />
                <stop offset="1" stopColor="#dcebe0" />
              </linearGradient>
              <clipPath id="bt-tube-clip">
                <path d="M190 96 V164 a10 10 0 0 0 20 0 V96 Z" />
              </clipPath>
            </defs>
            <rect width="400" height="250" fill="url(#bt-sky)" />
            {/* soft blobs */}
            <circle cx="200" cy="120" r="70" fill={C.blood} opacity="0.05" />
            <circle cx="60" cy="50" r="26" fill={C.goldLight} opacity="0.5" />
            {/* floor */}
            <rect y="204" width="400" height="46" fill="#cfe3d5" />
            <path d="M0 204 H400" stroke="#b9d4c1" strokeWidth="2" />

            {/* house */}
            <g>
              <path d="M14 116 L66 74 L118 116 Z" fill={C.green} />
              <rect x="24" y="114" width="84" height="90" fill="#fff" stroke={C.line} />
              <rect x="34" y="130" width="18" height="16" rx="2" fill={C.glass} />
              <rect x="80" y="130" width="18" height="16" rx="2" fill={C.glass} />
              <rect x="54" y="156" width="26" height="48" fill={C.night} />
              <rect data-door x="54" y="156" width="26" height="48" fill="#b8871d" />
              <circle cx="75" cy="181" r="1.6" fill={C.night} />
              <g data-cal>
                <rect x="88" y="78" width="30" height="28" rx="5" fill="#fff" stroke={C.green} strokeWidth="2" />
                <rect x="88" y="78" width="30" height="8" rx="4" fill={C.green} />
                <path d="M96 96l4 4 8-8" fill="none" stroke={C.green} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>

            {/* phlebotomist */}
            <g data-ph>
              <g transform="translate(100 204)">
                <line data-ph-leg="1" x1="0" y1="-16" x2="-2" y2="0" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
                <line data-ph-leg="2" x1="0" y1="-16" x2="2" y2="0" stroke="#33463c" strokeWidth="4" strokeLinecap="round" />
                <path d="M-8 -14 V-30 a8 8 0 0 1 16 0 V-14 Z" fill="#fff" stroke={C.line} />
                <path d="M0 -36 V-22" stroke={C.leaf} strokeWidth="1.6" />
                <circle cx="0" cy="-42" r="6" fill={C.skin} />
                <path d="M-6 -43 a6 6 0 0 1 12 0 q-6 -3 -12 0z" fill={C.hair} />
                <rect x="-6.5" y="-48.5" width="13" height="4" rx="2" fill={C.leafLight} />
                {/* kit */}
                <rect x="8" y="-20" width="12" height="10" rx="2" fill="#fff" stroke={C.blood} strokeWidth="1.4" />
                <path d="M14 -17.5v5M11.5 -15h5" stroke={C.blood} strokeWidth="1.4" />
              </g>
            </g>

            {/* falling drop */}
            <g data-fall transform="translate(200 84)">
              <path d={DROP} fill={C.blood} />
            </g>

            {/* tube */}
            <g data-tube>
              <g clipPath="url(#bt-tube-clip)">
                <rect data-liq x="188" y="110" width="24" height="70" fill={C.blood} />
                <rect x="194" y="112" width="3" height="54" fill="#fff" opacity="0.3" />
              </g>
              <path d="M190 96 V164 a10 10 0 0 0 20 0 V96" fill="none" stroke={C.ink} strokeOpacity="0.6" strokeWidth="2" />
              <rect x="191" y="128" width="18" height="18" rx="2" fill="#fff" opacity="0.92" />
              <path d="M194 133h12M194 137h12M194 141h7" stroke={C.line} strokeWidth="1.4" strokeLinecap="round" />
              <rect data-cap x="186" y="88" width="28" height="11" rx="3" fill={C.green} />
            </g>

            {/* analyser (drawn after the tube so the tube slides in behind it) */}
            <g>
              <rect x="262" y="96" width="126" height="108" rx="12" fill="#fff" stroke={C.line} strokeWidth="1.5" />
              <rect x="272" y="106" width="70" height="42" rx="6" fill={C.night} />
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} data-bar x={280 + i * 12} y="114" width="7" height="28" rx="2" fill={i === 2 ? C.gold : C.leafLight} />
              ))}
              <rect x="352" y="104" width="28" height="44" rx="5" fill="#eef4f0" stroke={C.line} />
              <rect x="358" y="100" width="16" height="6" rx="2" fill={C.ink} />
              <circle data-led cx="366" cy="160" r="4" fill={C.leaf} />
              <g data-rotor>
                <circle cx="306" cy="176" r="16" fill="#eef4f0" stroke={C.line} />
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <circle
                    key={a}
                    cx={306 + Math.cos((a * Math.PI) / 180) * 10}
                    cy={176 + Math.sin((a * Math.PI) / 180) * 10}
                    r="2.6"
                    fill={a === 0 ? C.blood : C.line}
                  />
                ))}
              </g>
              <text x="325" y="198" fontSize="7" fontWeight="800" fill={C.green} letterSpacing="0.6">
                LAB
              </text>
            </g>

            {/* phone with report */}
            <g data-phone>
              <rect x="300" y="20" width="62" height="64" rx="10" fill={C.night} />
              <rect x="305" y="26" width="52" height="52" rx="6" fill="#fff" />
              <circle cx="317" cy="38" r="6" fill={C.leaf} />
              <path d="M314.3 38.2l2 2 3.8-3.9" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M327 35h24M327 41h16M311 52h40M311 59h32M311 66h36" stroke={C.line} strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>

          {/* status + chip */}
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <span
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full bg-brand-900/90 px-3 py-1.5 text-[0.7rem] font-bold text-white shadow-lg backdrop-blur"
            >
              {STAGES.map((s, i) => (
                <span key={s.text} data-st-icon className={i === 4 ? "" : "hidden"}>
                  <Icon name={s.icon} className="h-3.5 w-3.5 text-gold" />
                </span>
              ))}
              <span data-st-text>{STAGES[4].text}</span>
            </span>
          </div>
        </div>

        {/* report card */}
        <div className="relative mt-2.5 overflow-hidden rounded-[1.6rem] bg-brand-900 p-5 text-white sm:p-6">
          <span aria-hidden className="absolute -top-16 -right-16 h-44 w-44 rounded-full border border-gold/25" />
          <div className="relative flex items-center justify-between gap-3">
            <div>
              <p className="text-[0.62rem] font-bold tracking-[0.14em] text-white/60 uppercase">Sample report</p>
              <p className="mt-0.5 text-lg font-extrabold">Complete Blood Count</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf/25 px-2.5 py-1 text-[0.65rem] font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> Digital report
            </span>
          </div>
          <ul className="relative mt-4 space-y-2.5">
            {REPORT.map((r) => (
              <li key={r.name} className="grid grid-cols-[6.5rem_minmax(0,1fr)_auto] items-center gap-3 text-xs">
                <span className="font-semibold text-white/80">{r.name}</span>
                <span className="relative h-2 rounded-full bg-white/10">
                  <span aria-hidden className="absolute inset-y-0 left-[35%] w-[40%] rounded-full bg-leaf/25" />
                  <span data-row-fill className="absolute inset-y-0 left-0 rounded-full bg-gold" style={{ width: "100%", transform: `scaleX(${r.to})`, transformOrigin: "0% 50%" }} />
                </span>
                <span data-ok className="inline-flex items-center gap-1 rounded-full bg-leaf/25 px-2 py-0.5 text-[0.6rem] font-bold text-[#c7e6a4]">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} /> In range
                </span>
              </li>
            ))}
          </ul>
          <p className="relative mt-3 text-[0.62rem] text-white/45">Illustration only — your actual values come in your lab report.</p>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* Feature scenes (replace the photo on each feature card)             */
/* ================================================================== */

function HomeScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-p]", { x: -70 })
      .set("[data-kit-open]", { scaleY: 0, transformOrigin: "50% 100%" })
      .set("[data-seal]", { scale: 0, transformOrigin: "50% 50%" })
      .to("[data-p]", { x: 0, duration: 1.3, ease: "power1.inOut" })
      .fromTo("[data-leg='1']", { rotation: 18 }, { rotation: -18, svgOrigin: "0 -14", duration: 0.26, yoyo: true, repeat: 4 }, "<")
      .fromTo("[data-leg='2']", { rotation: -18 }, { rotation: 18, svgOrigin: "0 -14", duration: 0.26, yoyo: true, repeat: 4 }, "<")
      .to("[data-dr]", { scaleX: 0.15, transformOrigin: "0% 50%", duration: 0.4 })
      .to("[data-kit-open]", { scaleY: 1, duration: 0.4, ease: "back.out(2)" })
      .to("[data-seal]", { scale: 1, duration: 0.4, ease: "back.out(3)" })
      .to({}, { duration: 1.2 })
      .to("[data-dr]", { scaleX: 1, duration: 0.4 });
  }, 0.4);
  return (
    <svg ref={root} viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <rect width="320" height="200" fill="#eef6f0" />
      <circle cx="270" cy="40" r="22" fill={C.goldLight} opacity="0.6" />
      <rect y="168" width="320" height="32" fill="#cfe3d5" />
      <path d="M150 96 L210 52 L270 96 Z" fill={C.green} />
      <rect x="160" y="94" width="100" height="74" fill="#fff" stroke={C.line} />
      <rect x="172" y="108" width="20" height="16" rx="2" fill={C.glass} />
      <rect x="228" y="108" width="20" height="16" rx="2" fill={C.glass} />
      <rect x="198" y="124" width="26" height="44" fill={C.night} />
      <rect data-dr x="198" y="124" width="26" height="44" fill="#b8871d" />
      <g data-p>
        <g transform="translate(150 168)">
          <line data-leg="1" x1="0" y1="-14" x2="-2" y2="0" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
          <line data-leg="2" x1="0" y1="-14" x2="2" y2="0" stroke="#33463c" strokeWidth="4" strokeLinecap="round" />
          <path d="M-8 -12 V-28 a8 8 0 0 1 16 0 V-12 Z" fill="#fff" stroke={C.line} />
          <circle cx="0" cy="-40" r="6" fill={C.skin} />
          <path d="M-6 -41 a6 6 0 0 1 12 0 q-6 -3 -12 0z" fill={C.hair} />
          <rect x="-6.5" y="-46.5" width="13" height="4" rx="2" fill={C.leafLight} />
        </g>
      </g>
      {/* sealed kit */}
      <g>
        <rect x="40" y="128" width="62" height="40" rx="6" fill="#fff" stroke={C.blood} strokeWidth="2" />
        <path d="M71 136v14M64 143h14" stroke={C.blood} strokeWidth="3" strokeLinecap="round" />
        <g data-kit-open>
          <rect x="48" y="104" width="10" height="24" rx="5" fill={C.glass} stroke={C.ink} strokeOpacity="0.4" />
          <rect x="62" y="108" width="10" height="20" rx="5" fill={C.glass} stroke={C.ink} strokeOpacity="0.4" />
          <rect x="48" y="102" width="10" height="5" rx="2" fill={C.green} />
          <rect x="62" y="106" width="10" height="5" rx="2" fill={C.gold} />
        </g>
        <g data-seal>
          <circle cx="98" cy="128" r="11" fill={C.leaf} stroke="#fff" strokeWidth="2.5" />
          <path d="M93.2 128.2l3.2 3.2 5.6-5.8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

function ReportScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-l]", { strokeDashoffset: 1 })
      .set("[data-b]", { scaleY: 0, transformOrigin: "50% 100%" })
      .set("[data-notif]", { y: -14, autoAlpha: 0 })
      .to("[data-notif]", { y: 0, autoAlpha: 1, duration: 0.5, ease: "back.out(2)" })
      .to("[data-phone]", { rotation: 4, svgOrigin: "160 180", duration: 0.07, yoyo: true, repeat: 5 }, "<")
      .to("[data-l]", { strokeDashoffset: 0, duration: 0.35, stagger: 0.12 })
      .to("[data-b]", { scaleY: 1, duration: 0.4, stagger: 0.08, ease: "back.out(2)" }, "<0.2")
      .to({}, { duration: 1.4 })
      .to("[data-notif]", { autoAlpha: 0, duration: 0.3 });
  }, 0.4);
  return (
    <svg ref={root} viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <rect width="320" height="200" fill="#eef6f0" />
      <circle cx="60" cy="150" r="40" fill={C.leaf} opacity="0.12" />
      <circle cx="270" cy="50" r="30" fill={C.gold} opacity="0.14" />
      <g data-phone>
        <rect x="118" y="22" width="84" height="164" rx="14" fill={C.night} />
        <rect x="124" y="32" width="72" height="146" rx="8" fill="#fff" />
        <rect x="148" y="26" width="24" height="3" rx="1.5" fill="#33463c" />
        <text x="132" y="50" fontSize="8" fontWeight="800" fill={C.green}>Blood report</text>
        {[62, 72, 82].map((y, i) => (
          <line key={y} data-l x1="132" y1={y} x2={i === 2 ? 168 : 188} y2={y} stroke={C.line} strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
        ))}
        <rect x="132" y="94" width="56" height="54" rx="6" fill="#f3f8f4" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} data-b x={138 + i * 10} y={102 + [16, 8, 20, 4, 12][i]} width="6" height={40 - [16, 8, 20, 4, 12][i]} rx="2" fill={i === 3 ? C.gold : C.leaf} />
        ))}
        <rect x="132" y="156" width="56" height="14" rx="7" fill={C.green} />
        <text x="160" y="166" textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">Download PDF</text>
      </g>
      <g data-notif>
        <rect x="186" y="40" width="112" height="34" rx="12" fill="#fff" stroke={C.line} />
        <circle cx="204" cy="57" r="9" fill={C.leaf} />
        <path d="M199.8 57.2l2.8 2.8 5-5.2" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="218" y="54" fontSize="8.5" fontWeight="800" fill={C.ink}>Report ready</text>
        <text x="218" y="65" fontSize="7" fill="#6b7d73">Tap to view</text>
      </g>
    </svg>
  );
}

function LabScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-lens]", { x: -90 })
      .set("[data-tk]", { scale: 0, transformOrigin: "50% 50%" })
      .to("[data-lens]", { x: 90, duration: 2.2, ease: "power1.inOut" })
      .to("[data-tk]", { scale: 1, duration: 0.3, stagger: 0.55, ease: "back.out(3)" }, 0.45)
      .fromTo("[data-bubble]", { y: 0, autoAlpha: 0 }, { y: -26, autoAlpha: 1, duration: 0.8, stagger: 0.2, ease: "sine.out" }, 0)
      .to("[data-bubble]", { autoAlpha: 0, duration: 0.2, stagger: 0.2 }, 0.7)
      .to({}, { duration: 0.8 })
      .to("[data-tk]", { scale: 0, duration: 0.25 });
  }, 0.3);
  const tubes = [100, 160, 220];
  return (
    <svg ref={root} viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <rect width="320" height="200" fill="#eef6f0" />
      <circle cx="160" cy="100" r="80" fill={C.blood} opacity="0.04" />
      {/* rack */}
      <rect x="70" y="140" width="180" height="14" rx="4" fill={C.green} />
      <rect x="78" y="154" width="8" height="24" fill={C.deep} />
      <rect x="234" y="154" width="8" height="24" fill={C.deep} />
      {tubes.map((x, i) => (
        <g key={x}>
          <rect x={x - 10} y={66 + i * 4} width="20" height={78 - i * 4} rx="10" fill="#fff" stroke={C.ink} strokeOpacity="0.4" strokeWidth="1.5" />
          <rect x={x - 8} y={100 + i * 4} width="16" height={42 - i * 4} rx="8" fill={C.blood} opacity={0.9 - i * 0.15} />
          <rect x={x - 12} y={60 + i * 4} width="24" height="9" rx="3" fill={[C.green, C.gold, C.leaf][i]} />
          <circle data-bubble cx={x - 2} cy={128} r="2" fill="#fff" opacity="0" />
          <g data-tk>
            <circle cx={x + 12} cy={56 + i * 4} r="8" fill={C.leaf} stroke="#fff" strokeWidth="2" />
            <path d={`M${x + 8.6} ${56 + i * 4}l2.4 2.4 4.2-4.4`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      {/* magnifier sweep */}
      <g data-lens>
        <circle cx="160" cy="104" r="26" fill="#fff" fillOpacity="0.25" stroke={C.night} strokeWidth="4" />
        <path d="M178 122 L196 140" stroke={C.night} strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const SCENES = { home: HomeScene, report: ReportScene, lab: LabScene };

export function BloodFeatureScene({ kind }: { kind: keyof typeof SCENES }) {
  const Scene = SCENES[kind];
  return <Scene />;
}

/* ================================================================== */
/* CBC credit drops that fill one by one                               */
/* ================================================================== */

export function DropMeter({ count, total = 5 }: { count: number; total?: number }) {
  const root = useLoop<HTMLSpanElement>((tl) => {
    tl.set("[data-full]", { scale: 0, transformOrigin: "50% 100%" })
      .to("[data-full]", { scale: 1, duration: 0.35, stagger: 0.18, ease: "back.out(2.5)" })
      .to({}, { duration: 2 });
  }, 0.2);
  return (
    <span ref={root} className="mt-3 flex gap-1" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <svg key={i} viewBox="0 0 24 32" className="h-3.5 w-2.5">
          <path d="M12 0C12 0 0 13.5 0 20.5 0 27 5.4 32 12 32s12-5 12-11.5C24 13.5 12 0 12 0Z" fill="rgba(255,255,255,0.15)" />
          {i < count && <path data-full d="M12 0C12 0 0 13.5 0 20.5 0 27 5.4 32 12 32s12-5 12-11.5C24 13.5 12 0 12 0Z" fill="#e3232f" />}
        </svg>
      ))}
    </span>
  );
}

/* ================================================================== */
/* Book card — drops fall into a tube                                  */
/* ================================================================== */

export function TubeDrip({ className = "" }: { className?: string }) {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-lv]", { scaleY: 0.25, transformOrigin: "50% 100%" });
    [0, 1, 2].forEach((i) => {
      tl.fromTo("[data-d]", { y: -30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: "power2.in" })
        .to("[data-d]", { autoAlpha: 0, duration: 0.08 })
        .to("[data-lv]", { scaleY: 0.25 + (i + 1) * 0.25, duration: 0.35, ease: "back.out(2)" }, "<")
        .fromTo("[data-ripple]", { scale: 0.4, autoAlpha: 0.8 }, { scale: 1.4, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.4 }, "<");
    });
    tl.to({}, { duration: 1 });
  }, 0.3);
  return (
    <svg ref={root} viewBox="0 0 80 140" className={className} aria-hidden>
      <defs>
        <clipPath id="bt-drip-clip">
          <path d="M26 30 V112 a14 14 0 0 0 28 0 V30 Z" />
        </clipPath>
      </defs>
      <g data-d transform="translate(40 14)">
        <path d={DROP} fill={C.blood} />
      </g>
      <g clipPath="url(#bt-drip-clip)">
        <rect data-lv x="24" y="34" width="32" height="96" fill={C.blood} opacity="0.9" />
      </g>
      <ellipse data-ripple cx="40" cy="60" rx="12" ry="3" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0" />
      <path d="M26 30 V112 a14 14 0 0 0 28 0 V30" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2.5" />
      <rect x="22" y="22" width="36" height="10" rx="3" fill={C.gold} />
    </svg>
  );
}
