"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { partners } from "@/lib/content";
import { Partners } from "./sections";

const PartnerFlipScene = dynamic(() => import("./three/PartnerFlipScene"), { ssr: false });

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
 * Partner companies as square 3D cards on a belt that moves right → left. When the
 * section scrolls into view the cards flip over from the Restore side, one after
 * another; after that every card flips over again as it re-enters from the right.
 * Hovering a card stops the belt. Falls back to the scrolling strip without WebGL.
 */
export default function PartnersFlip() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const supported = useSyncExternalStore(noop, hasWebGL, () => true);
  const reduced = useSyncExternalStore(noop, reducedMotion, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // load the scene a little early; start the flip only once it's really on screen
    const pre = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px" });
    const on = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.45 });
    pre.observe(el);
    on.observe(el);
    return () => {
      pre.disconnect();
      on.disconnect();
    };
  }, []);

  if (!supported) return <Partners />;

  return (
    <div ref={ref} className="relative h-[11rem] w-full [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] sm:h-[13rem] lg:h-[15rem]">
      {near && <PartnerFlipScene partners={partners} visible={visible} reduced={reduced} />}
      {/* the cards are drawn in WebGL, so list the partners for screen readers */}
      <ul className="sr-only">
        {partners.map((p) => (
          <li key={p.name}>
            {p.name} — {p.kind}
          </li>
        ))}
      </ul>
    </div>
  );
}
