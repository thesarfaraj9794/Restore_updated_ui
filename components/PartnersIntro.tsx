"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";
import { partners } from "@/lib/content";
import Icon from "./ui/Icon";
import PartnersFlip from "./PartnersFlip";

const kinds = [...new Set(partners.map((p) => p.kind))];
const titleWords = ["Our", "partner"];

/**
 * Partner section: left-aligned heading whose words flip up in 3D, counting stats and
 * category chips (GSAP); on the right half the 3D partner card belt moving right → left.
 */
export default function PartnersIntro() {
  const root = useRef<HTMLDivElement>(null);
  const ready = useAppReady();
  const n = partners.length;

  useGSAP(
    () => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
        });
        tl.from("[data-pi-eyebrow]", { y: 20, autoAlpha: 0, duration: 0.8 })
          .from("[data-pi-word]", { rotateX: -95, y: 40, autoAlpha: 0, transformOrigin: "50% 100% -20px", duration: 1.1, stagger: 0.12 }, 0.1)
          .fromTo("[data-pi-swoosh]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0.6)
          .from("[data-pi-fade]", { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.5)
          .from("[data-pi-chip]", { scale: 0.6, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: "back.out(2.5)" }, 0.9)
          .from("[data-pi-belt]", { x: 120, autoAlpha: 0, duration: 1.4 }, 0.3);

        gsap.utils.toArray<HTMLElement>("[data-pi-count]").forEach((el) => {
          const end = Number(el.dataset.piCount);
          const c = { v: 0 };
          tl.to(c, { v: end, duration: 1.6, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(c.v).toLocaleString("en-IN")) }, 0.7);
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <div ref={root} className="mb-8 grid items-center gap-10 md:mb-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
      {/* text */}
      <div>
        <p
          data-pi-eyebrow
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold"
        >
          <Icon name="users" className="h-3.5 w-3.5" /> A connected care network
        </p>
        <h2 className="mt-4 text-4xl leading-[1.1] font-extrabold text-fg [perspective:600px] md:text-5xl">
          {titleWords.map((w) => (
            <span key={w} data-pi-word className="mr-[0.25em] inline-block">
              {w}
            </span>
          ))}
          <span data-pi-word className="relative inline-block text-brand dark:text-gold">
            companies
            <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3.5 w-full">
              <path
                data-pi-swoosh
                d="M3 10 C 50 2, 140 2, 197 8"
                fill="none"
                stroke="#d9a72e"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={0}
              />
            </svg>
          </span>
        </h2>
        <p data-pi-fade className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
          Bringing healthcare services together through a trusted network of partners — insurers, labs, doctors and pharmacies, all in
          one membership.
        </p>

        <div data-pi-fade className="mt-6 grid max-w-md grid-cols-2 gap-3">
          {[
            { value: n, suffix: "+", label: "Trusted partners", icon: "shield" as const },
            { value: 10000, suffix: "+", label: "Providers nationwide", icon: "pin" as const },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 shadow-[0_14px_30px_-24px_rgba(10,43,25,0.5)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-gold">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <p className="leading-tight">
                <span className="block text-xl font-extrabold text-fg">
                  <span data-pi-count={s.value}>{s.value.toLocaleString("en-IN")}</span>
                  {s.suffix}
                </span>
                <span className="text-xs font-semibold text-muted">{s.label}</span>
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {kinds.map((k) => (
            <li
              key={k}
              data-pi-chip
              className="rounded-full bg-brand/8 px-3 py-1.5 text-xs font-semibold text-brand ring-1 ring-brand/10 dark:bg-white/10 dark:text-gold"
            >
              {k}
            </li>
          ))}
        </ul>
      </div>

      {/* partner cards on a 3D belt moving right → left */}
      <div data-pi-belt className="relative min-w-0 lg:-mr-[calc(max(0px,(100vw-1320px)/2)+clamp(1rem,3.5vw,2rem))]">
        <PartnersFlip />
      </div>
    </div>
  );
}
