"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";
import Icon from "./ui/Icon";

const C = {
  green: "#17663d",
  deep: "#0d4426",
  night: "#0a2b19",
  leaf: "#5fa033",
  gold: "#d9a72e",
  goldLight: "#f1d48a",
  red: "#b0101c",
  skin: "#c98d6a",
  hair: "#2b211c",
  ink: "#1d2b24",
  road: "#2c3a33",
  glass: "#dff0f7",
  white: "#ffffff",
};

/** Story beats shown in the status pill. */
const STAGES = [
  { text: "On the way home", dot: "bg-leaf", icon: "user" },
  { text: "Accident!", dot: "bg-[#b0101c]", icon: "activity" },
  { text: "Ambulance on the way", dot: "bg-[#b0101c]", icon: "truck" },
  { text: "Cashless treatment", dot: "bg-gold", icon: "bed" },
  { text: "Claim settled", dot: "bg-leaf", icon: "check" },
] as const;

function Wheel({ x }: { x: number }) {
  return (
    <g data-wheel>
      <circle cx={x} cy="-5" r="6.5" fill={C.ink} />
      <circle cx={x} cy="-5" r="3" fill="#9aa5a0" />
      <path d={`M${x - 3} -5h6M${x} -8v6`} stroke={C.ink} strokeWidth="1" />
    </g>
  );
}

/**
 * Hero visual for the accident cover page — an animated SVG story told with GSAP:
 * someone walks home, a car hits them, the ambulance arrives, cashless treatment at the
 * hospital, and the claim is settled while the sum covered counts up. Loops while on screen;
 * reduced motion shows the settled state.
 */
export default function AccidentHeroVisual({
  sum,
  rows,
  phone,
  phoneHref,
}: {
  sum: number;
  rows: string[];
  phone: string;
  phoneHref: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const ready = useAppReady();
  const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

  useGSAP(
    () => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const q = gsap.utils.selector(root);
      const amount = q("[data-amount]")[0] as HTMLElement;
      const statusText = q("[data-status-text]")[0] as HTMLElement;
      const statusDot = q("[data-status-dot]")[0] as HTMLElement;
      const statusIcons = q("[data-status-icon]") as HTMLElement[];
      const rowEls = q("[data-row]") as HTMLElement[];

      const setStage = (i: number) => {
        const s = STAGES[i];
        statusText.textContent = s.text;
        statusDot.className = `h-2 w-2 rounded-full ${s.dot}`;
        statusIcons.forEach((el, k) => el.classList.toggle("hidden", k !== i));
        rowEls.forEach((el, k) => el.toggleAttribute("data-hot", (i === 3 && k === 2) || i === 4));
      };

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ambient: drifting clouds
        const clouds = gsap.to("[data-cloud]", { x: 30, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 1.5 });

        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, paused: true, defaults: { ease: "power2.out" } });
        const counter = { v: 0 };

        tl.call(() => setStage(0))
          .set("[data-person]", { x: 0, y: 0, autoAlpha: 1 })
          .set("[data-body]", { rotation: 0 })
          .set("[data-car]", { x: 430, autoAlpha: 1 })
          .set("[data-amb]", { x: -120 })
          .set("[data-bang]", { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" })
          .set("[data-skid]", { autoAlpha: 0 })
          .set("[data-hazard], [data-siren]", { autoAlpha: 0.25 })
          .set("[data-payout]", { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" })
          .set("[data-hglow]", { scale: 0.6, autoAlpha: 0, transformOrigin: "50% 50%" })
          .set("[data-tick]", { scale: 0 })
          .call(() => {
            counter.v = 0;
            amount.textContent = fmt(0);
          })

          // 1 — walking home
          .to("[data-person]", { x: 110, duration: 2.6, ease: "none" }, "walk")
          .fromTo("[data-leg1]", { rotation: 22 }, { rotation: -22, transformOrigin: "50% 0%", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 8 }, "walk")
          .fromTo("[data-leg2]", { rotation: -22 }, { rotation: 22, transformOrigin: "50% 0%", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 8 }, "walk")
          .fromTo("[data-arm]", { rotation: -25 }, { rotation: 25, transformOrigin: "50% 0%", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 8 }, "walk")
          .fromTo("[data-body]", { y: 0 }, { y: -1.2, duration: 0.15, yoyo: true, repeat: 17, ease: "sine.inOut" }, "walk")

          // 2 — the car comes in fast
          .to("[data-car]", { x: 176, duration: 1.2, ease: "power2.in" }, "walk+=1.4")
          .to("[data-car] [data-wheel]", { rotation: -900, transformOrigin: "50% 50%", duration: 1.2, ease: "power2.in" }, "<")

          // impact
          .addLabel("hit", "walk+=2.6")
          .call(() => setStage(1), undefined, "hit")
          .to("[data-bang]", { scale: 1.15, autoAlpha: 1, rotation: 20, duration: 0.3, ease: "back.out(3)" }, "hit")
          .to("[data-body]", { rotation: -82, transformOrigin: "50% 100%", duration: 0.45, ease: "power2.in" }, "hit")
          .to("[data-person]", { x: 92, duration: 0.45, ease: "power2.out" }, "hit")
          .to("[data-car]", { x: 192, duration: 0.5, ease: "power2.out" }, "hit+=0.05")
          .to("[data-skid]", { autoAlpha: 1, duration: 0.2 }, "hit")
          .to("[data-world]", { x: 3, duration: 0.05, yoyo: true, repeat: 7, ease: "none" }, "hit")
          .to("[data-hazard]", { autoAlpha: 1, duration: 0.2, yoyo: true, repeat: 9 }, "hit+=0.4")
          .to("[data-bang]", { scale: 0, autoAlpha: 0, duration: 0.3, ease: "back.in(2)" }, "hit+=1")

          // 3 — ambulance arrives
          .addLabel("amb", "hit+=1.1")
          .call(() => setStage(2), undefined, "amb")
          .to("[data-amb]", { x: 96, duration: 1.5, ease: "power2.out" }, "amb")
          .to("[data-amb] [data-wheel]", { rotation: 720, transformOrigin: "50% 50%", duration: 1.5, ease: "power2.out" }, "amb")
          .to("[data-siren]", { autoAlpha: 1, duration: 0.18, yoyo: true, repeat: 15, stagger: 0.09 }, "amb")

          // picked up, off to hospital
          .addLabel("go", "amb+=1.9")
          .call(() => setStage(3), undefined, "go")
          .to("[data-person]", { autoAlpha: 0, y: -8, duration: 0.4 }, "go")
          .to("[data-amb]", { x: 430, duration: 1.5, ease: "power2.in" }, "go+=0.4")
          .to("[data-amb] [data-wheel]", { rotation: 1800, transformOrigin: "50% 50%", duration: 1.5, ease: "power2.in" }, "<")
          .to("[data-car]", { x: 460, duration: 1.6, ease: "power1.in" }, "go+=0.9")
          .to("[data-skid]", { autoAlpha: 0, duration: 0.6 }, "go+=1.6")
          .to("[data-hglow]", { scale: 1.4, autoAlpha: 1, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut" }, "go+=1.6")

          // 4 — claim settled
          .addLabel("paid", "go+=3.6")
          .call(() => setStage(4), undefined, "paid")
          .to("[data-payout]", { scale: 1, autoAlpha: 1, duration: 0.6, ease: "back.out(2.2)" }, "paid")
          .fromTo("[data-rays]", { rotation: 0 }, { rotation: 90, svgOrigin: "200 108", duration: 3, ease: "none" }, "paid")
          .to(counter, { v: sum, duration: 1.6, ease: "power3.out", onUpdate: () => (amount.textContent = fmt(counter.v)) }, "paid+=0.2")
          .to("[data-tick]", { scale: 1, duration: 0.4, stagger: 0.12, ease: "back.out(3)" }, "paid+=0.4")
          .to("[data-payout]", { scale: 0.6, autoAlpha: 0, duration: 0.4, ease: "back.in(2)" }, "paid+=3.2");

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
        });
        return () => {
          st.kill();
          clouds.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[36rem]">
      <div className="rounded-[2.4rem] border border-line bg-surface p-2.5 shadow-[var(--shadow-lift)]">
        {/* ───── animated scene ───── */}
        <div className="relative overflow-hidden rounded-[1.9rem] bg-[#e4f1e7]">
          <svg viewBox="0 0 400 262" className="block h-auto w-full" role="img" aria-label="An accident happens, an ambulance takes the person to hospital for cashless treatment, and the claim is settled">
            <defs>
              <linearGradient id="acc-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#eef7f0" />
                <stop offset="1" stopColor="#d3e9d9" />
              </linearGradient>
              <radialGradient id="acc-glow">
                <stop offset="0" stopColor={C.gold} stopOpacity="0.55" />
                <stop offset="1" stopColor={C.gold} stopOpacity="0" />
              </radialGradient>
            </defs>

            <g data-world>
              {/* sky, sun, clouds */}
              <rect width="400" height="262" fill="url(#acc-sky)" />
              <circle cx="66" cy="70" r="20" fill={C.goldLight} opacity="0.7" />
              <g data-cloud fill="#fff" opacity="0.9">
                <ellipse cx="150" cy="62" rx="22" ry="7" />
                <ellipse cx="162" cy="56" rx="12" ry="8" />
              </g>
              <g data-cloud fill="#fff" opacity="0.75">
                <ellipse cx="290" cy="48" rx="18" ry="6" />
                <ellipse cx="300" cy="43" rx="10" ry="6.5" />
              </g>

              {/* skyline */}
              <g fill="#c4e0cb">
                <rect x="10" y="108" width="34" height="62" rx="2" />
                <rect x="48" y="92" width="26" height="78" rx="2" />
                <rect x="78" y="118" width="40" height="52" rx="2" />
                <rect x="196" y="100" width="30" height="70" rx="2" />
                <rect x="230" y="120" width="36" height="50" rx="2" />
              </g>
              <g fill="#ffffff" opacity="0.55">
                {[0, 1, 2, 3].map((r) => (
                  <rect key={`w${r}`} x="54" y={100 + r * 15} width="14" height="6" rx="1" />
                ))}
                {[0, 1, 2].map((r) => (
                  <rect key={`v${r}`} x="202" y={110 + r * 16} width="18" height="6" rx="1" />
                ))}
              </g>
              {/* trees */}
              {[130, 172].map((x) => (
                <g key={x}>
                  <rect x={x - 1.5} y="150" width="3" height="20" fill="#7a5a3a" />
                  <circle cx={x} cy="146" r="11" fill={C.leaf} opacity="0.85" />
                </g>
              ))}

              {/* hospital */}
              <g>
                <circle data-hglow cx="332" cy="98" r="30" fill="url(#acc-glow)" />
                <rect x="290" y="84" width="88" height="86" rx="4" fill="#fff" stroke="#cfdcd3" />
                <rect x="290" y="84" width="88" height="10" rx="3" fill={C.green} />
                <rect x="320" y="76" width="28" height="18" rx="3" fill="#fff" stroke="#cfdcd3" />
                <path d="M334 79v12M328 85h12" stroke={C.red} strokeWidth="3.2" strokeLinecap="round" />
                {[0, 1, 2].map((r) =>
                  [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={298 + c * 20} y={102 + r * 16} width="12" height="8" rx="1.5" fill={C.glass} />),
                )}
                <rect x="324" y="150" width="20" height="20" rx="2" fill={C.glass} stroke="#cfdcd3" />
              </g>

              {/* sidewalk + road */}
              <rect y="170" width="400" height="8" fill="#e8efe9" />
              <rect y="178" width="400" height="84" fill={C.road} />
              <path d="M0 220 H400" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="14 12" />
              {/* zebra crossing */}
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x={150 + i * 10} y="224" width="5" height="34" fill="#fff" opacity="0.35" />
              ))}
              <g data-skid stroke="#0f1713" strokeWidth="2.5" strokeLinecap="round" opacity="0">
                <path d="M210 250 H246" />
                <path d="M248 250 H272" />
              </g>

              {/* ambulance — far lane, faces right */}
              <g data-amb transform="translate(-120 0)">
                <g transform="translate(0 208)">
                  <rect x="0" y="-36" width="58" height="30" rx="3" fill="#fff" stroke="#cfdcd3" />
                  <path d="M58 -28 H72 L86 -15 V-8 Q86 -6 84 -6 H58 Z" fill="#fff" stroke="#cfdcd3" />
                  <path d="M62 -25 H70.5 L80 -15 H62 Z" fill={C.glass} />
                  <rect x="0" y="-15" width="86" height="4" fill={C.red} />
                  <path d="M25 -31v13M18.5 -24.5h13" stroke={C.red} strokeWidth="4.5" />
                  <rect x="18" y="-41" width="22" height="5" rx="2" fill="#e6e6e6" />
                  <rect data-siren x="18" y="-41" width="11" height="5" rx="2" fill={C.red} />
                  <rect data-siren x="29" y="-41" width="11" height="5" rx="2" fill={C.gold} />
                  <circle cx="85" cy="-11" r="1.8" fill={C.goldLight} />
                  <Wheel x={16} />
                  <Wheel x={70} />
                </g>
              </g>

              {/* person — near lane, walks right */}
              <g data-person>
                <g transform="translate(60 244)">
                  <g data-body>
                    <line data-leg1 x1="0" y1="-16" x2="-2" y2="0" stroke={C.ink} strokeWidth="3.8" strokeLinecap="round" />
                    <line data-leg2 x1="0" y1="-16" x2="2" y2="0" stroke="#33463c" strokeWidth="3.8" strokeLinecap="round" />
                    <line x1="0" y1="-16" x2="0" y2="-31" stroke={C.green} strokeWidth="7" strokeLinecap="round" />
                    <line data-arm x1="0.5" y1="-28" x2="1.5" y2="-18" stroke={C.skin} strokeWidth="3" strokeLinecap="round" />
                    <circle cx="1" cy="-37.5" r="5.5" fill={C.skin} />
                    <path d="M-4.6 -38.5 a5.6 5.6 0 0 1 11 -1.2 q-3 -1.6 -6.2 -0.6 q-2.4 0.6 -4.8 1.8z" fill={C.hair} />
                  </g>
                </g>
              </g>

              {/* car — near lane, comes from the right */}
              <g data-car transform="translate(430 0)">
                <g transform="translate(0 252)">
                  <path d="M0 -11 L-46 -20 L-46 -2 Z" fill="#fff6c2" opacity="0.28" />
                  <path
                    d="M0 -9 Q0 -15 6 -16 L16 -17 L26 -28 Q28 -30 32 -30 L52 -30 Q56 -30 58 -27 L66 -17 Q72 -16 72 -10 L72 -7 Q72 -5 70 -5 L2 -5 Q0 -5 0 -7 Z"
                    fill={C.red}
                  />
                  <path d="M28.5 -27 L19.5 -17 H36 V-27 Z" fill={C.glass} />
                  <path d="M39 -27 V-17 H62 L55 -27 Z" fill={C.glass} />
                  <circle cx="2.5" cy="-11.5" r="2" fill="#fff6c2" />
                  <rect data-hazard x="69" y="-14" width="3" height="4" rx="1" fill="#ffb020" />
                  <Wheel x={16} />
                  <Wheel x={56} />
                </g>
              </g>

              {/* impact burst */}
              <g data-bang opacity="0">
                <path
                  d="M178 206 l6 -14 l4 12 l13 -6 l-6 12 l14 3 l-13 6 l7 12 l-13 -5 l-3 14 l-6 -12 l-10 9 l1 -14 l-13 -1 l11 -8 l-8 -11 z"
                  fill={C.gold}
                  stroke={C.red}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <text x="184" y="224" textAnchor="middle" fontSize="9" fontWeight="900" fill={C.red}>
                  !
                </text>
              </g>

              {/* claim settled */}
              <g data-payout>
                <g data-rays stroke={C.gold} strokeWidth="3" strokeLinecap="round" opacity="0.45">
                  {Array.from({ length: 12 }, (_, i) => {
                    const a = (i * Math.PI) / 6;
                    return <line key={i} x1={200 + Math.cos(a) * 46} y1={108 + Math.sin(a) * 46} x2={200 + Math.cos(a) * 58} y2={108 + Math.sin(a) * 58} />;
                  })}
                </g>
                <circle cx="200" cy="108" r="40" fill={C.night} opacity="0.92" />
                <path d="M200 80 L222 88 V106 C222 121 212 131 200 136 C188 131 178 121 178 106 V88 Z" fill={C.gold} />
                <text x="200" y="114" textAnchor="middle" fontSize="20" fontWeight="900" fill={C.night}>
                  ₹
                </text>
                <circle cx="220" cy="130" r="9" fill={C.leaf} stroke={C.night} strokeWidth="2" />
                <path d="M215.8 130.2l2.8 2.8 5.2-5.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          </svg>

          {/* top overlay: cover tag, status, helpline */}
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <div className="flex flex-col items-start gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-surface/85 px-3 py-1.5 text-[0.6rem] font-bold tracking-[0.14em] text-brand uppercase backdrop-blur-md dark:text-gold">
                <Icon name="shield" className="h-3.5 w-3.5 text-gold" /> Personal accident
              </span>
              <span aria-live="polite" className="inline-flex items-center gap-2 rounded-full bg-brand-900/90 px-3 py-1.5 text-[0.7rem] font-bold text-white shadow-lg backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span data-status-dot className="h-2 w-2 rounded-full bg-leaf" />
                </span>
                {STAGES.map((s, i) => (
                  <span key={s.text} data-status-icon className={i === 4 ? "" : "hidden"}>
                    <Icon name={s.icon} className="h-3.5 w-3.5 text-gold" />
                  </span>
                ))}
                <span data-status-text>{STAGES[4].text}</span>
              </span>
            </div>
            <a href={phoneHref} className="flex items-center gap-2 rounded-2xl bg-surface/95 p-1.5 pr-3 shadow-lg backdrop-blur">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white">
                <span className="absolute inset-0 animate-ping rounded-xl bg-brand/40" />
                <Icon name="phone" className="relative h-4 w-4" />
              </span>
              <span>
                <span className="block text-[0.55rem] font-bold tracking-[0.12em] text-muted uppercase">Helpline</span>
                <span className="block text-xs font-extrabold text-fg sm:text-sm">{phone}</span>
              </span>
            </a>
          </div>
        </div>

        {/* ───── policy card ───── */}
        <div className="relative mt-2.5 overflow-hidden rounded-[1.6rem] bg-brand-900 p-5 text-white sm:p-6">
          <span aria-hidden className="absolute -top-16 -right-16 h-44 w-44 rounded-full border border-gold/25" />
          <span aria-hidden className="absolute -right-6 -bottom-10 h-28 w-28 rounded-full bg-gold/10 blur-2xl" />
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[0.62rem] font-bold tracking-[0.14em] text-white/60 uppercase">Sum covered</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf/25 px-2 py-0.5 text-[0.6rem] font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> Active
                </span>
              </div>
              <p className="mt-1 text-4xl font-extrabold text-gold tabular-nums">
                <span data-amount>{fmt(sum)}</span>
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {rows.map((r) => (
                <li
                  key={r}
                  data-row
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1.5 text-xs font-semibold ring-gold/60 transition-[background-color,box-shadow] duration-300 data-[hot]:bg-gold/20 data-[hot]:ring-1"
                >
                  <span data-tick className="flex h-4 w-4 items-center justify-center rounded-full bg-gold text-brand-900">
                    <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.4} />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
