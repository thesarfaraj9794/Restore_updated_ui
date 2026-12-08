"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useAppReady } from "@/lib/loader";
import Icon from "./ui/Icon";

const ECG =
  "M0 60 H120 L135 60 L145 30 L155 92 L168 12 L180 75 L190 60 H330 L345 60 L355 38 L365 84 L378 20 L390 70 L400 60 H560";

/**
 * Hero visual for the accident cover page: a photo, a policy card whose sum counts up,
 * coverage rows that tick in, a helpline chip and a heartbeat line that draws itself (GSAP).
 */
export default function AccidentHeroVisual({
  photo,
  sum,
  rows,
  phone,
  phoneHref,
}: {
  photo: string;
  sum: number;
  rows: string[];
  phone: string;
  phoneHref: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const amount = useRef<HTMLSpanElement>(null);
  const ready = useAppReady();
  const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-photo]", {
          clipPath: "inset(18% 18% 18% 18% round 64px)",
          scale: 1.08,
          duration: 1.6,
        })
          .from("[data-photo] img", { scale: 1.35, duration: 2 }, 0)
          .from("[data-policy]", { y: 40, autoAlpha: 0, duration: 1.1 }, 0.5)
          .from(
            "[data-row]",
            { x: -16, autoAlpha: 0, duration: 0.6, stagger: 0.12 },
            1,
          )
          .from(
            "[data-tick]",
            { scale: 0, duration: 0.5, stagger: 0.12, ease: "back.out(3)" },
            1.1,
          )
          .from("[data-chip]", { y: -16, autoAlpha: 0, duration: 0.9 }, 0.8);

        const counter = { v: 0 };
        tl.to(
          counter,
          {
            v: sum,
            duration: 2,
            ease: "power3.out",
            onUpdate: () => {
              if (amount.current) amount.current.textContent = fmt(counter.v);
            },
          },
          0.8,
        );

        // heartbeat line draws, then a pulse keeps running along it
        const line = root.current?.querySelector<SVGPathElement>("[data-ecg]");
        const pulse =
          root.current?.querySelector<SVGPathElement>("[data-pulse]");
        if (line && pulse) {
          const len = line.getTotalLength();
          gsap.fromTo(
            line,
            { strokeDasharray: len, strokeDashoffset: len },
            {
              strokeDashoffset: 0,
              duration: 2.4,
              ease: "power2.inOut",
              delay: 0.3,
            },
          );
          gsap.set(pulse, { strokeDasharray: `60 ${len}` });
          gsap.fromTo(
            pulse,
            { strokeDashoffset: 60 },
            {
              strokeDashoffset: -len,
              duration: 2.6,
              ease: "none",
              repeat: -1,
              delay: 2.6,
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[36rem]">
      {/* one frame: white border, everything else lives inside it */}
      <div className="rounded-[2.4rem] border border-line bg-surface p-2.5 shadow-[var(--shadow-lift)]">
        <div
          data-photo
          className="relative isolate h-[30rem] overflow-hidden rounded-[1.9rem] [clip-path:inset(0%_0%_0%_0%_round_30px)] sm:h-[34rem]"
        >
          <Image
            src={photo}
            alt="Doctors treating an accident patient"
            fill
            priority
            sizes="(min-width:1024px) 36rem, 95vw"
            className="-z-20 object-cover"
          />
          {/* tint so the card, chip and line read on top of the photo */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,43,25,0.35)_0%,rgba(10,43,25,0.05)_30%,rgba(10,43,25,0.25)_55%,rgba(10,43,25,0.9)_100%)]" />

          {/* heartbeat line across the frame */}
          <svg
            aria-hidden
            viewBox="0 0 560 110"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-[34%] h-24 w-full"
            fill="none"
          >
            <path
              d={ECG}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              data-ecg
              d={ECG}
              stroke="url(#ecg)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className="drop-shadow-[0_0_6px_rgba(255,255,255,0.6)]"
            />
            <path
              data-pulse
              d={ECG}
              stroke="#f3c95a"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="0 9999"
              vectorEffect="non-scaling-stroke"
              className="drop-shadow-[0_0_8px_rgba(243,201,90,0.9)]"
            />
            <defs>
              <linearGradient id="ecg" x1="0" x2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="0.25" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="1" stopColor="#bfe3a8" />
              </linearGradient>
            </defs>
          </svg>

          {/* top row: cover tag + helpline */}
          <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.14em] text-white uppercase backdrop-blur-md">
              <Icon name="shield" className="h-3.5 w-3.5 text-gold" /> Personal
              accident
            </span>
            <a
              data-chip
              href={phoneHref}
              className="flex items-center gap-2.5 rounded-2xl bg-surface/95 p-2 pr-3.5 shadow-lg backdrop-blur"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
                <span className="absolute inset-0 animate-ping rounded-xl bg-brand/40" />
                <Icon name="phone" className="relative h-4 w-4" />
              </span>
              <span>
                <span className="block text-[0.58rem] font-bold tracking-[0.12em] text-muted uppercase">
                  Helpline
                </span>
                <span className="block text-sm font-extrabold text-fg">
                  {phone}
                </span>
              </span>
            </a>
          </div>

          {/* policy card, docked inside the bottom of the frame */}
          <div
            data-policy
            className="absolute inset-x-4 bottom-4 overflow-hidden rounded-[1.4rem] border border-white/15 bg-brand-900/70 p-5 text-white shadow-2xl backdrop-blur-md sm:p-6"
          >
            <span
              aria-hidden
              className="absolute -top-16 -right-16 h-44 w-44 rounded-full border border-gold/25"
            />
            <div className="relative flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.62rem] font-bold tracking-[0.14em] text-white/60 uppercase">
                    Sum covered
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf/25 px-2 py-0.5 text-[0.6rem] font-bold">
                    <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> Active
                  </span>
                </div>
                <p className="mt-1 text-4xl font-extrabold text-gold tabular-nums">
                  <span ref={amount}>{fmt(sum)}</span>
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {rows.map((r) => (
                  <li
                    key={r}
                    data-row
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <span
                      data-tick
                      className="flex h-4 w-4 items-center justify-center rounded-full bg-gold text-brand-900"
                    >
                      <Icon
                        name="check"
                        className="h-2.5 w-2.5"
                        strokeWidth={3.4}
                      />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
