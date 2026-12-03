"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { inr, plans, planLabel, type Plan } from "@/lib/content";
import Icon from "./ui/Icon";

const FLIP_EVERY = 5000;
const FLIP_MS = 900;

function Face({ plan, back = false }: { plan: Plan; back?: boolean }) {
  const dark = !!plan.featured;
  return (
    <div
      className={`absolute inset-0 overflow-hidden rounded-[1.4rem] p-6 [backface-visibility:hidden] ${back ? "[transform:rotateY(180deg)]" : ""} ${
        dark
          ? "bg-[linear-gradient(135deg,#1f7a4a_0%,#12552f_45%,#0a2b19_100%)] text-white ring-1 ring-gold/60"
          : "bg-[linear-gradient(135deg,#f3d27a_0%,#d9a72e_38%,#b98a17_70%,#e7c35e_100%)] text-brand-900"
      }`}
    >
      {/* guilloche-style rings, like a printed card */}
      <span aria-hidden className={`absolute -right-16 -bottom-20 h-56 w-56 rounded-full border ${dark ? "border-gold/25" : "border-brand-900/15"}`} />
      <span aria-hidden className={`absolute -right-6 -bottom-10 h-36 w-36 rounded-full border ${dark ? "border-gold/25" : "border-brand-900/15"}`} />

      <span className="relative flex items-start justify-between">
        <span className="flex items-center gap-2">
          <Image src="/media/logo-mark.png" alt="" width={22} height={27} />
          <span className="leading-none">
            <span className={`block text-sm font-extrabold tracking-[0.18em] ${dark ? "text-gold" : ""}`}>RESTORE</span>
            <span className="mt-0.5 block text-[0.6rem] font-semibold opacity-75">Health Services</span>
          </span>
        </span>
        <span className={`rounded-md border px-2 py-0.5 text-[0.6rem] font-bold tracking-wider uppercase ${dark ? "border-gold/50 text-gold" : "border-brand-900/25"}`}>
          {plan.featured ? "Most complete" : plan.type}
        </span>
      </span>

      <span className="relative mt-5 flex items-center justify-between">
        <span aria-hidden className="block h-8 w-11 rounded-md bg-[linear-gradient(135deg,#fff4cc,#c99520)] ring-1 ring-brand-900/20" />
        <span className={`text-xs font-bold tracking-wider ${dark ? "text-gold" : "opacity-70"}`}>{plan.cover}</span>
      </span>

      <span className="relative mt-4 block text-2xl font-extrabold">{planLabel(plan)}</span>
      <span className="relative block text-sm font-semibold opacity-80">{plan.who}</span>

      <span className={`relative mt-4 flex items-end justify-between border-t pt-3 ${dark ? "border-white/20" : "border-brand-900/20"}`}>
        <span>
          <span className="block text-[0.6rem] font-bold tracking-wider uppercase opacity-70">Per year</span>
          <span className={`block text-lg font-extrabold ${dark ? "text-gold" : ""}`}>
            {plan.price === null ? (
              "Tailored pricing"
            ) : (
              <>
                {inr(plan.price)} <span className="text-xs font-semibold opacity-70">+ GST</span>
              </>
            )}
          </span>
        </span>
        <span className="flex items-center gap-1 text-xs font-bold">
          View plan <Icon name="arrow" className="h-3.5 w-3.5" />
        </span>
      </span>
    </div>
  );
}

/**
 * The hero's membership card. Every 5 s it flips over and the other side shows the
 * next plan, cycling through every membership. Pauses while hovered or focused.
 * Two faces are used: whichever is hidden is loaded with the upcoming plan before the turn.
 */
export default function MembershipCard() {
  const L = plans.length;
  const [n, setN] = useState(0); // number of flips so far; the visible face is front when n is even
  const [faces, setFaces] = useState<[number, number]>([0, 1 % L]); // plan index on [front, back]
  const [paused, setPaused] = useState(false);

  // flip every few seconds — the face turning towards the viewer already holds the next plan
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setN((x) => x + 1), FLIP_EVERY);
    return () => window.clearTimeout(t);
  }, [n, paused]);

  // only once the turn has finished, load the now-hidden face with the plan after this one,
  // so nothing ever changes on the side the viewer can see
  useEffect(() => {
    if (n === 0) return;
    const t = window.setTimeout(() => {
      const next = (n + 1) % L;
      setFaces(([f, b]) => (n % 2 === 0 ? [f, next] : [next, b]));
    }, FLIP_MS + 50);
    return () => window.clearTimeout(t);
  }, [n, L]);

  const front = plans[faces[0]];
  const back = plans[faces[1]];
  const current = plans[n % L];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <Link href="/plans" aria-label={`${planLabel(current)} plan — view all plans`} className="block [perspective:1200px]">
        {/* static tilt on the outside, the flip on the inside, so the two transforms don't fight */}
        <div className="[transform:rotateY(-14deg)_rotateX(6deg)] transition-transform duration-500 hover:[transform:rotateY(0)_rotateX(0)]">
          <div
            className="relative h-[15.5rem] w-[22rem] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] [transform-style:preserve-3d] rounded-[1.4rem] transition-transform ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{ transform: `rotateY(${n * 180}deg)`, transitionDuration: `${FLIP_MS}ms` }}
          >
            <Face plan={front} />
            <Face plan={back} back />
          </div>
        </div>
      </Link>

      {/* which plan is showing */}
      <div className="mt-5 flex justify-center gap-1.5" aria-hidden>
        {plans.map((p, k) => (
          <span key={k} className={`h-1.5 rounded-full transition-all duration-500 ${k === n % L ? "w-6 bg-gold" : "w-1.5 bg-white/30"}`} />
        ))}
      </div>
    </div>
  );
}
