"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Builds a looping GSAP timeline scoped to the returned ref and plays it only while the element
 * is on screen. Skipped entirely for reduced motion, so the markup's static state shows instead.
 */
export function useLoop<T extends Element>(
  build: (tl: gsap.core.Timeline, q: (selector: string) => Element[]) => void,
  repeatDelay = 1,
) {
  const root = useRef<T>(null);
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay, paused: true, defaults: { ease: "power2.out" } });
        build(tl, gsap.utils.selector(root));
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
  return root;
}
