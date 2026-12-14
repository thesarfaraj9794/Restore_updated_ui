"use client";

import { useState } from "react";
import { useLoop } from "@/lib/useLoop";
import Icon from "./ui/Icon";

/* Hospicash page art: animated stay calendar, payout calculator and lottie-style mini icons. */

const RATE = 1000;
const ICU_RATE = 2000;
const WARD_MAX = 20;
const ICU_MAX = 15;

const rupee = (n: number) => "₹" + n.toLocaleString("en-IN");

/* ================================================================== */
/* Mini icons (24×24, currentColor)                                    */
/* ================================================================== */

function WalletArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-note]",
      { y: 6, autoAlpha: 0 },
      {
        y: -2,
        autoAlpha: 1,
        duration: 0.45,
        stagger: 0.18,
        ease: "back.out(2)",
      },
    )
      .to("[data-flap]", {
        rotation: -8,
        svgOrigin: "20 12",
        duration: 0.15,
        yoyo: true,
        repeat: 1,
      })
      .to(
        "[data-note]",
        { y: 6, autoAlpha: 0, duration: 0.35, stagger: 0.1 },
        "+=0.8",
      );
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <rect
        data-note
        x="6"
        y="3.5"
        width="10"
        height="6"
        rx="1"
        fill="#5fa033"
        opacity="0"
      />
      <rect
        data-note
        x="9"
        y="2"
        width="10"
        height="6"
        rx="1"
        fill="#d9a72e"
        opacity="0"
      />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      >
        <path
          d="M3.5 8.5h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"
          fill="var(--color-surface, #fff)"
        />
        <g data-flap>
          <path d="M14.5 12.5h6v4h-6a2 2 0 0 1 0-4z" />
        </g>
      </g>
      <circle cx="15.5" cy="14.5" r="0.9" fill="currentColor" />
    </svg>
  );
}

function BedArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-z]",
      { x: 0, y: 0, autoAlpha: 0 },
      {
        x: 3,
        y: -5,
        autoAlpha: 1,
        duration: 0.7,
        stagger: 0.3,
        ease: "sine.out",
      },
    )
      .to("[data-z]", { autoAlpha: 0, duration: 0.3, stagger: 0.3 }, "-=0.5")
      .fromTo(
        "[data-pulse]",
        { strokeDashoffset: 1 },
        { strokeDashoffset: -1, duration: 1.2, ease: "none" },
        0,
      );
  }, 0.2);
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 7v13M2.5 16.5h19V20M21.5 16.5v-3a3 3 0 0 0-3-3h-8v6" />
        <circle cx="6.5" cy="12.5" r="2" />
      </g>
      <path
        data-pulse
        d="M9 5.5h2.5l1.2-2.5 1.6 5 1.2-2.5H18"
        fill="none"
        stroke="#b0101c"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="0.5 0.5"
      />
      <text
        data-z
        x="17"
        y="11"
        fontSize="4.5"
        fontWeight="800"
        fill="currentColor"
        opacity="0"
      >
        z
      </text>
      <text
        data-z
        x="19.5"
        y="8"
        fontSize="3.5"
        fontWeight="800"
        fill="currentColor"
        opacity="0"
      >
        z
      </text>
    </svg>
  );
}

function IcuArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-ecg]",
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.9, ease: "none" },
    )
      .fromTo(
        "[data-x2]",
        { scale: 0 },
        {
          scale: 1,
          transformOrigin: "50% 50%",
          duration: 0.35,
          ease: "back.out(3)",
        },
      )
      .to(
        "[data-ecg]",
        { strokeDashoffset: -1, duration: 0.6, ease: "none" },
        "+=0.6",
      )
      .to("[data-x2]", { scale: 0, duration: 0.2 }, "<");
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <rect
        x="2.5"
        y="4"
        width="19"
        height="13"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M9 21h6M12 17v4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        data-ecg
        d="M4.5 11h3.5l1.5-3.5 2 7 1.6-4.5h6.4"
        fill="none"
        stroke="#5fa033"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
      />
      <g data-x2>
        <circle cx="20.5" cy="4.5" r="3.8" fill="#d9a72e" />
        <text
          x="20.5"
          y="6"
          textAnchor="middle"
          fontSize="4"
          fontWeight="900"
          fill="#0a2b19"
        >
          2×
        </text>
      </g>
    </svg>
  );
}

function ClaimArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-ln]",
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.3, stagger: 0.12 },
    )
      .fromTo(
        "[data-coin]",
        { y: -8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.45, ease: "bounce.out" },
      )
      .to(
        "[data-ln]",
        { strokeDashoffset: -1, duration: 0.3, stagger: 0.08 },
        "+=0.8",
      )
      .to("[data-coin]", { autoAlpha: 0, duration: 0.2 }, "<");
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 2.5h10l4 4v15H5z" />
        {[9, 12.5].map((y) => (
          <line
            key={y}
            data-ln
            x1="8"
            y1={y}
            x2="15"
            y2={y}
            pathLength={1}
            strokeDasharray="1"
          />
        ))}
      </g>
      <g data-coin>
        <circle cx="17.5" cy="17.5" r="4.5" fill="#d9a72e" />
        <text
          x="17.5"
          y="19.4"
          textAnchor="middle"
          fontSize="5.5"
          fontWeight="900"
          fill="#0a2b19"
        >
          ₹
        </text>
      </g>
    </svg>
  );
}

function FamilyArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-heart]",
      { scale: 0.5, autoAlpha: 0 },
      {
        scale: 1,
        autoAlpha: 1,
        transformOrigin: "50% 50%",
        duration: 0.4,
        ease: "back.out(3)",
      },
    )
      .to("[data-heart]", { scale: 1.2, duration: 0.18, yoyo: true, repeat: 3 })
      .to("[data-heart]", { autoAlpha: 0, duration: 0.3 }, "+=0.4");
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      >
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="9.5" r="2.4" />
        <path d="M2.5 20.5a5.5 5.5 0 0 1 11 0M13.5 20.5a4 4 0 0 1 8 0" />
      </g>
      <path
        data-heart
        d="M12.5 2.2c-.6-.9-2.1-.6-2.1.6 0 1 2.1 2.2 2.1 2.2s2.1-1.2 2.1-2.2c0-1.2-1.5-1.5-2.1-.6z"
        fill="#b0101c"
      />
    </svg>
  );
}

const MINI = {
  wallet: WalletArt,
  bed: BedArt,
  icu: IcuArt,
  claim: ClaimArt,
  family: FamilyArt,
};
export type HospiIconName = keyof typeof MINI;

export function HospiIcon({
  name,
  className = "h-6 w-6",
}: {
  name: HospiIconName;
  className?: string;
}) {
  const Art = MINI[name];
  return (
    <span className={`inline-block ${className}`}>
      <Art />
    </span>
  );
}

/* ================================================================== */
/* Hero — an example stay, day by day, with the cash adding up         */
/* ================================================================== */

type Kind = "deduct" | "ward" | "icu" | "home" | "idle";
/** Example: admitted day 1 (deductible), 5 ward days, 3 ICU days, discharged day 10. */
const STAY: Kind[] = [
  "deduct",
  "ward",
  "ward",
  "icu",
  "icu",
  "icu",
  "ward",
  "ward",
  "ward",
  "home",
  "idle",
  "idle",
  "idle",
  "idle",
];
const pay = (k: Kind) => (k === "ward" ? RATE : k === "icu" ? ICU_RATE : 0);
const TOTAL = STAY.reduce((t, k) => t + pay(k), 0);

const cellTone: Record<Kind, string> = {
  deduct:
    "data-[on]:bg-white/10 data-[on]:text-white/60 data-[on]:[background-image:repeating-linear-gradient(135deg,transparent_0_4px,rgba(255,255,255,0.12)_4px_6px)]",
  ward: "data-[on]:bg-leaf data-[on]:text-white",
  icu: "data-[on]:bg-gold data-[on]:text-brand-900",
  home: "data-[on]:bg-white data-[on]:text-brand-900",
  idle: "",
};

export function HospiStayVisual() {
  const root = useLoop<HTMLDivElement>((tl, q) => {
    const cells = q("[data-cell]") as HTMLElement[];
    const total = q("[data-total]")[0] as HTMLElement;
    const day = q("[data-daynum]")[0] as HTMLElement;
    const sum = { v: 0 };
    const paint = () => (total.textContent = rupee(Math.round(sum.v)));

    tl.call(() => {
      cells.forEach((c) => c.removeAttribute("data-on"));
      sum.v = 0;
      paint();
      day.textContent = "1";
    }).set("[data-paid]", { autoAlpha: 0, y: 6 });

    let running = 0;
    STAY.forEach((k, i) => {
      if (k === "idle") return;
      running += pay(k);
      const target = running;
      tl.call(
        () => {
          cells[i].setAttribute("data-on", "");
          day.textContent = String(i + 1);
        },
        undefined,
        "+=0.35",
      ).to(
        sum,
        { v: target, duration: 0.3, ease: "power1.out", onUpdate: paint },
        "<",
      );
    });
    tl.to(
      "[data-paid]",
      { autoAlpha: 1, y: 0, duration: 0.4, ease: "back.out(2)" },
      "+=0.2",
    ).to({}, { duration: 2.4 });
  }, 0.4);

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[32rem]">
      <div
        className="rounded-[1.75rem] bg-brand-900 p-5 shadow-[0_40px_80px_-30px_rgba(10,43,25,0.55)] sm:p-6"
        style={{
          background:
            "linear-gradient(150deg, #17663d 0%, #0d4426 55%, #0a2b19 100%)",
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">
              Example hospital stay
            </p>
            <p className="mt-1 text-lg font-extrabold text-white">
              Day <span data-daynum>10</span> in hospital
            </p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-gold">
            <HospiIcon name="bed" className="h-6 w-6" />
          </span>
        </div>

        {/* calendar */}
        <div className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-2">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span
              key={i}
              className="text-center text-[0.6rem] font-bold text-white/40"
            >
              {d}
            </span>
          ))}
          {STAY.map((k, i) => (
            <span
              key={i}
              data-cell
              data-on={k === "idle" ? undefined : ""}
              className={`flex aspect-square flex-col items-center justify-center rounded-xl border border-white/10 text-white/35 transition-colors duration-300 ${cellTone[k]}`}
            >
              <span className="text-xs leading-none font-extrabold">
                {i + 1}
              </span>
              {k === "home" ? (
                <Icon
                  name="home"
                  className="mt-0.5 h-3 w-3"
                  strokeWidth={2.6}
                />
              ) : (
                pay(k) > 0 && (
                  <span className="mt-0.5 text-[0.5rem] leading-none font-bold opacity-80">
                    +{pay(k) / 1000}k
                  </span>
                )
              )}
            </span>
          ))}
        </div>

        {/* legend */}
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.65rem] font-semibold text-white/70">
          <li className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-leaf" /> Ward · ₹1,000/day
          </li>
          <li className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-gold" /> ICU · ₹2,000/day
          </li>
          <li className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded border border-white/30" />{" "}
            1-day deductible
          </li>
        </ul>

        {/* total */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 text-brand-900">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <HospiIcon name="wallet" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[0.65rem] font-bold tracking-wider text-[#6b7d73] uppercase">
                Hospicash payout
              </p>
              <p
                data-total
                className="text-2xl leading-tight font-extrabold tabular-nums"
              >
                {rupee(TOTAL)}
              </p>
            </div>
          </div>
          <span
            data-paid
            className="inline-flex items-center gap-1 rounded-full bg-leaf/15 px-2.5 py-1 text-[0.65rem] font-bold text-brand"
          >
            <Icon name="check" className="h-3 w-3" strokeWidth={3} /> Credited
          </span>
        </div>
      </div>
      <p className="mt-3 text-[0.65rem] text-muted">
        Illustration only. Payouts follow your plan&apos;s terms.
      </p>
    </div>
  );
}

/* ================================================================== */
/* Payout calculator                                                   */
/* ================================================================== */

export function HospiCalculator() {
  const [days, setDays] = useState(6);
  const [icu, setIcu] = useState(false);
  const rate = icu ? ICU_RATE : RATE;
  const cap = icu ? ICU_MAX : WARD_MAX;
  const paidDays = Math.min(Math.max(days - 1, 0), cap);
  const payout = paidDays * rate;
  const capped = days - 1 > cap;

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[var(--shadow-lift)] lg:grid-cols-[1.2fr_1fr]">
      {/* inputs */}
      <div className="p-6 md:p-10">
        <p className="text-xs font-bold tracking-[0.18em] text-gold-600 uppercase dark:text-gold">
          Payout calculator
        </p>
        <h2 className="mt-2 text-3xl font-extrabold text-fg md:text-4xl">
          How much would you get?
        </h2>

        <div
          className="mt-7 inline-flex rounded-full border border-line bg-bg p-1"
          role="radiogroup"
          aria-label="Type of stay"
        >
          {[
            { v: false, label: "Ward", sub: "₹1,000/day" },
            { v: true, label: "ICU", sub: "₹2,000/day" },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              role="radio"
              aria-checked={icu === o.v}
              onClick={() => setIcu(o.v)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${icu === o.v ? "bg-brand text-white" : "text-muted hover:text-fg"}`}
            >
              {o.label}{" "}
              <span
                className={`ml-1 text-xs font-semibold ${icu === o.v ? "text-gold" : ""}`}
              >
                {o.sub}
              </span>
            </button>
          ))}
        </div>

        <label className="mt-8 block">
          <span className="flex items-end justify-between">
            <span className="font-semibold text-fg">Days in hospital</span>
            <span className="text-3xl font-extrabold text-brand tabular-nums dark:text-gold">
              {days}
            </span>
          </span>
          <input
            type="range"
            min={1}
            max={25}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="mt-4 h-2 w-full cursor-pointer accent-[#17663d]"
          />
          <span className="mt-1 flex justify-between text-xs text-muted">
            <span>1 day</span>
            <span>25 days</span>
          </span>
        </label>

        <p className="mt-6 text-xs leading-relaxed text-muted">
          1 day is deducted per claim. Limits per policy year: 20 days in a
          ward, 15 days in ICU. This is an estimate; your claim follows your
          plan&apos;s terms.
        </p>
      </div>

      {/* result */}
      <div className="relative flex flex-col justify-center overflow-hidden bg-[linear-gradient(150deg,#17663d_0%,#0d4426_60%,#0a2b19_100%)] p-6 text-white md:p-10">
        <span
          aria-hidden
          className="absolute -right-16 -bottom-16 h-56 w-56 rounded-full border border-gold/20"
        />
        <p className="text-sm font-semibold text-white/70">Estimated payout</p>
        <p
          className="mt-1 text-5xl font-extrabold text-gold tabular-nums md:text-6xl"
          aria-live="polite"
        >
          {rupee(payout)}
        </p>
        <dl className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-sm">
          <div className="flex justify-between">
            <dt className="text-white/65">Days admitted</dt>
            <dd className="font-bold">{days}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-white/65">Deductible</dt>
            <dd className="font-bold">− 1 day</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-white/65">Paid days × rate</dt>
            <dd className="font-bold">
              {paidDays} × {rupee(rate)}
            </dd>
          </div>
        </dl>
        {capped && (
          <p className="mt-4 rounded-xl bg-white/10 px-3 py-2 text-xs text-white/80">
            Capped at {cap} {icu ? "ICU" : "ward"} days per policy year.
          </p>
        )}
      </div>
    </div>
  );
}
