"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { createRef, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { IconName } from "@/lib/content";
import Icon from "./ui/Icon";
import type { ServiceModel } from "./three/ServiceIcons3D";

const ServiceIcons3D = dynamic(() => import("./three/ServiceIcons3D"), { ssr: false });

const tiles: { label: string; sub: string; href: string; icon: IconName; model: ServiceModel }[] = [
  { label: "Blood Test", sub: "Home collection", href: "/services/blood-test", icon: "flask", model: "tube" },
  { label: "Doctors", sub: "Consult 24/7", href: "/services/online-doctor-consultation", icon: "video", model: "stethoscope" },
  { label: "Medicines", sub: "Doorstep delivery", href: "/services/online-medicine", icon: "pill", model: "capsule" },
  { label: "Hospicash", sub: "Daily cash", href: "/services/hospicase", icon: "wallet", model: "coins" },
  { label: "Accident Cover", sub: "Cashless care", href: "/services/personal-accident-covered", icon: "shield", model: "shield" },
  { label: "Health Plans", sub: "From ₹10,000/yr", href: "/plans", icon: "heart", model: "heart" },
  { label: "Certificates", sub: "Verified", href: "/services/certificate", icon: "award", model: "medal" },
  { label: "Talk to Us", sub: "Get help", href: "/services/contact-us", icon: "headset", model: "headset" },
];
const models = tiles.map((tile) => tile.model);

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

export default function ServiceTiles() {
  const wrap = useRef<HTMLDivElement>(null);
  const slots = useMemo(() => tiles.map(() => createRef<HTMLSpanElement>()), []);
  const hovered = useRef(-1);
  const [active, setActive] = useState(false);
  const supported = useSyncExternalStore(noop, hasWebGL, () => false);
  const reduced = useSyncExternalStore(noop, reducedMotion, () => false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "120px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="relative">
      <div className="grid grid-cols-2 gap-3 min-[480px]:grid-cols-4 sm:gap-4 xl:grid-cols-8">
        {tiles.map((t, i) => (
          <Link
            key={t.href}
            href={t.href}
            onPointerEnter={() => (hovered.current = i)}
            onPointerLeave={() => hovered.current === i && (hovered.current = -1)}
            onFocus={() => (hovered.current = i)}
            onBlur={() => hovered.current === i && (hovered.current = -1)}
            className="group card relative flex h-full min-w-0 flex-col items-center overflow-hidden px-2 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[var(--shadow-lift)] sm:px-3 sm:py-5 lg:py-4"
          >
            {/* soft glow that warms up on hover */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-10 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-brand/10 blur-2xl transition-all duration-500 group-hover:bg-gold/25"
            />
            <span ref={slots[i]} aria-hidden className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20 lg:h-16 lg:w-16">
              {/* simple line icon at rest; on hover it gives way to the animated colour 3D model */}
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand transition-all duration-300 dark:text-gold ${
                  supported ? "group-hover:scale-50 group-hover:opacity-0 group-focus-visible:scale-50 group-focus-visible:opacity-0" : ""
                }`}
              >
                <Icon name={t.icon} className="h-5.5 w-5.5" />
              </span>
            </span>
            <span className="relative mt-3 flex min-h-10 lg:mt-2 items-center justify-center text-[0.8125rem] leading-5 font-bold text-fg sm:min-h-5 sm:text-sm">{t.label}</span>
            <span className="relative mt-1 min-h-8 text-xs leading-4 text-muted sm:min-h-4">{t.sub}</span>
          </Link>
        ))}
      </div>
      {supported && (
        <ServiceIcons3D
          slots={slots}
          models={models}
          hovered={hovered}
          active={active}
          reduced={reduced}
          eventSource={wrap}
        />
      )}
    </div>
  );
}
