"use client";

import { useSyncExternalStore } from "react";
import Icon from "./ui/Icon";

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

/** Light / dark switch. The initial class is set by an inline script in the layout (no flash). */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      className={`relative flex h-9 w-16 shrink-0 items-center rounded-full border border-line bg-subtle p-1 transition-colors ${className}`}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full bg-surface text-gold shadow-sm transition-transform duration-300 ease-[var(--ease-out-expo)] ${
          dark ? "translate-x-7" : "translate-x-0"
        }`}
      >
        <Icon name={dark ? "moon" : "sun"} className="h-4 w-4" />
      </span>
    </button>
  );
}
