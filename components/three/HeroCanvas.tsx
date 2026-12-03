"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { loader } from "@/lib/loader";

const noop = () => () => {};

const HelixScene = dynamic(() => import("./HelixScene"), { ssr: false });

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

export default function HeroCanvas({ layout = "side" }: { layout?: "side" | "center" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const supported = useSyncExternalStore(
    noop,
    hasWebGL,
    () => false,
  );

  useEffect(() => {
    loader.register("scene");
    if (!hasWebGL()) loader.done("scene");
    // never let a slow GPU hold the whole site hostage
    const safety = window.setTimeout(() => loader.done("scene"), 7000);

    const slide = ref.current?.closest("[aria-roledescription='slide']");
    let visible = true;
    const update = () => setActive(visible && slide?.getAttribute("aria-hidden") !== "true");
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }, { rootMargin: "100px" });
    if (ref.current) io.observe(ref.current);
    const observer = new MutationObserver(update);
    if (slide) observer.observe(slide, { attributes: true, attributeFilter: ["aria-hidden"] });
    return () => {
      window.clearTimeout(safety);
      io.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`absolute inset-0 ${layout === "side" ? "opacity-40 lg:opacity-60 xl:opacity-100" : ""}`} aria-hidden>
      {supported && <HelixScene active={active} layout={layout} />}
    </div>
  );
}
