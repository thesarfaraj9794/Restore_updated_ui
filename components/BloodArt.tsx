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
/* Hero — live tracking card + report preview                          */
/* ================================================================== */

const TRACK = [
  { icon: "calendar", label: "Booked" },
  { icon: "home", label: "Sample collected" },
  { icon: "flask", label: "At the lab" },
  { icon: "file", label: "Report ready" },
] as const;

const REPORT = [
  { name: "Haemoglobin", to: 0.58 },
  { name: "WBC count", to: 0.5 },
  { name: "Platelets", to: 0.64 },
];

export function BloodHeroVisual() {
  const root = useLoop<HTMLDivElement>((tl, q) => {
    const steps = q("[data-trk]") as HTMLElement[];
    const status = q("[data-trk-status]")[0] as HTMLElement;
    const mark = (i: number) => () => {
      steps.forEach((s, k) => {
        s.toggleAttribute("data-done", k < i || (i === TRACK.length - 1 && k === i));
        s.toggleAttribute("data-now", k === i && i < TRACK.length - 1);
      });
      status.textContent = TRACK[i].label;
    };

    tl.call(mark(0))
      .set("[data-trk-fill]", { scaleX: 0, transformOrigin: "0% 50%" })
      .set("[data-row-fill]", { scaleX: 0, transformOrigin: "0% 50%" })
      .set("[data-ok]", { scale: 0, autoAlpha: 0 })
      .set("[data-report]", { autoAlpha: 0.55 });
    TRACK.slice(1).forEach((_, i) => {
      tl.to("[data-trk-fill]", { scaleX: (i + 1) / (TRACK.length - 1), duration: 0.9, ease: "power2.inOut" }, "+=0.7").call(mark(i + 1));
    });
    tl.to("[data-report]", { autoAlpha: 1, duration: 0.4 })
      .to("[data-row-fill]", { scaleX: (i) => REPORT[i].to, duration: 0.9, stagger: 0.15, ease: "power3.out" }, "<")
      .to("[data-ok]", { scale: 1, autoAlpha: 1, duration: 0.35, stagger: 0.15, ease: "back.out(3)" }, "<0.5")
      .to({}, { duration: 2.4 });
  }, 0.3);

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[34rem] py-6">
      {/* tracking card */}
      <div className="relative rounded-[1.75rem] border border-line bg-surface p-5 shadow-[var(--shadow-lift)] sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c8102e]/10">
              <TubeDrip className="h-9 w-6" />
            </span>
            <div>
              <p className="text-[0.62rem] font-bold tracking-[0.14em] text-muted uppercase">Home collection</p>
              <p className="font-extrabold text-fg">Blood test booking</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-2.5 py-1 text-[0.65rem] font-semibold text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-leaf" />
            </span>
            <span data-trk-status aria-live="polite">
              Report ready
            </span>
          </span>
        </div>

        {/* tracker */}
        <div className="relative mt-6">
          <div className="absolute top-4 right-[12.5%] left-[12.5%] h-1 rounded-full bg-line">
            <span data-trk-fill className="absolute inset-0 rounded-full bg-brand" />
          </div>
          <ol className="relative grid grid-cols-4">
            {TRACK.map((t) => (
              <li key={t.label} data-trk data-done="" className="group flex flex-col items-center text-center">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-line bg-surface text-muted transition-colors duration-300 group-data-[done]:border-brand group-data-[done]:bg-brand group-data-[done]:text-white group-data-[now]:border-brand group-data-[now]:text-brand dark:group-data-[now]:text-gold">
                  <span aria-hidden className="absolute -inset-1.5 hidden animate-ping rounded-full border-2 border-brand/40 group-data-[now]:block" />
                  <span className="group-data-[done]:hidden">
                    <Icon name={t.icon} className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                  <span className="hidden group-data-[done]:block">
                    <Icon name="check" className="h-4 w-4" strokeWidth={3} />
                  </span>
                </span>
                <span className="mt-2 text-[0.68rem] leading-tight font-semibold text-muted group-data-[done]:text-fg group-data-[now]:text-fg">
                  {t.label}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* report */}
        <div data-report className="mt-6 rounded-2xl bg-brand-900 p-4 text-white sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="font-extrabold">Complete Blood Count</p>
            <span className="inline-flex items-center gap-1 text-[0.65rem] font-bold text-gold">
              <Icon name="file" className="h-3.5 w-3.5" /> Digital report
            </span>
          </div>
          <ul className="mt-3.5 space-y-2.5">
            {REPORT.map((r) => (
              <li key={r.name} className="grid grid-cols-[6rem_minmax(0,1fr)_auto] items-center gap-3 text-xs">
                <span className="font-semibold text-white/80">{r.name}</span>
                <span className="relative h-1.5 rounded-full bg-white/10">
                  <span aria-hidden className="absolute inset-y-0 left-[35%] w-[40%] rounded-full bg-leaf/30" />
                  <span
                    data-row-fill
                    className="absolute inset-y-0 left-0 w-full rounded-full bg-gold"
                    style={{ transform: `scaleX(${r.to})`, transformOrigin: "0% 50%" }}
                  />
                </span>
                <span data-ok className="inline-flex items-center gap-1 text-[0.62rem] font-bold text-[#c7e6a4]">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} /> In range
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.6rem] text-white/40">Illustration only — your values come in your lab report.</p>
        </div>
      </div>

      {/* floating chips */}
      <div aria-hidden className="pointer-events-none absolute top-0 -left-3 hidden sm:block lg:-left-8">
        <div className="care-float flex items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2 shadow-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold/15 text-gold-600 dark:text-gold">
            <BloodIcon name="award" className="h-5 w-5" />
          </span>
          <span className="text-[0.7rem] leading-tight font-bold text-fg">
            NABL certified
            <br />
            <span className="font-normal text-muted">partner labs</span>
          </span>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute -right-3 bottom-0 hidden sm:block lg:-right-6">
        <div className="care-float care-float-delayed flex items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2 shadow-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-gold">
            <BloodIcon name="clock" className="h-5 w-5" />
          </span>
          <span className="text-[0.7rem] leading-tight font-bold text-fg">
            Report in ~24 hrs
            <br />
            <span className="font-normal text-muted">on your phone</span>
          </span>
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
