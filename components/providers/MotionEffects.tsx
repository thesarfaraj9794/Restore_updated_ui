"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppReady } from "@/lib/loader";

export default function MotionEffects() {
  const pathname = usePathname();
  const ready = useAppReady();

  useGSAP(() => {
    if (!ready) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = () => {
        gsap.fromTo("[data-hero-enter]",
          { y: 38, rotationX: 8, transformPerspective: 1000 },
          { y: 0, rotationX: 0, duration: 1.25, stagger: 0.12, ease: "power3.out", clearProps: "transform" },
        );
      };
      intro();

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((image) => {
        gsap.fromTo(image, { yPercent: -5, scale: 1.12 }, {
          yPercent: 5, scale: 1.12, ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
      });

    });

    media.add("(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = gsap.utils.toArray<HTMLElement>("main .depth-card").map((card) => {
        gsap.set(card, { "--tilt-x": 0, "--tilt-y": 0 });
        const tiltX = gsap.quickTo(card, "--tilt-x", { duration: 0.55, ease: "power3.out" });
        const tiltY = gsap.quickTo(card, "--tilt-y", { duration: 0.55, ease: "power3.out" });
        const move = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          tiltX((0.5 - y) * 8);
          tiltY((x - 0.5) * 8);
          card.style.setProperty("--spot-x", `${x * 100}%`);
          card.style.setProperty("--spot-y", `${y * 100}%`);
        };
        const reset = () => { tiltX(0); tiltY(0); };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", reset);
        return () => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", reset);
          ["--tilt-x", "--tilt-y", "--spot-x", "--spot-y"].forEach((property) => card.style.removeProperty(property));
        };
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    });
    return () => media.revert();
  }, { dependencies: [pathname, ready], revertOnUpdate: true });

  return null;
}
