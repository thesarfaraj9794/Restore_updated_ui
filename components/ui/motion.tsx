"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { loader } from "@/lib/loader";

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `fn` once the preloader has finished (or immediately if it already has). */
function whenReady(fn: () => void) {
  if (loader.isReady()) {
    fn();
    return () => {};
  }
  window.addEventListener("app:ready", fn, { once: true });
  return () => window.removeEventListener("app:ready", fn);
}

/** Adds depth on entry while keeping content visible before JS is ready. */
export function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  children,
  style,
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  children?: ReactNode;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const off = whenReady(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const desktop = window.matchMedia("(min-width: 768px)").matches;
        gsap.fromTo(el,
          { y: desktop ? 60 : 24, z: desktop ? -90 : 0, rotationX: desktop ? 9 : 0, transformPerspective: 1200 },
          {
            y: 0, z: 0, rotationX: 0,
            duration: 1.05,
            delay: delay / 1000,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          },
        );
      });
    });
    return () => {
      off();
      media.revert();
    };
  }, [delay]);

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ...style, ["--d" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Counts up to `value` once visible. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      el.textContent = value + suffix;
      return;
    }
    const obj = { v: 0 };
    let io: IntersectionObserver | undefined;
    let tween: gsap.core.Tween | undefined;
    const off = whenReady(() => {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io?.disconnect();
        tween = gsap.to(obj, {
          v: value,
          duration: 2,
          ease: "expo.out",
          onUpdate: () => (el.textContent = Math.round(obj.v) + suffix),
        });
      });
      io.observe(el);
    });
    return () => {
      off();
      io?.disconnect();
      tween?.kill();
    };
  }, [value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
