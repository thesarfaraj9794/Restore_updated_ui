"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";
import type { IconName } from "@/lib/content";
import Icon from "./ui/Icon";

/** Vertical steps whose line fills as you scroll; each step lights up when the line reaches it. */
export default function ScrollTimeline({ items }: { items: { icon: IconName; title: string; body: string }[] }) {
  const root = useRef<HTMLOListElement>(null);
  const ready = useAppReady();

  useGSAP(
    () => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-fill]", { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        });
        // steps start dimmed (data-off) and light up as the line reaches them
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
        steps.forEach((step) => {
          step.setAttribute("data-off", "");
          ScrollTrigger.create({
            trigger: step,
            start: "top 65%",
            onEnter: () => step.removeAttribute("data-off"),
            onLeaveBack: () => step.setAttribute("data-off", ""),
          });
        });
        return () => steps.forEach((step) => step.removeAttribute("data-off"));
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <ol ref={root} className="relative space-y-6 md:space-y-8">
      {/* track + animated fill */}
      <span aria-hidden className="absolute top-6 bottom-6 left-6 w-0.5 -translate-x-1/2 bg-line" />
      <span aria-hidden data-fill className="absolute top-6 bottom-6 left-6 w-0.5 origin-top -translate-x-1/2 bg-[linear-gradient(#17663d,#d4a537)]" />
      {items.map((it, i) => (
        <li key={it.title} data-step className="group relative flex gap-5">
          <span
            className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand bg-brand text-white shadow-[0_0_0_6px_var(--surface)] transition-all duration-500 ease-out group-data-[off]:scale-75 group-data-[off]:border-line group-data-[off]:bg-surface group-data-[off]:text-muted"
          >
            <Icon name={it.icon} className="h-5 w-5" />
          </span>
          <div className="card flex-1 p-5 transition-all duration-700 ease-out group-data-[off]:translate-x-6 group-data-[off]:opacity-40 md:p-6">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold">Step {String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-1 text-lg font-extrabold text-fg">{it.title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted">{it.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
