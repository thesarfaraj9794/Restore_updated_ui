"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoop } from "@/lib/useLoop";
import Icon from "./ui/Icon";

/* Doctor consultation page art: video call hero, day/night dial, feature tabs, credit bars, mini icons. */

const C = {
  green: "#17663d",
  deep: "#0d4426",
  night: "#0a2b19",
  leaf: "#5fa033",
  gold: "#d9a72e",
  red: "#b0101c",
  skin: "#c98d6a",
  skin2: "#a8714f",
  hair: "#2b211c",
  line: "#cfdcd3",
};

/* ================================================================== */
/* Mini icons (24×24, currentColor)                                    */
/* ================================================================== */

function VideoArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-rec]",
      { scale: 1 },
      {
        scale: 1.6,
        autoAlpha: 0.3,
        transformOrigin: "50% 50%",
        duration: 0.5,
        yoyo: true,
        repeat: 3,
      },
    ).fromTo(
      "[data-lens]",
      { x: 0 },
      { x: 1.5, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" },
      0,
    );
  }, 0.6);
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
      >
        <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
        <g data-lens>
          <path d="M15.5 10.5l6-3.5v10l-6-3.5" />
        </g>
      </g>
      <circle data-rec cx="6.5" cy="10" r="1.4" fill={C.red} />
    </svg>
  );
}

function StethoArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-beat]",
      { scale: 1 },
      {
        scale: 1.3,
        transformOrigin: "50% 50%",
        duration: 0.16,
        yoyo: true,
        repeat: 3,
        ease: "power2.out",
      },
    ).to(
      "[data-chest]",
      {
        rotation: 10,
        svgOrigin: "18 15",
        duration: 0.3,
        yoyo: true,
        repeat: 1,
      },
      0,
    );
  }, 0.8);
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
        <path d="M5 3v5a4 4 0 0 0 8 0V3" />
        <path d="M9 12v3a5 5 0 0 0 9 2.9" />
        <g data-chest>
          <circle cx="18" cy="13" r="2.4" />
        </g>
      </g>
      <path
        data-beat
        d="M20.5 3.2c-.6-.9-2.1-.6-2.1.6 0 1 2.1 2.2 2.1 2.2s2.1-1.2 2.1-2.2c0-1.2-1.5-1.5-2.1-.6z"
        fill={C.red}
      />
    </svg>
  );
}

function RxArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-sign]",
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.7, ease: "power1.inOut" },
    )
      .fromTo(
        "[data-ok]",
        { scale: 0 },
        {
          scale: 1,
          transformOrigin: "50% 50%",
          duration: 0.35,
          ease: "back.out(3)",
        },
      )
      .to("[data-sign]", { strokeDashoffset: -1, duration: 0.35 }, "+=0.8")
      .to("[data-ok]", { scale: 0, duration: 0.2 }, "<");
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
        <rect x="4" y="2.5" width="13" height="19" rx="2.5" />
        <path
          d="M7.5 7h2.2a1.3 1.3 0 0 1 0 2.6H7.5V7zm0 2.6V12M9.5 9.6l2.2 2.4"
          strokeWidth="1.6"
        />
        <path
          data-sign
          d="M7 17c1-1.6 1.8-1.6 2.2 0s1.2 1.4 2-.4 1.4-.8 2.3.2"
          strokeWidth="1.4"
          pathLength={1}
          strokeDasharray="1"
        />
      </g>
      <g data-ok>
        <circle cx="18.5" cy="18" r="4" fill={C.leaf} />
        <path
          d="M16.6 18.1l1.3 1.3 2.4-2.5"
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

function MoonArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-star]",
      { scale: 0, autoAlpha: 0 },
      {
        scale: 1,
        autoAlpha: 1,
        transformOrigin: "50% 50%",
        duration: 0.35,
        stagger: 0.2,
        ease: "back.out(3)",
      },
    )
      .to(
        "[data-moon]",
        {
          rotation: -15,
          svgOrigin: "11 13",
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut",
        },
        0,
      )
      .to(
        "[data-star]",
        { autoAlpha: 0, duration: 0.3, stagger: 0.1 },
        "+=0.6",
      );
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <path
        data-moon
        d="M18.5 15.5A8 8 0 0 1 8.5 4a8 8 0 1 0 10 11.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        data-star
        d="M17 3l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z"
        fill={C.gold}
      />
      <path
        data-star
        d="M21 8l.4.9.9.4-.9.4-.4.9-.4-.9-.9-.4.9-.4z"
        fill={C.gold}
      />
    </svg>
  );
}

function ShieldArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-ck]",
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.45 },
    )
      .fromTo(
        "[data-ring]",
        { scale: 0.8, autoAlpha: 0.8 },
        { scale: 1.4, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.6 },
        "<0.2",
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

function FolderArt() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-doc]",
      { y: -8, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.2, ease: "power2.in" },
    )
      .to("[data-front]", {
        scaleY: 0.85,
        transformOrigin: "50% 100%",
        duration: 0.12,
        yoyo: true,
        repeat: 1,
      })
      .to("[data-doc]", { autoAlpha: 0, duration: 0.25 }, "+=0.8");
  });
  return (
    <svg
      ref={root}
      viewBox="0 0 24 24"
      className="h-full w-full overflow-visible"
      aria-hidden
    >
      <rect
        data-doc
        x="7"
        y="4"
        width="8"
        height="10"
        rx="1"
        fill="#fff"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        data-doc
        x="10"
        y="3"
        width="8"
        height="10"
        rx="1"
        fill="#fff"
        stroke={C.gold}
        strokeWidth="1.2"
      />
      <path
        data-front
        d="M2.5 9.5h19l-1.5 10a1.5 1.5 0 0 1-1.5 1.3h-13A1.5 1.5 0 0 1 4 19.5z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 9.5V5a1.5 1.5 0 0 1 1.5-1.5h4l2 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MINI = {
  video: VideoArt,
  stetho: StethoArt,
  rx: RxArt,
  moon: MoonArt,
  shield: ShieldArt,
  folder: FolderArt,
};
export type ConsultIconName = keyof typeof MINI;

export function ConsultIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ConsultIconName;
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
/* Illustrated people                                                  */
/* ================================================================== */

function DoctorFigure() {
  return (
    <svg
      viewBox="0 0 480 330"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="cs-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef6f1" />
          <stop offset="1" stopColor="#d9e9df" />
        </linearGradient>
        <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f1df" />
          <stop offset="1" stopColor="#e6f0e2" />
        </linearGradient>
        <linearGradient id="cs-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e9efeb" />
        </linearGradient>
        <radialGradient id="cs-light" cx="0.35" cy="0.3" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* room */}
      <rect width="480" height="330" fill="url(#cs-wall)" />
      <rect width="480" height="330" fill="url(#cs-light)" />
      {/* window with a branch */}
      <rect x="34" y="34" width="118" height="150" rx="8" fill="#fff" />
      <rect x="42" y="42" width="102" height="134" rx="4" fill="url(#cs-sky)" />
      <path d="M93 42v134M42 109h102" stroke="#fff" strokeWidth="5" />
      <path
        d="M44 160 C70 140 92 132 120 100"
        fill="none"
        stroke="#6f8f5a"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[
        [64, 146, -30],
        [82, 134, 20],
        [98, 122, -25],
        [112, 108, 25],
      ].map(([x, y, r]) => (
        <ellipse
          key={`${x}`}
          cx={x}
          cy={y}
          rx="9"
          ry="4.5"
          fill={C.leaf}
          opacity="0.75"
          transform={`rotate(${r} ${x} ${y})`}
        />
      ))}
      {/* shelf */}
      <rect x="336" y="96" width="112" height="7" rx="3" fill="#c5d8cb" />
      <rect
        x="346"
        y="64"
        width="12"
        height="32"
        rx="2"
        fill={C.green}
        opacity="0.75"
      />
      <rect
        x="360"
        y="70"
        width="10"
        height="26"
        rx="2"
        fill={C.gold}
        opacity="0.85"
      />
      <rect
        x="372"
        y="60"
        width="13"
        height="36"
        rx="2"
        fill={C.deep}
        opacity="0.55"
      />
      <path d="M410 96 h26 l-4 -18 h-18z" fill="#fff" />
      <path
        d="M423 78 c-10 -10 -12 -22 -4 -26 c2 8 4 14 4 26z M423 78 c8 -12 16 -16 20 -12 c-6 4 -12 8 -20 12z"
        fill={C.leaf}
      />
      {/* certificate */}
      <rect
        x="356"
        y="128"
        width="64"
        height="48"
        rx="4"
        fill="#fff"
        stroke="#c5d8cb"
      />
      <rect x="366" y="140" width="44" height="4" rx="2" fill="#c5d8cb" />
      <rect x="372" y="150" width="32" height="3" rx="1.5" fill="#dbe6de" />
      <circle cx="388" cy="164" r="5" fill={C.gold} opacity="0.8" />

      {/* doctor */}
      <g transform="translate(232 330)">
        {/* shoulders + coat */}
        <path
          d="M-138 0 C-134 -72 -96 -108 -40 -118 L40 -118 C96 -108 134 -72 138 0 Z"
          fill="url(#cs-coat)"
        />
        <path d="M-40 -118 L0 -56 L40 -118 Z" fill={C.green} />
        <path d="M-12 -98 L0 -74 L12 -98 L0 -104 Z" fill={C.deep} />
        {/* lapels */}
        <path
          d="M-40 -118 L-6 -40 L-30 -22 L-66 -104 Z"
          fill="#f4f7f5"
          stroke="#d6e1da"
        />
        <path
          d="M40 -118 L6 -40 L30 -22 L66 -104 Z"
          fill="#f4f7f5"
          stroke="#d6e1da"
        />
        {/* pocket + badge */}
        <rect x="58" y="-64" width="34" height="5" rx="2" fill="#d6e1da" />
        <rect
          x="62"
          y="-58"
          width="26"
          height="16"
          rx="3"
          fill="#fff"
          stroke="#d6e1da"
        />
        <rect x="66" y="-53" width="12" height="2.5" rx="1" fill={C.green} />
        <rect x="66" y="-48" width="18" height="2" rx="1" fill="#c5d8cb" />
        {/* stethoscope */}
        <path
          d="M-30 -116 C-48 -86 -46 -58 -28 -48 M30 -116 C48 -86 46 -58 28 -48"
          fill="none"
          stroke={C.night}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M-28 -48 C-12 -38 12 -38 28 -48"
          fill="none"
          stroke={C.night}
          strokeWidth="4.5"
        />
        <circle
          cx="0"
          cy="-36"
          r="9"
          fill={C.gold}
          stroke={C.night}
          strokeWidth="3.5"
        />
        {/* neck */}
        <path d="M-18 -142 h36 v28 c-6 8 -30 8 -36 0z" fill={C.skin2} />
        {/* head */}
        <ellipse cx="0" cy="-184" rx="42" ry="48" fill={C.skin} />
        <ellipse cx="-42" cy="-180" rx="7" ry="11" fill={C.skin2} />
        <ellipse cx="42" cy="-180" rx="7" ry="11" fill={C.skin2} />
        <path
          d="M-44 -190 C-48 -238 48 -246 44 -188 C40 -206 20 -218 -6 -214 C-24 -212 -38 -206 -44 -190 Z"
          fill={C.hair}
        />
        <path
          d="M-6 -214 C10 -226 34 -220 44 -200"
          fill="none"
          stroke="#3a2c25"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* brows, glasses, eyes */}
        <path
          d="M-27 -197 q10 -6 19 -1 M8 -198 q10 -5 19 1"
          fill="none"
          stroke={C.hair}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <g fill="none" stroke={C.night} strokeWidth="2.4">
          <rect x="-31" y="-192" width="25" height="18" rx="7" />
          <rect x="6" y="-192" width="25" height="18" rx="7" />
          <path d="M-6 -184 h12" />
        </g>
        <g data-eyes>
          <ellipse cx="-18" cy="-183" rx="3.4" ry="3.8" fill={C.hair} />
          <ellipse cx="18" cy="-183" rx="3.4" ry="3.8" fill={C.hair} />
        </g>
        <path
          d="M0 -176 q-4 10 2 12"
          fill="none"
          stroke={C.skin2}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          data-mouth
          d="M-13 -153 q13 10 26 0 q-13 5 -26 0z"
          fill="#7d3b2a"
        />
        <ellipse
          cx="-26"
          cy="-160"
          rx="7"
          ry="4"
          fill="#e39a86"
          opacity="0.35"
        />
        <ellipse
          cx="26"
          cy="-160"
          rx="7"
          ry="4"
          fill="#e39a86"
          opacity="0.35"
        />
      </g>
    </svg>
  );
}

function PatientFigure() {
  return (
    <svg
      viewBox="0 0 90 120"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <rect width="90" height="120" fill="#f6efe2" />
      <rect
        x="56"
        y="12"
        width="24"
        height="18"
        rx="3"
        fill={C.gold}
        opacity="0.3"
      />
      <g transform="translate(45 120)">
        <path
          d="M-40 0 C-38 -30 -24 -44 0 -46 C24 -44 38 -30 40 0 Z"
          fill={C.leaf}
        />
        <rect x="-7" y="-56" width="14" height="12" fill={C.skin2} />
        <circle cx="0" cy="-72" r="18" fill="#d9a07c" />
        <path
          d="M-20 -70 C-24 -100 24 -100 20 -70 C18 -84 8 -90 -2 -88 C-12 -86 -18 -80 -20 -70 Z"
          fill="#4a3426"
        />
        <circle cx="-6" cy="-72" r="1.8" fill={C.hair} />
        <circle cx="6" cy="-72" r="1.8" fill={C.hair} />
        <path
          d="M-5 -63 q5 3 10 0"
          fill="none"
          stroke="#7d3b2a"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/* ================================================================== */
/* Hero — a video consultation from connect to e-prescription          */
/* ================================================================== */

export function ConsultCallVisual() {
  const root = useLoop<HTMLDivElement>((tl, q) => {
    const timer = q("[data-timer]")[0] as HTMLElement;
    const status = q("[data-status]")[0] as HTMLElement;
    const t = { s: 0 };
    const clock = () => {
      const v = Math.round(t.s);
      timer.textContent = `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
    };

    tl.call(() => {
      status.textContent = "Connecting";
      t.s = 0;
      clock();
    })
      .set("[data-connect]", { autoAlpha: 1 })
      .set("[data-rx]", { autoAlpha: 0, x: -30 })
      .set("[data-pip], [data-third]", { autoAlpha: 0, y: 10 })
      .fromTo(
        "[data-ring]",
        { scale: 0.6, autoAlpha: 0.9 },
        { scale: 1.6, autoAlpha: 0, duration: 0.9, stagger: 0.3, repeat: 1 },
      )
      .to("[data-connect]", { autoAlpha: 0, duration: 0.4 })
      .call(() => (status.textContent = "Live"))
      .to(
        "[data-pip]",
        { autoAlpha: 1, y: 0, duration: 0.4, ease: "back.out(2)" },
        "<",
      )
      .to(
        "[data-third]",
        { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
        "<0.15",
      )
      .to(t, { s: 272, duration: 4.2, ease: "none", onUpdate: clock }, "<")
      .to(
        "[data-mouth]",
        {
          scaleY: 0.25,
          transformOrigin: "50% 50%",
          duration: 0.14,
          yoyo: true,
          repeat: 23,
        },
        "<",
      )
      .to(
        "[data-wave]",
        {
          scaleY: "random(0.25, 1)",
          duration: 0.18,
          yoyo: true,
          repeat: 21,
          repeatRefresh: true,
          stagger: { each: 0.04 },
        },
        "<",
      )
      .to(
        "[data-eyes]",
        {
          scaleY: 0.1,
          transformOrigin: "50% 50%",
          duration: 0.08,
          yoyo: true,
          repeat: 1,
        },
        "<1.2",
      )
      .to(
        "[data-eyes]",
        { scaleY: 0.1, duration: 0.08, yoyo: true, repeat: 1 },
        "<2",
      )
      .call(() => (status.textContent = "Prescription sent"))
      .to("[data-rx]", {
        autoAlpha: 1,
        x: 0,
        duration: 0.5,
        ease: "back.out(1.8)",
      })
      .to({}, { duration: 2.6 });
  }, 0.3);

  return (
    <div
      ref={root}
      className="relative mx-auto w-full max-w-[37rem] pt-6 pb-10 lg:mr-0"
    >
      {/* soft glow + rings behind the window */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 h-[120%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(95,160,51,0.20),rgba(95,160,51,0.06)_60%,transparent)]"
      />
      <div
        aria-hidden
        className="absolute -top-2 -right-4 h-40 w-40 rounded-full border border-dashed border-gold/50 [animation-duration:30s] motion-safe:animate-spin"
      />

      <div className="relative rounded-[2rem] bg-brand-900 p-2.5 shadow-[0_50px_90px_-35px_rgba(10,43,25,0.7)] ring-1 ring-white/10">
        {/* window bar */}
        <div className="flex items-center justify-between gap-3 px-3 pt-1.5 pb-3 text-white">
          <span className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold text-brand-900">
              <Icon name="video" className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-extrabold">Restore Care</span>
              <span className="block text-[0.6rem] text-white/55">
                Secure video consultation
              </span>
            </span>
          </span>
          <span className="flex items-center gap-2">
            <span className="hidden items-center gap-1 rounded-md bg-white/10 px-1.5 py-0.5 text-[0.6rem] font-extrabold text-gold sm:inline-flex">
              HD
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.65rem] font-bold">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff5a5a]" />
              <span data-status aria-live="polite">
                Live
              </span>
              <span data-timer className="text-white/60 tabular-nums">
                04:32
              </span>
            </span>
          </span>
        </div>

        {/* screen */}
        <div className="relative aspect-[16/11] overflow-hidden rounded-[1.5rem]">
          <DoctorFigure />

          {/* patient pip */}
          <span
            data-pip
            className="absolute top-3 right-3 h-24 w-[4.5rem] overflow-hidden rounded-xl border-2 border-white/90 shadow-lg sm:h-28 sm:w-20"
          >
            <PatientFigure />
            <span className="absolute bottom-1 left-1 rounded bg-black/40 px-1 text-[0.5rem] font-bold text-white">
              You
            </span>
          </span>

          {/* lower third */}
          <div
            data-third
            className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-brand-900/80 px-3.5 py-2.5 text-white backdrop-blur-md"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold">
                General physician
              </p>
              <p className="flex items-center gap-1 text-[0.62rem] font-semibold text-[#c7e6a4]">
                <Icon name="shield" className="h-3 w-3" strokeWidth={2.6} />{" "}
                Verified doctor
              </p>
            </div>
            <span className="flex h-5 items-end gap-[3px]" aria-hidden>
              {Array.from({ length: 9 }, (_, i) => (
                <span
                  key={i}
                  data-wave
                  className="w-[3px] origin-bottom rounded-full bg-gold"
                  style={{
                    height: "100%",
                    transform: `scaleY(${[0.35, 0.7, 0.5, 1, 0.6, 0.85, 0.45, 0.7, 0.3][i]})`,
                  }}
                />
              ))}
            </span>
          </div>

          {/* connecting overlay */}
          <span
            data-connect
            className="invisible absolute inset-0 flex flex-col items-center justify-center bg-brand-900/85 text-white opacity-0"
          >
            <span className="relative flex h-16 w-16 items-center justify-center">
              <span
                data-ring
                className="absolute inset-0 rounded-full border-2 border-gold"
              />
              <span
                data-ring
                className="absolute inset-0 rounded-full border-2 border-gold"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-brand-900">
                <Icon name="video" className="h-5 w-5" strokeWidth={2.2} />
              </span>
            </span>
            <span className="mt-3 text-sm font-bold">
              Connecting you to a doctor…
            </span>
          </span>
        </div>

        {/* controls */}
        <div className="flex items-center justify-center gap-2.5 pt-3 pb-1.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
            </svg>
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
            <Icon name="video" className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
            <Icon name="file" className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="flex h-10 items-center gap-1.5 rounded-full bg-[#d93a3a] px-4 text-xs font-bold text-white">
            <Icon
              name="phone"
              className="h-4 w-4 rotate-[135deg]"
              strokeWidth={2.2}
            />{" "}
            End
          </span>
        </div>
      </div>

      {/* e-prescription card */}
      <div
        data-rx
        className="absolute -bottom-1 -left-2 w-56 rounded-2xl border border-line bg-surface p-3.5 shadow-xl sm:-left-8"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-gold">
            <ConsultIcon name="rx" className="h-5.5 w-5.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold text-fg">
              e-Prescription ready
            </p>
            <p className="text-[0.62rem] text-muted">Sent to your phone</p>
          </div>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-leaf/15 text-leaf">
            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
        </div>
      </div>

      {/* chip */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-16 -left-3 hidden sm:block lg:-left-10"
      >
        <div className="care-float flex items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2 shadow-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold/15 text-gold-600 dark:text-gold">
            <ConsultIcon name="stetho" className="h-5 w-5" />
          </span>
          <span className="text-[0.7rem] leading-tight font-bold text-fg">
            20+ specialties
            <br />
            <span className="font-normal text-muted">one tap away</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* 24/7 dial — sun and moon orbit, sky shifts day ↔ night              */
/* ================================================================== */

export function DayNightDial() {
  const root = useLoop<SVGSVGElement>((tl, q) => {
    const label = q("[data-when]")[0] as SVGTextElement;
    tl.fromTo(
      "[data-orbit]",
      { rotation: 0 },
      { rotation: 360, svgOrigin: "120 130", duration: 8, ease: "none" },
    )
      .to(
        "[data-sky]",
        { attr: { fill: "#0a2b19" }, duration: 2, ease: "sine.inOut" },
        1.2,
      )
      .to("[data-stars]", { autoAlpha: 1, duration: 1 }, 2)
      .call(() => (label.textContent = "3:00 AM"), undefined, 3)
      .to("[data-stars]", { autoAlpha: 0, duration: 1 }, 5.6)
      .to(
        "[data-sky]",
        { attr: { fill: "#2f8a55" }, duration: 2, ease: "sine.inOut" },
        5.2,
      )
      .call(() => (label.textContent = "3:00 PM"), undefined, 7);
  }, 0);
  return (
    <svg ref={root} viewBox="0 0 240 240" className="h-full w-full" aria-hidden>
      <defs>
        <clipPath id="cs-dial">
          <circle cx="120" cy="120" r="110" />
        </clipPath>
      </defs>
      <g clipPath="url(#cs-dial)">
        <rect data-sky width="240" height="240" fill="#2f8a55" />
        <g data-stars opacity="0">
          {[
            [60, 60],
            [170, 50],
            [190, 100],
            [44, 110],
            [120, 36],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#fff" />
          ))}
        </g>
        <g data-orbit>
          <circle cx="120" cy="40" r="16" fill={C.gold} />
          <circle cx="120" cy="40" r="22" fill={C.gold} opacity="0.25" />
          <path
            d="M126 206a14 14 0 1 1-12-22 11 11 0 0 0 12 22z"
            fill="#f1ead6"
          />
        </g>
        <path d="M0 160 Q60 136 120 152 T240 146 V240 H0Z" fill={C.deep} />
        <path d="M0 182 Q70 164 140 178 T240 172 V240 H0Z" fill={C.night} />
        {/* clinic */}
        <rect x="96" y="150" width="48" height="36" rx="3" fill="#fff" />
        <path
          d="M120 158v14M113 165h14"
          stroke={C.red}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="112" y="176" width="16" height="10" fill="#f1d48a" />
      </g>
      <circle
        cx="120"
        cy="120"
        r="110"
        fill="none"
        stroke={C.gold}
        strokeOpacity="0.4"
        strokeWidth="2"
        strokeDasharray="2 6"
      />
      <rect x="78" y="204" width="84" height="22" rx="11" fill="#fff" />
      <text
        data-when
        x="120"
        y="219"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill={C.night}
      >
        3:00 PM
      </text>
    </svg>
  );
}

/* ================================================================== */
/* Feature tabs                                                        */
/* ================================================================== */

function HdScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.fromTo(
      "[data-bar]",
      { scaleY: 0.2 },
      { scaleY: 1, transformOrigin: "50% 100%", duration: 0.3, stagger: 0.12 },
    )
      .fromTo(
        "[data-hd]",
        { scale: 0 },
        {
          scale: 1,
          transformOrigin: "50% 50%",
          duration: 0.4,
          ease: "back.out(3)",
        },
      )
      .fromTo(
        "[data-lock]",
        { y: -6, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.4, ease: "bounce.out" },
      )
      .to({}, { duration: 1.2 })
      .to("[data-hd], [data-lock]", { autoAlpha: 0, duration: 0.3 });
  }, 0.3);
  return (
    <svg ref={root} viewBox="0 0 320 220" className="h-full w-full" aria-hidden>
      <rect width="320" height="220" fill="#eef6f0" />
      <rect x="60" y="30" width="200" height="130" rx="12" fill={C.night} />
      <rect x="68" y="38" width="184" height="114" rx="8" fill="#d3e6da" />
      <circle cx="160" cy="90" r="26" fill={C.skin} />
      <path
        d="M134 86 C132 56 188 56 186 86 C176 72 144 70 134 86Z"
        fill={C.hair}
      />
      <path d="M110 152 C112 122 208 122 210 152 Z" fill="#fff" />
      <path d="M40 170 h240 l-16 16 H56Z" fill={C.green} />
      <g data-hd>
        <rect x="214" y="46" width="30" height="18" rx="4" fill={C.gold} />
        <text
          x="229"
          y="59"
          textAnchor="middle"
          fontSize="10"
          fontWeight="900"
          fill={C.night}
        >
          HD
        </text>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          data-bar
          x={78 + i * 7}
          y={62 - i * 5}
          width="4"
          height={6 + i * 5}
          rx="1"
          fill={C.leaf}
        />
      ))}
      <g data-lock>
        <circle cx="160" cy="196" r="14" fill={C.leaf} />
        <rect x="154" y="194" width="12" height="9" rx="2" fill="#fff" />
        <path
          d="M156.5 194v-3a3.5 3.5 0 0 1 7 0v3"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

function SpecialistsScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-tick]", { scale: 0, transformOrigin: "50% 50%" })
      .fromTo(
        "[data-av]",
        { y: 8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.08 },
      )
      .to("[data-tick]", {
        scale: 1,
        duration: 0.3,
        stagger: 0.1,
        ease: "back.out(3)",
      })
      .to({}, { duration: 1.4 });
  }, 0.3);
  const tones = [C.green, C.gold, C.leaf, "#2f8a55", C.deep, "#b8871d"];
  return (
    <svg ref={root} viewBox="0 0 320 220" className="h-full w-full" aria-hidden>
      <rect width="320" height="220" fill="#eef6f0" />
      {tones.map((tone, i) => {
        const x = 70 + (i % 3) * 90;
        const y = 66 + Math.floor(i / 3) * 90;
        return (
          <g key={i}>
            <g data-av>
              <circle cx={x} cy={y} r="32" fill="#fff" stroke={C.line} />
              <circle
                cx={x}
                cy={y - 6}
                r="11"
                fill={i % 2 ? C.skin : "#d9a07c"}
              />
              <path d={`M${x - 20} ${y + 22} a20 16 0 0 1 40 0`} fill={tone} />
            </g>
            <g data-tick>
              <circle
                cx={x + 23}
                cy={y - 23}
                r="9"
                fill={C.leaf}
                stroke="#fff"
                strokeWidth="2"
              />
              <path
                d={`M${x + 19} ${y - 23}l2.6 2.6 4.4-4.6`}
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function RxScene() {
  const root = useLoop<SVGSVGElement>((tl) => {
    tl.set("[data-paper]", { x: -80, autoAlpha: 0 })
      .set("[data-sig]", { strokeDashoffset: 1 })
      .set("[data-ping]", { scale: 0, transformOrigin: "50% 50%" })
      .to("[data-sig]", {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: "power1.inOut",
      })
      .to("[data-paper]", {
        x: 0,
        autoAlpha: 1,
        duration: 0.6,
        ease: "power2.out",
      })
      .to("[data-ping]", { scale: 1, duration: 0.35, ease: "back.out(3)" })
      .to({}, { duration: 1.3 });
  }, 0.3);
  return (
    <svg ref={root} viewBox="0 0 320 220" className="h-full w-full" aria-hidden>
      <rect width="320" height="220" fill="#eef6f0" />
      {/* pad */}
      <rect
        x="30"
        y="40"
        width="110"
        height="140"
        rx="8"
        fill="#fff"
        stroke={C.line}
      />
      <text x="44" y="68" fontSize="20" fontWeight="800" fill={C.green}>
        ℞
      </text>
      {[84, 100, 116].map((y) => (
        <rect
          key={y}
          x="44"
          y={y}
          width="80"
          height="5"
          rx="2.5"
          fill={C.line}
        />
      ))}
      <path
        data-sig
        d="M48 154c6-12 12-12 14 0s8 8 12-4 8-6 14 2 8 2 12-4"
        fill="none"
        stroke={C.night}
        strokeWidth="2.4"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
      />
      {/* phone */}
      <rect x="196" y="24" width="94" height="172" rx="14" fill={C.night} />
      <rect x="202" y="34" width="82" height="152" rx="8" fill="#fff" />
      <g data-paper>
        <rect
          x="210"
          y="56"
          width="66"
          height="84"
          rx="5"
          fill="#f3f8f4"
          stroke={C.line}
        />
        <text x="218" y="74" fontSize="11" fontWeight="800" fill={C.green}>
          ℞
        </text>
        {[82, 92, 102].map((y) => (
          <rect
            key={y}
            x="218"
            y={y}
            width="48"
            height="4"
            rx="2"
            fill={C.line}
          />
        ))}
        <path
          d="M220 124c3-6 6-6 7 0s4 4 6-2 4-3 7 1"
          fill="none"
          stroke={C.night}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <g data-ping>
        <circle
          cx="282"
          cy="40"
          r="12"
          fill={C.leaf}
          stroke="#fff"
          strokeWidth="2.5"
        />
        <path
          d="M277 40.2l3.2 3.2 5.6-5.8"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M150 110 h34"
        stroke={C.gold}
        strokeWidth="3"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <path
        d="M180 103 l8 7 -8 7"
        fill="none"
        stroke={C.gold}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const TAB_SCENES = [HdScene, SpecialistsScene, RxScene];
const TAB_ICONS: ConsultIconName[] = ["video", "stetho", "rx"];

export function ConsultFeatureTabs({
  items,
}: {
  items: { title: string; body: string }[];
}) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = window.setInterval(
      () => setActive((a) => (a + 1) % items.length),
      6000,
    );
    return () => window.clearInterval(id);
  }, [auto, items.length]);

  const Scene = TAB_SCENES[active] ?? HdScene;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
      <div
        role="tablist"
        aria-label="Consultation features"
        className="flex flex-col gap-3"
      >
        {items.map((f, i) => {
          const on = i === active;
          return (
            <button
              key={f.title}
              type="button"
              role="tab"
              id={`cs-tab-${i}`}
              aria-selected={on}
              aria-controls="cs-panel"
              onClick={() => {
                setActive(i);
                setAuto(false);
              }}
              className={`group relative flex gap-4 overflow-hidden rounded-[1.25rem] border p-5 text-left transition-all duration-300 ${
                on
                  ? "border-brand bg-surface shadow-[var(--shadow-card)]"
                  : "border-line bg-transparent hover:bg-surface"
              }`}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                  on
                    ? "bg-brand text-gold"
                    : "bg-brand/10 text-brand dark:text-gold"
                }`}
              >
                <ConsultIcon
                  name={TAB_ICONS[i] ?? "video"}
                  className="h-6 w-6"
                />
              </span>
              <span>
                <span className="block text-lg font-extrabold text-fg">
                  {f.title}
                </span>
                <span
                  className={`block overflow-hidden leading-relaxed text-muted transition-all duration-300 ${on ? "mt-1 max-h-24 opacity-100" : "max-h-0 opacity-0"}`}
                >
                  {f.body}
                </span>
              </span>
              {on && auto && (
                <span
                  key={active}
                  aria-hidden
                  className="absolute bottom-0 left-0 h-0.5 w-full origin-left animate-[progress_6s_linear] bg-gold"
                />
              )}
            </button>
          );
        })}
      </div>
      <div
        id="cs-panel"
        role="tabpanel"
        aria-labelledby={`cs-tab-${active}`}
        className="aspect-[16/11] overflow-hidden rounded-[1.75rem] border border-line bg-[#eef6f0] shadow-[var(--shadow-card)]"
      >
        <Scene key={active} />
      </div>
    </div>
  );
}

/* ================================================================== */
/* Consultation credits per plan — bars grow on scroll                 */
/* ================================================================== */

export function ConsultCredits({
  rows,
}: {
  rows: {
    name: string;
    who: string;
    gm: number;
    cardio: number;
    featured?: boolean;
  }[];
}) {
  const root = useRef<HTMLDivElement>(null);
  const max = Math.max(...rows.map((r) => r.gm + r.cardio), 1);
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-seg]", {
          scaleX: 0,
          transformOrigin: "0% 50%",
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="space-y-4">
      {rows.map((r) => (
        <div
          key={r.name}
          className="grid items-center gap-2 sm:grid-cols-[11rem_1fr_4.5rem] sm:gap-5"
        >
          <div>
            <p className="flex items-center gap-2 font-bold text-white">
              {r.name}
              {r.featured && (
                <span className="rounded-full bg-gold px-1.5 py-0.5 text-[0.55rem] font-extrabold text-brand-900 uppercase">
                  Best
                </span>
              )}
            </p>
            <p className="text-xs text-white/55">{r.who}</p>
          </div>
          <div className="flex h-3.5 overflow-hidden rounded-full bg-white/10">
            <span
              data-seg
              className="h-full bg-leaf"
              style={{ width: `${(r.gm / max) * 100}%` }}
            />
            <span
              data-seg
              className="h-full bg-gold"
              style={{ width: `${(r.cardio / max) * 100}%` }}
            />
          </div>
          <p className="text-sm font-extrabold text-white tabular-nums sm:text-right">
            {r.gm + r.cardio}{" "}
            <span className="text-xs font-semibold text-white/55">credits</span>
          </p>
        </div>
      ))}
    </div>
  );
}
