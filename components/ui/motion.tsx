"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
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

/** Fades/slides content in when it enters the viewport. */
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
    let io: IntersectionObserver | undefined;
    const off = whenReady(() => {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            io?.disconnect();
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
      );
      io.observe(el);
    });
    return () => {
      off();
      io?.disconnect();
    };
  }, []);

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
