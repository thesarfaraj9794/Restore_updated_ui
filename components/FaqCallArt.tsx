"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const C = {
  green: "#17663d",
  leaf: "#5fa033",
  leafLight: "#a7cf7a",
  gold: "#d9a72e",
  goldLight: "#f1d48a",
  skin: "#c98d6a",
  hair: "#2b211c",
  ink: "#1d2b24",
  line: "#cfdcd3",
  screen: "#f3f8f4",
  white: "#ffffff",
};

/** Small handset glyph centred on (0, 0). */
const HANDSET = "M-4.2 -3.6 C-4.6 -1 -1.6 3.6 2.4 4.4 L3.8 3 L2 1.2 L0.8 2 C-0.8 1.4 -1.8 0.2 -2.2 -1.2 L-1.4 -2.2 L-3 -4.2 Z";

/**
 * Animated "help is one call away" scene (160×110): a cursor taps Call, the phone rings,
 * an agent picks up and the question gets answered — looping with GSAP while on screen.
 * Static (connected + answered) for reduced motion.
 */
export default function FaqCallArt({ className = "" }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true, defaults: { ease: "power2.out" } });

        tl.set("[data-call]", { autoAlpha: 0 })
          .set("[data-idle]", { autoAlpha: 1 })
          .set("[data-b1], [data-b2], [data-avatar]", { scale: 0, transformOrigin: "50% 50%" })
          .set("[data-tick]", { strokeDashoffset: 1 })
          .set("[data-cursor]", { x: 46, y: 26, autoAlpha: 0 })
          .set("[data-ripple]", { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" })
          .set("[data-wave]", { autoAlpha: 0 })
          // cursor glides in and taps "Call"
          .to("[data-cursor]", { autoAlpha: 1, duration: 0.3 })
          .to("[data-cursor]", { x: 0, y: 0, duration: 0.9, ease: "power3.inOut" }, "<")
          .to("[data-cursor]", { scale: 0.8, transformOrigin: "30% 10%", duration: 0.12, yoyo: true, repeat: 1 })
          .to("[data-callbtn]", { scale: 0.85, transformOrigin: "50% 50%", duration: 0.12, yoyo: true, repeat: 1 }, "<")
          .to("[data-ripple]", { scale: 2.6, autoAlpha: 1, duration: 0.1 }, "<")
          .to("[data-ripple]", { autoAlpha: 0, duration: 0.5 }, ">-0.02")
          .to("[data-cursor]", { x: 40, y: 22, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, "<0.1")
          // ringing
          .to("[data-wave]", { autoAlpha: 1, duration: 0.15, stagger: 0.12, yoyo: true, repeat: 5 }, "<")
          .to("[data-phone]", { rotation: 3, svgOrigin: "80 100", duration: 0.07, yoyo: true, repeat: 11, ease: "sine.inOut" }, "<")
          // connected
          .to("[data-idle]", { autoAlpha: 0, duration: 0.25 })
          .to("[data-call]", { autoAlpha: 1, duration: 0.3 }, "<")
          .to("[data-avatar]", { scale: 1, duration: 0.6, ease: "back.out(2.5)" }, "<0.1")
          // the question and the answer
          .to("[data-b1]", { scale: 1, duration: 0.5, ease: "back.out(2.5)" }, "+=0.2")
          .to("[data-b2]", { scale: 1, duration: 0.55, ease: "back.out(2.5)" }, "+=0.5")
          .to("[data-tick]", { strokeDashoffset: 0, duration: 0.4 }, ">-0.1")
          .to("[data-b2]", { y: -2, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" })
          .to({}, { duration: 1.4 })
          .to("[data-b1], [data-b2]", { scale: 0, duration: 0.35, ease: "back.in(2)" });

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

  return (
    <svg ref={root} viewBox="0 0 160 110" className={className} aria-hidden>
      {/* floor + plant */}
      <ellipse cx={80} cy={103} rx={70} ry={4.5} fill={C.green} opacity={0.08} />
      <g transform="translate(22 103) scale(0.75)">
        <path d="M0 -6 Q-8 -20 -3 -30 Q1 -20 0 -6" fill={C.leaf} />
        <path d="M0 -6 Q9 -16 7 -26 Q1 -18 0 -6" fill={C.leafLight} />
        <rect x={-6} y={-7} width={12} height={8} rx={2} fill={C.gold} />
      </g>

      {/* ring waves */}
      <g fill="none" stroke={C.gold} strokeWidth={2} strokeLinecap="round">
        <path data-wave d="M108 18 Q113 23 108 28" />
        <path data-wave d="M112 14 Q120 23 112 32" />
        <path data-wave d="M52 18 Q47 23 52 28" />
        <path data-wave d="M48 14 Q40 23 48 32" />
      </g>

      {/* phone */}
      <g data-phone>
        <rect x={58} y={8} width={44} height={92} rx={8} fill={C.ink} />
        <rect x={61.5} y={14} width={37} height={80} rx={4} fill={C.screen} />
        <rect x={74} y={10} width={12} height={2} rx={1} fill="#3a4a42" />

        {/* idle: "need help?" + call button */}
        <g data-idle opacity={0}>
          <rect x={67} y={26} width={26} height={3} rx={1.5} fill={C.green} />
          <rect x={70} y={33} width={20} height={2.4} rx={1.2} fill={C.line} />
          <rect x={72} y={38} width={16} height={2.4} rx={1.2} fill={C.line} />
          <circle cx={80} cy={56} r={9} fill={C.goldLight} opacity={0.6} />
          <path d="M80 52 C77 49 74 50.5 74.5 53 C75 55.5 80 59 80 59 C80 59 85 55.5 85.5 53 C86 50.5 83 49 80 52 Z" fill={C.green} />
        </g>

        {/* connected: agent with headset + timer */}
        <g data-call>
          <g data-avatar>
            <circle cx={80} cy={38} r={13} fill="#e3efe6" />
            <circle cx={80} cy={40} r={6.5} fill={C.skin} />
            <path d="M73.5 39 Q73.5 31.5 80 31.5 Q86.5 31.5 86.5 39 Q84 35 80 35 Q76 35 73.5 39 Z" fill={C.hair} />
            <path d="M72.5 41 Q72 31 80 30.5 Q88 31 87.5 41" fill="none" stroke={C.ink} strokeWidth={1.4} />
            <circle cx={73} cy={42} r={1.8} fill={C.gold} />
            <path d="M74 50 Q80 46.5 86 50 L86 51 L74 51 Z" fill={C.green} />
          </g>
          <rect x={69} y={56} width={22} height={3} rx={1.5} fill={C.green} />
          <rect x={73} y={62} width={14} height={2.4} rx={1.2} fill={C.leaf} opacity={0.7} />
        </g>

        {/* call button */}
        <g data-callbtn>
          <circle data-ripple cx={80} cy={82} r={6} fill={C.leaf} opacity={0} />
          <circle cx={80} cy={82} r={6.5} fill={C.leaf} />
          <path d={HANDSET} transform="translate(80 82)" fill={C.white} />
        </g>
      </g>

      {/* question bubble */}
      <g data-b1>
        <rect x={20} y={30} width={28} height={17} rx={8.5} fill={C.gold} />
        <path d="M44 44 L50 50 L40 46 Z" fill={C.gold} />
        <text x={34} y={43} textAnchor="middle" fontSize={13} fontWeight={900} fill={C.white}>
          ?
        </text>
      </g>

      {/* answer bubble */}
      <g data-b2>
        <rect x={110} y={44} width={36} height={20} rx={8} fill={C.green} />
        <path d="M114 61 L108 68 L120 63 Z" fill={C.green} />
        <rect x={115} y={49} width={14} height={2.2} rx={1.1} fill={C.leafLight} />
        <rect x={115} y={53.5} width={10} height={2.2} rx={1.1} fill={C.leafLight} />
        <circle cx={138} cy={54} r={5} fill={C.gold} />
        <path data-tick d="M135.5 54 L137.4 56 L140.8 52.2" fill="none" stroke={C.white} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={0} />
      </g>

      {/* tapping cursor (tip sits on the call button) */}
      <g data-cursor opacity={0}>
        <g transform="translate(80 83)">
          <path
            d="M0 0 L0 13 L3.2 10 L5.6 15.5 L8 14.4 L5.6 9 L10 9 Z"
            fill={C.white}
            stroke={C.ink}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}
