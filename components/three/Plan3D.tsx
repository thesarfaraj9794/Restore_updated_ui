"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CardInfo } from "./PlanCardScene";

const PlanCardScene = dynamic(() => import("./PlanCardScene"), { ssr: false });

const noop = () => () => {};
let webgl: boolean | undefined;
function hasWebGL() {
  if (webgl !== undefined) return webgl;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  return webgl;
}
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Mounts a WebGL scene only on capable devices and only renders frames while on screen. */
function useStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const supported = useSyncExternalStore(noop, hasWebGL, () => false);
  const reduced = useSyncExternalStore(noop, reducedMotion, () => false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, active, supported, reduced };
}

export function PlanCard3D({ info, fallback, className = "" }: { info: CardInfo; fallback: React.ReactNode; className?: string }) {
  const { ref, active, supported, reduced } = useStage();
  return (
    <div ref={ref} aria-hidden className={`relative ${className}`}>
      {supported ? <PlanCardScene info={info} reduced={reduced} active={active} /> : fallback}
    </div>
  );
}
