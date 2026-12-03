"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through `words`, sliding each one up into place. All words share one
 * grid cell so the line keeps the width of the longest word and never jumps.
 */
export default function RotatingWords({ words, interval = 2600, className = "" }: { words: string[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className={`relative inline-grid overflow-hidden align-bottom ${className}`}>
      {/* screen readers get the full list once instead of a changing word */}
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w, k) => (
        <span
          key={w}
          aria-hidden
          className={`col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            k === i ? "translate-y-0 opacity-100 blur-0" : k === (i - 1 + words.length) % words.length ? "-translate-y-full opacity-0 blur-sm" : "translate-y-full opacity-0 blur-sm"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
