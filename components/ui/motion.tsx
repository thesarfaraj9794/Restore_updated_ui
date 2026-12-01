"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { loader, useAppReady } from "@/lib/loader";

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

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

/* ------------------------------------------------------------------ */

type RevealProps = {
  as?: ElementType;
  className?: string;
  delay?: number;
  image?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
};

/** Fades/slides content in when it enters the viewport. */
export function Reveal({ as: Tag = "div", className = "", delay = 0, image = false, children, style }: RevealProps) {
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
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      io.observe(el);
    });
    return () => {
      off();
      io?.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${image ? "reveal-img" : "reveal"} ${className}`}
      style={{ ...style, ["--d" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */

type LinesProps = {
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
};

/** Headline whose lines rise out of a mask. */
export function Lines({ as: Tag = "h2", className = "", delay = 0, children }: LinesProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReduced()) return;
      let tween: gsap.core.Tween | undefined;
      let played = false;
      let st: ScrollTrigger | undefined;

      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit(self) {
          tween = gsap.from(self.lines, {
            yPercent: 115,
            rotate: 2,
            duration: 1.35,
            ease: "expo.out",
            stagger: 0.085,
            delay: delay / 1000,
            paused: true,
          });
          if (played) tween.progress(1);
          return tween;
        },
      });

      const off = whenReady(() => {
        st = ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            played = true;
            tween?.play();
          },
        });
      });

      return () => {
        off();
        st?.kill();
        split.revert();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */

/** Paragraph whose words brighten as you scroll through it. */
export function ScrubText({ className = "", children }: { className?: string; children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReduced()) return;
      const split = SplitText.create(el, { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */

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
          duration: 2.2,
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
      0{suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */

/** Wrapper that fades its children in after the intro (hero furniture). */
export function AfterIntro({ className = "", delay = 0, children }: { className?: string; delay?: number; children: ReactNode }) {
  const ready = useAppReady();
  return (
    <div
      className={`transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-out-expo)] ${
        ready ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
