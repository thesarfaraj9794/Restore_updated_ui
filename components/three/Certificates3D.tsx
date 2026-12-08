"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { certificates } from "@/lib/content";

const CertificateStackScene = dynamic(() => import("./CertificateStackScene"), { ssr: false });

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

/** Hero visual: the company's certificates fanned out in 3D, with a flat image fallback without WebGL. */
export default function Certificates3D({ className = "" }: { className?: string }) {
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
      {supported ? (
        <CertificateStackScene docs={certificates} active={active} reduced={reduced} />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          {certificates.map((c, i) => (
            <div
              key={c.src}
              className="absolute w-[42%] overflow-hidden rounded-md border-4 border-white shadow-[var(--shadow-lift)]"
              style={{ transform: `translateX(${(i - 1) * 45}%) rotate(${(i - 1) * 6}deg)`, zIndex: i === 1 ? 2 : 1 }}
            >
              <Image src={c.src} alt="" width={c.w} height={c.h} sizes="20vw" className="h-auto w-full" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
