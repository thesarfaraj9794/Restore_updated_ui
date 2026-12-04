"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { PlanVisual } from "./planVisuals";

const PlanObjectsScene = dynamic(() => import("./PlanObjectsScene"), { ssr: false });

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

/** 3D benefit objects for the plan hero. Mounts only with WebGL and renders only while on screen. */
export function PlanObjects3D({ visual, className = "" }: { visual: PlanVisual; className?: string }) {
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

  return (
    <div ref={ref} aria-hidden className={`relative ${className}`}>
      {supported && <PlanObjectsScene visual={visual} reduced={reduced} active={active} />}
    </div>
  );
}
