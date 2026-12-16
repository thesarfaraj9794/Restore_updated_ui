"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";
import { comparison, type Avail, type IconName } from "@/lib/content";
import Icon from "./ui/Icon";

const compareIcons: IconName[] = [
  "pin",
  "clock",
  "phone",
  "activity",
  "heart",
  "headset",
  "wallet",
  "users",
];
const availScore = (v: Avail) => (v === "yes" ? 1 : v === "partial" ? 0.5 : 0);
const availLabel = (v: Avail) =>
  v === "yes" ? "Included" : v === "partial" ? "Partly" : "Not included";

/* Column widths are shared by the header, rows, footer and the green highlight strip. */
const COL = "w-[4.5rem] sm:w-28";
const GRID =
  "relative grid grid-cols-[minmax(0,1fr)_4.5rem_4.5rem] sm:grid-cols-[minmax(0,1fr)_7rem_7rem]";

function Mark({ v, tone }: { v: Avail; tone: "restore" | "trad" }) {
  const icon = v === "yes" ? "check" : v === "partial" ? "minus" : "x";
  const cls =
    tone === "restore"
      ? "bg-gold text-brand-900 shadow-[0_6px_14px_-6px_rgba(217,167,46,0.9)]"
      : v === "partial"
        ? "bg-gold/15 text-gold-600 ring-1 ring-gold/30 dark:text-gold"
        : v === "yes"
          ? "bg-brand/10 text-brand"
          : "bg-fg/[0.05] text-muted/80 ring-1 ring-line";
  return (
    <span
      data-cmp-mark={tone}
      role="img"
      aria-label={availLabel(v)}
      className={`flex h-7 w-7 items-center justify-center rounded-full ${cls}`}
    >
      <Icon name={icon} className="h-3.5 w-3.5" strokeWidth={3} />
    </span>
  );
}

/**
 * RESTORE vs traditional as one clean comparison table. The RESTORE column is a continuous
 * green strip; on scroll the strip grows in, rows slide up, ticks pop and the score bars fill.
 */
export default function CompareTable() {
  const root = useRef<HTMLDivElement>(null);
  const ready = useAppReady();
  const total = comparison.length;
  const restoreScore = comparison.reduce(
    (n, r) => n + availScore(r.restore),
    0,
  );
  const tradScore = comparison.reduce(
    (n, r) => n + availScore(r.traditional),
    0,
  );

  useGSAP(
    () => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: {
              trigger: root.current,
              start: "top 80%",
              once: true,
            },
          })
          .from("[data-cmp-strip]", {
            scaleY: 0,
            transformOrigin: "50% 0%",
            duration: 1.2,
          })
          .from(
            "[data-cmp-head]",
            { y: 14, autoAlpha: 0, duration: 0.8, stagger: 0.08 },
            0.15,
          )
          .from(
            "[data-cmp-row]",
            { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.06 },
            0.3,
          )
          .from(
            "[data-cmp-mark='restore']",
            {
              scale: 0,
              rotate: -90,
              duration: 0.6,
              stagger: 0.06,
              ease: "back.out(3)",
            },
            0.5,
          )
          .from(
            "[data-cmp-mark='trad']",
            { scale: 0.4, autoAlpha: 0, duration: 0.5, stagger: 0.06 },
            0.55,
          )
          .from(
            "[data-cmp-bar]",
            {
              scaleX: 0,
              transformOrigin: "0% 50%",
              duration: 1.4,
              ease: "power3.out",
              stagger: 0.15,
            },
            0.9,
          );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <div ref={root} className="relative">
      <div
        aria-hidden
        className="absolute -top-6 -right-6 h-48 w-48 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-8 -left-6 h-56 w-56 rounded-full bg-leaf/15 blur-3xl"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_30px_70px_-40px_rgba(10,43,25,0.45)]">
        <div className="relative px-3 pt-3 pb-3 sm:px-5">
          {/* green RESTORE column, running the full height of the table */}
          <div
            data-cmp-strip
            aria-hidden
            className={`absolute top-3 bottom-3 right-[calc(0.75rem+4.5rem)] rounded-2xl bg-brand-900 sm:right-[calc(1.25rem+7rem)] ${COL}`}
            style={{
              backgroundImage:
                "linear-gradient(180deg,#17663d 0%,#0d4426 60%,#0a2b19 100%)",
            }}
          >
            <div className="absolute inset-0 rounded-2xl opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
          </div>

          {/* header */}
          <div className={`${GRID} items-end`}>
            <div data-cmp-head className="pt-3 pb-4 pl-2 sm:pl-1">
              <p className="text-[0.65rem] font-bold tracking-[0.18em] text-gold-600 uppercase dark:text-gold">
                Side by side
              </p>
              <p className="mt-1 text-lg leading-tight font-extrabold text-fg sm:text-xl">
                What you actually get
              </p>
            </div>
            <div
              data-cmp-head
              className="flex flex-col items-center gap-1.5 pt-4 pb-4 text-center text-white"
            >
              <span className="rounded-full bg-gold px-2 py-0.5 text-[0.55rem] font-extrabold tracking-wider text-brand-900 uppercase">
                Best
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                <Image
                  src="/media/logo-mark.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="text-[0.7rem] font-extrabold tracking-wide sm:text-xs">
                RESTORE
              </span>
            </div>
            <div
              data-cmp-head
              className="flex flex-col items-center gap-1.5 pt-4 pb-4 text-center"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-fg/[0.05] text-muted ring-1 ring-line">
                <Icon name="file" className="h-4.5 w-4.5" />
              </span>
              <span className="text-[0.7rem] font-bold text-muted sm:text-xs">
                Traditional
              </span>
            </div>
          </div>

          {/* rows */}
          <ul className="border-t border-line">
            {comparison.map((r, i) => (
              <li
                key={r.label}
                data-cmp-row
                className={`group ${GRID} items-center border-b border-line/70 last:border-b-0`}
              >
                <div className="flex items-center gap-3 py-3 pr-2 pl-2 transition-transform duration-300 group-hover:translate-x-1 sm:pl-1">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/[0.07] text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon
                      name={compareIcons[i % compareIcons.length]}
                      className="h-4 w-4"
                    />
                  </span>
                  <span className="text-[0.8rem] leading-snug font-medium text-fg sm:text-sm">
                    {r.label}
                  </span>
                </div>
                <div className="flex justify-center">
                  <Mark v={r.restore} tone="restore" />
                </div>
                <div className="flex justify-center">
                  <Mark v={r.traditional} tone="trad" />
                </div>
              </li>
            ))}
          </ul>

          {/* score footer */}
          <div
            className={`${GRID} items-center border-t border-line pt-4 pb-3`}
          >
            <div className="space-y-2.5 pr-3 pl-2 sm:pl-1">
              <div>
                <div className="flex justify-between text-[0.7rem] font-semibold">
                  <span className="text-fg">RESTORE</span>
                  <span className="text-brand">
                    {restoreScore}/{total}
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-fg/[0.06]">
                  <div
                    data-cmp-bar
                    className="h-full rounded-full bg-gradient-to-r from-brand to-leaf"
                    style={{ width: `${(restoreScore / total) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[0.7rem] font-semibold">
                  <span className="text-muted">Traditional</span>
                  <span className="text-muted">
                    {tradScore}/{total}
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-fg/[0.06]">
                  <div
                    data-cmp-bar
                    className="h-full rounded-full bg-muted/50"
                    style={{ width: `${(tradScore / total) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center text-white">
              <span className="text-2xl leading-none font-extrabold text-gold">
                {restoreScore}
              </span>
              <span className="mt-1 text-[0.6rem] text-white/70">
                of {total}
              </span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl leading-none font-extrabold text-muted">
                {tradScore}
              </span>
              <span className="mt-1 text-[0.6rem] text-muted">of {total}</span>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-line bg-subtle/60 px-5 py-3.5">
          <p className="flex items-center gap-2 text-xs text-muted">
            <Icon name="shield" className="h-4 w-4 text-brand" />
            One plan, every benefit included. No hidden extras.
          </p>
          <Link
            href="/plans"
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-700"
          >
            Compare plans
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
