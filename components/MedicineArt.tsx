"use client";

import { useLoop } from "@/lib/useLoop";
import Icon from "./ui/Icon";

/* Animated SVG art for the online medicine page: lottie-style mini icons, hero order card and scenes. */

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

/* ================================================================== */
/* Mini icons (24×24, currentColor)                                    */
/* ================================================================== */

function PillArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.to("[data-cap]", {
      rotation: -35,
      svgOrigin: "12 12",
      duration: 0.45,
      ease: "back.out(2)",
    })
      .fromTo(
        "[data-gr]",
        { y: 0, autoAlpha: 0 },
        { y: 6, autoAlpha: 1, duration: 0.4, stagger: 0.1, ease: "power1.in" },
      )
      .to("[data-gr]", { autoAlpha: 0, duration: 0.2 }, "+=0.2")
      .to(
        "[data-cap]",
        { rotation: 0, duration: 0.4, ease: "power2.inOut" },
        "+=0.3",
      );
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <g data-cap>
        <g transform="rotate(-45 12 12)">
          <rect
            x="4"
            y="8.5"
            width="16"
            height="7"
            rx="3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <path d="M12 8.5h4.5a3.5 3.5 0 0 1 0 7H12z" fill="currentColor" />
        </g>
      </g>
      {[10, 12.5, 15].map((x, i) => (
        <circle
          key={x}
          data-gr
          cx={x}
          cy={14 + (i % 2)}
          r="0.9"
          fill={C.gold}
          opacity="0"
        />
      ))}
    </svg>
  );
}

function RxArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-ln]",
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.3, stagger: 0.14 },
    )
      .fromTo(
        "[data-up]",
        { y: 4, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.35, ease: "back.out(3)" },
      )
      .to("[data-up]", {
        y: -3,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        ease: "sine.inOut",
      })
      .to(
        "[data-ln]",
        { strokeDashoffset: -1, duration: 0.3, stagger: 0.08 },
        "+=0.6",
      )
      .to("[data-up]", { autoAlpha: 0, duration: 0.2 }, "<");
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
        <path d="M14 2.5H7A2.5 2.5 0 0 0 4.5 5v14A2.5 2.5 0 0 0 7 21.5h6" />
        <path d="M14 2.5l4.5 4.5V11M14 2.5V7h4.5" />
        <path
          d="M8 9.5h2.2a1.3 1.3 0 0 1 0 2.6H8V9.5zm0 2.6v2.4M10 12.1l2.2 2.4"
          strokeWidth="1.6"
        />
        <line
          data-ln
          x1="8"
          y1="17.5"
          x2="12"
          y2="17.5"
          pathLength={1}
          strokeDasharray="1"
        />
      </g>
      <g data-up>
        <circle cx="18.5" cy="17.5" r="4" fill={C.leaf} />
        <path
          d="M18.5 19.5v-4M16.9 17.1l1.6-1.6 1.6 1.6"
          fill="none"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function VerifyArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-ring]",
      { scale: 0.7, autoAlpha: 0.9 },
      { scale: 1.35, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.7 },
    )
      .fromTo(
        "[data-ck]",
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.4 },
        "<0.1",
      )
      .fromTo(
        "[data-sh]",
        { scale: 1 },
        {
          scale: 1.08,
          transformOrigin: "50% 50%",
          duration: 0.2,
          yoyo: true,
          repeat: 1,
        },
        "<0.3",
      )
      .to("[data-ck]", { strokeDashoffset: -1, duration: 0.3 }, "+=1");
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <circle
        data-ring
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke={C.leaf}
        strokeWidth="1.2"
        opacity="0"
      />
      <path
        data-sh
        d="M12 2.5l7.5 3v5.8c0 4.6-3.2 8.4-7.5 10.2-4.3-1.8-7.5-5.6-7.5-10.2V5.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        data-ck
        d="M8.6 12.2l2.4 2.4 4.6-4.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
      />
    </svg>
  );
}

function TruckArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-tr]",
      { x: -3 },
      { x: 3, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 1 },
    )
      .fromTo(
        "[data-sp]",
        { x: 0, autoAlpha: 0.9 },
        { x: -5, autoAlpha: 0, duration: 0.45, stagger: 0.12, repeat: 3 },
        0,
      )
      .to(
        "[data-wh]",
        {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 1.8,
          ease: "none",
        },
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
        strokeLinecap="round"
        strokeWidth="1.4"
      >
        <line data-sp x1="0.5" y1="9" x2="3" y2="9" />
        <line data-sp x1="0" y1="12.5" x2="2.5" y2="12.5" />
      </g>
      <g data-tr>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M3.5 6.5h10v10h-10zM13.5 10h4l3 3.2v3.3h-7" />
        </g>
        <path
          d="M8.5 9v4.5M6.25 11.25h4.5"
          stroke={C.red}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {[7, 17].map((cx) => (
          <g key={cx} data-wh>
            <circle
              cx={cx}
              cy="17.5"
              r="2"
              fill="#fff"
              stroke="currentColor"
              strokeWidth="1.9"
            />
            <line
              x1={cx}
              y1="16.3"
              x2={cx}
              y2="17.5"
              stroke="currentColor"
              strokeWidth="1"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

function SealArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-tape]",
      { scaleX: 0 },
      {
        scaleX: 1,
        transformOrigin: "0% 50%",
        duration: 0.45,
        ease: "power2.inOut",
      },
    )
      .fromTo(
        "[data-lock]",
        { y: -6, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.4, ease: "bounce.out" },
      )
      .fromTo(
        "[data-shk]",
        { y: 0 },
        { y: -1.2, duration: 0.12, yoyo: true, repeat: 1 },
      )
      .to("[data-lock], [data-tape]", { autoAlpha: 0, duration: 0.3 }, "+=0.9")
      .set("[data-tape]", { autoAlpha: 1, scaleX: 0 });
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
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M3 8l9-4.5L21 8v9l-9 4.5L3 17z" />
        <path d="M3 8l9 4.5L21 8M12 12.5v9" />
      </g>
      <path
        data-tape
        d="M7.5 5.8l9 4.5"
        stroke={C.gold}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <g data-lock>
        <g data-shk>
          <path
            d="M16.6 14.5v-1.4a1.9 1.9 0 0 1 3.8 0v1.4"
            fill="none"
            stroke={C.red}
            strokeWidth="1.4"
          />
        </g>
        <rect x="15.6" y="14.3" width="5.8" height="4.6" rx="1" fill={C.red} />
      </g>
    </svg>
  );
}

function PercentArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.to("[data-tag]", {
      rotation: -14,
      svgOrigin: "18 5",
      duration: 0.35,
      yoyo: true,
      repeat: 3,
      ease: "sine.inOut",
    })
      .fromTo(
        "[data-pc]",
        { scale: 0.6 },
        {
          scale: 1.15,
          transformOrigin: "50% 50%",
          duration: 0.3,
          yoyo: true,
          repeat: 1,
          ease: "back.out(3)",
        },
        0.3,
      )
      .fromTo(
        "[data-sp]",
        { scale: 0, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          transformOrigin: "50% 50%",
          duration: 0.3,
          stagger: 0.1,
        },
        0.6,
      )
      .to("[data-sp]", { autoAlpha: 0, duration: 0.3 }, "+=0.5");
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <g
        data-tag
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      >
        <path d="M18 3.5h-6.4L3.3 11.8a1.6 1.6 0 0 0 0 2.3l6.6 6.6a1.6 1.6 0 0 0 2.3 0l8.3-8.3V6a2.5 2.5 0 0 0-2.5-2.5z" />
        <circle cx="16.5" cy="7.5" r="1.2" fill="currentColor" />
        <g data-pc strokeLinecap="round" strokeWidth="1.6">
          <path d="M9 15.5l4-4" />
          <circle cx="9.3" cy="11.8" r="0.9" />
          <circle cx="12.7" cy="15.2" r="0.9" />
        </g>
      </g>
      <path
        data-sp
        d="M21 15l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5z"
        fill={C.gold}
        opacity="0"
      />
      <path
        data-sp
        d="M4 3l.4.9.9.4-.9.4-.4.9-.4-.9-.9-.4.9-.4z"
        fill={C.leaf}
        opacity="0"
      />
    </svg>
  );
}

function ThermoArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-mer]",
      { scaleY: 1 },
      {
        scaleY: 0.45,
        transformOrigin: "50% 100%",
        duration: 0.8,
        ease: "power1.inOut",
      },
    )
      .fromTo(
        "[data-snow]",
        { rotation: 0, scale: 0.6, autoAlpha: 0 },
        {
          rotation: 90,
          scale: 1,
          autoAlpha: 1,
          svgOrigin: "18.5 6",
          duration: 0.6,
        },
        "<0.2",
      )
      .to("[data-snow]", { autoAlpha: 0, duration: 0.3 }, "+=0.8")
      .to("[data-mer]", { scaleY: 1, duration: 0.6 }, "<");
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <path
        d="M8 14.2V5a2.5 2.5 0 0 1 5 0v9.2a4.2 4.2 0 1 1-5 0z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <rect
        data-mer
        x="9.6"
        y="7"
        width="1.8"
        height="9"
        rx="0.9"
        fill={C.leaf}
      />
      <circle cx="10.5" cy="17.6" r="2.1" fill={C.leaf} />
      <g data-snow stroke={C.leaf} strokeWidth="1.3" strokeLinecap="round">
        <path d="M18.5 2.5v7M15.5 4.3l6 3.4M21.5 4.3l-6 3.4" />
      </g>
    </svg>
  );
}

const MINI = {
  pill: PillArt,
  rx: RxArt,
  verify: VerifyArt,
  truck: TruckArt,
  seal: SealArt,
  percent: PercentArt,
  thermo: ThermoArt,
};

export type MedicineIconName = keyof typeof MINI;

/** Lottie-style animated icon for the online medicine page. Size it with className. */
export function MedicineIcon({
  name,
  className = "h-6 w-6",
}: {
  name: MedicineIconName;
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
/* Hero — pharmacy chat on a phone: Rx sent → verified → sealed → on the way */
/* ================================================================== */

export function MedicineChatVisual() {
  const root = useLoop<HTMLDivElement>((tl) => {
    tl.set("[data-msg]", { autoAlpha: 0, y: 12 })
      .set("[data-typing]", { autoAlpha: 0 })
      .set("[data-tick]", { autoAlpha: 0, scale: 0 })
      .set("[data-ride]", { left: "0%" })
      .to(
        "[data-msg='1']",
        { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.8)" },
        "+=0.4",
      )
      .to("[data-tick]", { autoAlpha: 1, scale: 1, duration: 0.25 }, "+=0.2")
      .to("[data-typing]", { autoAlpha: 1, duration: 0.2 }, "+=0.3")
      .to("[data-typing]", { autoAlpha: 0, duration: 0.2 }, "+=1.1")
      .to("[data-msg='2']", {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: "back.out(1.8)",
      })
      .to(
        "[data-msg='3']",
        { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.8)" },
        "+=0.9",
      )
      .to(
        "[data-msg='4']",
        { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.8)" },
        "+=0.9",
      )
      .to("[data-ride]", { left: "100%", duration: 2, ease: "power1.inOut" })
      .to({}, { duration: 2 })
      .to("[data-msg]", { autoAlpha: 0, duration: 0.35 });
  }, 0.3);

  return (
    <div
      ref={root}
      className="relative mx-auto flex w-full max-w-[34rem] justify-center py-6"
    >
      {/* backdrop */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(95,160,51,0.18),transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute top-10 right-6 h-28 w-28 rounded-full border-2 border-dashed border-gold/40 [animation-duration:24s] motion-safe:animate-spin"
      />

      {/* phone */}
      <div className="relative w-[17.5rem] rounded-[2.6rem] bg-brand-900 p-2.5 shadow-[0_40px_80px_-30px_rgba(10,43,25,0.65)] sm:w-[19rem]">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-[#eef6f0]">
          {/* app bar */}
          <div className="flex items-center gap-2.5 bg-brand px-4 pt-6 pb-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-gold">
              <Icon name="pill" className="h-4.5 w-4.5" strokeWidth={2.2} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-tight font-extrabold">
                Restore Pharmacy
              </p>
              <p className="flex items-center gap-1.5 text-[0.62rem] text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a7cf7a]" />{" "}
                Pharmacist online
              </p>
            </div>
            <Icon name="phone" className="h-4 w-4 text-white/80" />
          </div>

          {/* chat */}
          <div className="flex h-[23rem] flex-col gap-2.5 px-3 py-4 text-[0.72rem] leading-snug text-[#1d2b24] sm:h-[24rem]">
            {/* 1 — prescription photo */}
            <div
              data-msg="1"
              className="ml-auto w-[72%] rounded-2xl rounded-br-md bg-[#d6ecc4] p-1.5"
            >
              <div className="flex items-center gap-2.5 rounded-xl bg-white p-2">
                <span className="flex h-11 w-9 shrink-0 flex-col justify-center gap-1 rounded-md border border-[#cfdcd3] px-1.5">
                  <span className="text-[0.7rem] leading-none font-extrabold text-[#17663d]">
                    ℞
                  </span>
                  <span className="h-0.5 w-full rounded bg-[#cfdcd3]" />
                  <span className="h-0.5 w-3/4 rounded bg-[#cfdcd3]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold">prescription.jpg</span>
                  <span className="block text-[0.6rem] text-[#6b7d73]">
                    Photo · 1.2 MB
                  </span>
                </span>
              </div>
              <p className="flex items-center justify-end gap-1 px-1 pt-1 text-[0.55rem] text-[#6b7d73]">
                10:24
                <span data-tick className="text-[#17663d]">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
              </p>
            </div>

            {/* typing */}
            <div
              data-typing
              className="flex w-14 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-white py-2.5 opacity-0"
            >
              {[0, 150, 300].map((d) => (
                <span
                  key={d}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6b7d73]"
                  style={{ animationDelay: `${d}ms` }}
                />
              ))}
            </div>

            {/* 2 — verified */}
            <div
              data-msg="2"
              className="w-[80%] rounded-2xl rounded-bl-md bg-white p-2.5 shadow-sm"
            >
              <p className="flex items-center gap-1.5 font-extrabold text-[#17663d]">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#5fa033] text-white">
                  <Icon
                    name="check"
                    className="h-2.5 w-2.5"
                    strokeWidth={3.5}
                  />
                </span>
                Verified by pharmacist
              </p>
              <p className="mt-1 text-[#45574d]">
                All 3 medicines are in stock. Member discount applied.
              </p>
            </div>

            {/* 3 — sealed */}
            <div
              data-msg="3"
              className="w-[80%] rounded-2xl rounded-bl-md bg-white p-2.5 shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#b0101c]/10 text-[#b0101c]">
                  <Icon name="lock" className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span>
                  <span className="block font-extrabold">
                    Packed &amp; sealed
                  </span>
                  <span className="block text-[0.6rem] text-[#6b7d73]">
                    Tamper-proof, temperature-safe
                  </span>
                </span>
              </div>
            </div>

            {/* 4 — on the way */}
            <div
              data-msg="4"
              className="w-[86%] rounded-2xl rounded-bl-md bg-[#0d4426] p-2.5 text-white shadow-sm"
            >
              <p className="font-extrabold">Out for delivery</p>
              <div className="relative mt-2.5 h-6">
                <span className="absolute top-1/2 right-6 left-0 border-t-2 border-dashed border-white/25" />
                <span className="absolute top-1/2 right-0 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-[#d9a72e] text-[#0a2b19]">
                  <Icon name="home" className="h-3 w-3" strokeWidth={2.6} />
                </span>
                <span className="absolute inset-y-0 right-11 left-0">
                  <span
                    data-ride
                    className="absolute top-0.5 left-full flex h-5 w-6 items-center justify-center rounded bg-white/15"
                  >
                    <Icon name="truck" className="h-3.5 w-3.5" />
                  </span>
                </span>
              </div>
              <p className="mt-1.5 text-[0.6rem] text-white/60">
                Track live till it reaches your door
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* floating capsules */}
      <svg
        aria-hidden
        viewBox="0 0 60 24"
        className="care-float absolute top-16 left-2 w-16 -rotate-[30deg] sm:left-6"
      >
        <rect
          x="1"
          y="1"
          width="58"
          height="22"
          rx="11"
          fill="#fff"
          stroke="#cfdcd3"
          strokeWidth="2"
        />
        <path d="M30 1h18a11 11 0 0 1 0 22H30z" fill="#17663d" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 60 24"
        className="care-float care-float-delayed absolute right-2 bottom-24 w-12 rotate-[25deg] sm:right-8"
      >
        <rect
          x="1"
          y="1"
          width="58"
          height="22"
          rx="11"
          fill="#fff"
          stroke="#cfdcd3"
          strokeWidth="2"
        />
        <path d="M30 1h18a11 11 0 0 1 0 22H30z" fill="#d9a72e" />
      </svg>

      {/* side chips */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 -left-2 hidden sm:block lg:-left-6"
      >
        <div className="care-float flex items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2 shadow-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold/15 text-gold-600 dark:text-gold">
            <MedicineIcon name="percent" className="h-5 w-5" />
          </span>
          <span className="text-[0.7rem] leading-tight font-bold text-fg">
            Upto 15% off
            <br />
            <span className="font-normal text-muted">for members</span>
          </span>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 -right-2 hidden sm:block lg:-right-4"
      >
        <div className="care-float care-float-delayed flex items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2 shadow-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-gold">
            <MedicineIcon name="verify" className="h-5 w-5" />
          </span>
          <span className="text-[0.7rem] leading-tight font-bold text-fg">
            100% genuine
            <br />
            <span className="font-normal text-muted">sourced medicines</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* Feature scenes                                                      */
/* ================================================================== */

/** Pharmacist checks a prescription against the medicine strip. */
function PharmacistScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-scan]", { y: 0 })
      .set("[data-tk]", { scale: 0, transformOrigin: "50% 50%" })
      .set("[data-stamp]", {
        scale: 2,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
      })
      .to("[data-scan]", { y: 62, duration: 1.4, ease: "sine.inOut" })
      .to(
        "[data-tk]",
        { scale: 1, duration: 0.3, stagger: 0.35, ease: "back.out(3)" },
        0.25,
      )
      .to("[data-stamp]", {
        scale: 1,
        autoAlpha: 1,
        rotation: -12,
        duration: 0.35,
        ease: "back.out(2)",
      })
      .to({}, { duration: 1.3 })
      .to("[data-stamp]", { autoAlpha: 0, duration: 0.3 });
  }, 0.3);
  return (
    <svg ref={root} viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <rect width="320" height="200" fill="#eef6f0" />
      <circle cx="270" cy="40" r="26" fill={C.gold} opacity="0.14" />
      <rect y="170" width="320" height="30" fill="#cfe3d5" />
      {/* pharmacist */}
      <g transform="translate(70 170)">
        <path
          d="M-26 0 V-48 a26 22 0 0 1 52 0 V0 Z"
          fill="#fff"
          stroke={C.line}
        />
        <path
          d="M-6 -66 L0 -50 L6 -66"
          fill="none"
          stroke={C.leaf}
          strokeWidth="3"
        />
        <rect x="10" y="-40" width="10" height="4" rx="1" fill={C.green} />
        <circle cx="0" cy="-82" r="14" fill={C.skin} />
        <path d="M-14 -84 a14 14 0 0 1 28 0 q-14 -8 -28 0z" fill={C.hair} />
      </g>
      {/* prescription sheet */}
      <g>
        <rect
          x="140"
          y="40"
          width="96"
          height="120"
          rx="8"
          fill="#fff"
          stroke={C.line}
        />
        <text x="152" y="62" fontSize="16" fontWeight="800" fill={C.green}>
          ℞
        </text>
        {[78, 96, 114, 132].map((y, i) => (
          <g key={y}>
            <rect
              x="152"
              y={y}
              width={i === 3 ? 40 : 56}
              height="5"
              rx="2.5"
              fill={C.line}
            />
            <g data-tk>
              <circle cx="222" cy={y + 2.5} r="6" fill={C.leaf} />
              <path
                d={`M219.2 ${y + 2.7}l2 2 3.4-3.5`}
                fill="none"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        ))}
        <rect
          data-scan
          x="144"
          y="72"
          width="88"
          height="3"
          rx="1.5"
          fill={C.leaf}
          opacity="0.55"
        />
      </g>
      {/* stamp */}
      <g data-stamp>
        <circle
          cx="262"
          cy="132"
          r="24"
          fill="none"
          stroke={C.green}
          strokeWidth="3"
        />
        <circle
          cx="262"
          cy="132"
          r="19"
          fill="#fff"
          fillOpacity="0.8"
          stroke={C.green}
          strokeWidth="1"
        />
        <text
          x="262"
          y="130"
          textAnchor="middle"
          fontSize="7"
          fontWeight="800"
          fill={C.green}
        >
          VERIFIED
        </text>
        <text
          x="262"
          y="140"
          textAnchor="middle"
          fontSize="5.5"
          fontWeight="700"
          fill={C.green}
        >
          PHARMACIST
        </text>
      </g>
    </svg>
  );
}

/** Delivery van drives a dashed route from the store to the home. */
function DeliveryScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-van]", { x: 0 })
      .set("[data-pin]", { y: -10, autoAlpha: 0 })
      .to("[data-van]", { x: 150, duration: 2, ease: "power1.inOut" })
      .to(
        "[data-wheel]",
        {
          rotation: 540,
          transformOrigin: "50% 50%",
          duration: 2,
          ease: "power1.inOut",
        },
        "<",
      )
      .to(
        "[data-body]",
        { y: -1.5, duration: 0.12, yoyo: true, repeat: 15, ease: "sine.inOut" },
        "<",
      )
      .to("[data-pin]", {
        y: 0,
        autoAlpha: 1,
        duration: 0.4,
        ease: "bounce.out",
      })
      .to({}, { duration: 1.1 })
      .to("[data-pin]", { autoAlpha: 0, duration: 0.3 });
  }, 0.3);
  return (
    <svg ref={root} viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <rect width="320" height="200" fill="#eef6f0" />
      <circle cx="160" cy="44" r="22" fill={C.goldLight} opacity="0.55" />
      <rect y="150" width="320" height="50" fill="#cfe3d5" />
      <line
        x1="20"
        y1="172"
        x2="300"
        y2="172"
        stroke="#fff"
        strokeWidth="3"
        strokeDasharray="12 10"
      />
      {/* store */}
      <g>
        <rect
          x="16"
          y="86"
          width="62"
          height="64"
          fill="#fff"
          stroke={C.line}
        />
        <rect x="12" y="76" width="70" height="14" rx="3" fill={C.green} />
        <path
          d="M47 98v16M39 106h16"
          stroke={C.red}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="38" y="122" width="18" height="28" fill={C.glass} />
      </g>
      {/* home */}
      <g>
        <path d="M232 104 L268 76 L304 104 Z" fill={C.deep} />
        <rect
          x="240"
          y="102"
          width="56"
          height="48"
          fill="#fff"
          stroke={C.line}
        />
        <rect x="262" y="120" width="14" height="30" fill="#b8871d" />
        <rect x="246" y="110" width="12" height="10" rx="1.5" fill={C.glass} />
        <g data-pin>
          <path
            d="M268 50c-7 0-12 5-12 11.5 0 8 12 18.5 12 18.5s12-10.5 12-18.5C280 55 275 50 268 50z"
            fill={C.leaf}
          />
          <path
            d="M263.4 61.6l3 3 5.2-5.4"
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
      {/* van */}
      <g data-van>
        <g transform="translate(70 128)">
          <g data-body>
            <rect
              x="0"
              y="0"
              width="44"
              height="28"
              rx="4"
              fill="#fff"
              stroke={C.green}
              strokeWidth="2"
            />
            <path d="M44 8 h12 l9 10 v10 h-21z" fill={C.green} />
            <rect x="48" y="11" width="9" height="7" rx="1" fill={C.glass} />
            <path
              d="M22 7v14M15 14h14"
              stroke={C.red}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
          {[12, 52].map((cx) => (
            <g key={cx} data-wheel>
              <circle cx={cx} cy="30" r="7" fill={C.ink} />
              <circle cx={cx} cy="30" r="2.5" fill="#fff" />
              <line
                x1={cx}
                y1="24.5"
                x2={cx}
                y2="27.5"
                stroke="#fff"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

/** Box gets sealed with tape and a tamper-proof badge. */
function SealScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-flap]", { scaleY: 1 })
      .set("[data-strip]", { y: -50, autoAlpha: 0 })
      .set("[data-tape]", { scaleX: 0, transformOrigin: "0% 50%" })
      .set("[data-badge]", { scale: 0, transformOrigin: "50% 50%" })
      .to("[data-strip]", {
        y: 0,
        autoAlpha: 1,
        duration: 0.6,
        stagger: 0.18,
        ease: "power2.in",
      })
      .to("[data-flap]", {
        scaleY: 0,
        transformOrigin: "50% 100%",
        duration: 0.35,
        stagger: 0.1,
      })
      .to("[data-tape]", { scaleX: 1, duration: 0.5, ease: "power2.inOut" })
      .to("[data-badge]", { scale: 1, duration: 0.45, ease: "back.out(3)" })
      .to({}, { duration: 1.3 });
  }, 0.4);
  return (
    <svg ref={root} viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <rect width="320" height="200" fill="#eef6f0" />
      <circle cx="60" cy="56" r="34" fill={C.leaf} opacity="0.12" />
      <rect y="172" width="320" height="28" fill="#cfe3d5" />
      {/* strips falling in */}
      <g>
        <rect
          data-strip
          x="128"
          y="78"
          width="26"
          height="40"
          rx="4"
          fill="#fff"
          stroke={C.green}
          strokeWidth="1.5"
        />
        <rect
          data-strip
          x="160"
          y="72"
          width="30"
          height="46"
          rx="5"
          fill={C.goldLight}
          stroke={C.gold}
          strokeWidth="1.5"
        />
      </g>
      {/* box */}
      <rect x="100" y="108" width="120" height="64" rx="4" fill="#d9b382" />
      <rect x="100" y="108" width="120" height="10" fill="#c99d68" />
      <path data-flap d="M100 108 L82 86 L160 86 L160 108 Z" fill="#e6c595" />
      <path data-flap d="M220 108 L238 86 L160 86 L160 108 Z" fill="#e6c595" />
      <rect data-tape x="100" y="106" width="120" height="8" fill={C.gold} />
      <text
        x="160"
        y="150"
        textAnchor="middle"
        fontSize="9"
        fontWeight="800"
        fill="#7a5a32"
      >
        HANDLE WITH CARE
      </text>
      <g data-badge>
        <circle
          cx="222"
          cy="104"
          r="18"
          fill={C.red}
          stroke="#fff"
          strokeWidth="3"
        />
        <rect x="215" y="102" width="14" height="10" rx="2" fill="#fff" />
        <path
          d="M217.5 102v-3a4.5 4.5 0 0 1 9 0v3"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
        />
      </g>
    </svg>
  );
}

/* ================================================================== */
/* Member savings receipt (example bill, MRP struck through)           */
/* ================================================================== */

export function SavingsReceipt() {
  const root = useLoop<HTMLDivElement>((tl, q) => {
    const out = q("[data-pay]")[0] as HTMLElement;
    const n = { v: 1000 };
    tl.set("[data-strike]", { scaleX: 0, transformOrigin: "0% 50%" })
      .set("[data-save]", { scale: 0, autoAlpha: 0 })
      .call(() => (out.textContent = "₹1,000"))
      .to(
        "[data-strike]",
        { scaleX: 1, duration: 0.5, ease: "power2.inOut" },
        "+=0.5",
      )
      .fromTo(
        n,
        { v: 1000 },
        {
          v: 850,
          duration: 0.9,
          ease: "power2.out",
          onUpdate: () =>
            (out.textContent = `₹${Math.round(n.v).toLocaleString("en-IN")}`),
        },
      )
      .to("[data-save]", {
        scale: 1,
        autoAlpha: 1,
        duration: 0.4,
        ease: "back.out(3)",
      })
      .to({}, { duration: 2 });
  }, 0.2);
  return (
    <div
      ref={root}
      className="relative w-full max-w-xs rounded-2xl bg-white p-5 text-brand-900 shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[#6b7d73] uppercase">
          Example bill
        </p>
        <span className="text-brand">
          <MedicineIcon name="pill" className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-3 space-y-1.5 border-b border-dashed border-[#cfdcd3] pb-3 text-sm">
        <div className="flex justify-between">
          <span className="text-[#6b7d73]">Medicines (MRP)</span>
          <span className="relative font-semibold">
            ₹1,000
            <span
              data-strike
              className="absolute top-1/2 right-0 left-0 h-0.5 bg-[#b0101c]"
            />
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#6b7d73]">Member discount</span>
          <span className="font-semibold text-[#17663d]">− 15%</span>
        </div>
      </div>
      <div className="mt-3 flex items-end justify-between">
        <span className="text-sm font-bold">You pay</span>
        <span
          data-pay
          className="text-3xl leading-none font-extrabold text-[#17663d]"
        >
          ₹850
        </span>
      </div>
      <span
        data-save
        className="absolute -top-3 -right-3 rounded-full bg-gold px-3 py-1.5 text-xs font-extrabold text-brand-900 shadow-lg"
      >
        Saved ₹150
      </span>
    </div>
  );
}

const SCENES = {
  pharmacist: PharmacistScene,
  delivery: DeliveryScene,
  seal: SealScene,
};

export function MedicineFeatureScene({ kind }: { kind: keyof typeof SCENES }) {
  const Scene = SCENES[kind];
  return <Scene />;
}
