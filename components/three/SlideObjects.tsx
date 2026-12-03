"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SlideObject } from "./SlideObjectsScene";

export type { SlideObject };

const SlideObjectsScene = dynamic(() => import("./SlideObjectsScene"), { ssr: false });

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

/**
 * Floating 3D objects for a carousel slide. Renders only while its slide is
 * the active one and on screen, and replays its entrance each time it becomes active.
 */
export default function SlideObjects({ items, className = "" }: { items: SlideObject[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [play, setPlay] = useState(0);
  const supported = useSyncExternalStore(noop, hasWebGL, () => false);
  const reduced = useSyncExternalStore(noop, reducedMotion, () => false);

  useEffect(() => {
    const slide = ref.current?.closest("[aria-roledescription='slide']");
    let visible = false;
    let wasCurrent = false;
    const update = () => {
      const current = slide?.getAttribute("aria-hidden") !== "true";
      if (current && !wasCurrent) setPlay((n) => n + 1);
      wasCurrent = current;
      setActive(visible && current);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }, { rootMargin: "100px" });
    if (ref.current) io.observe(ref.current);
    const mo = new MutationObserver(update);
    if (slide) mo.observe(slide, { attributes: true, attributeFilter: ["aria-hidden"] });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {supported && play > 0 && <SlideObjectsScene items={items} active={active} play={play} reduced={reduced} />}
    </div>
  );
}
