"use client";

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { searchIndex } from "@/lib/content";
import Icon from "./ui/Icon";

/** Site search across services, plans and policies, with keyboard navigation. */
export default function SearchBox({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return searchIndex.slice(0, 6);
    const words = t.split(/\s+/);
    return searchIndex.filter((r) => {
      const hay = `${r.label} ${r.hint} ${r.keywords}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [q]);

  function go(href: string) {
    setOpen(false);
    setQ("");
    onNavigate?.();
    if (href.startsWith("http")) window.open(href, "_blank", "noopener");
    else router.push(href);
  }

  return (
    <div className={`relative ${className}`}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (results[active]) go(results[active].href);
        }}
        className="flex items-center gap-2 rounded-full border border-line bg-subtle py-1.5 pr-1.5 pl-4 transition-colors focus-within:border-brand focus-within:bg-surface"
      >
        <Icon name="search" className="h-4.5 w-4.5 shrink-0 text-muted" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Escape") setOpen(false);
          }}
          placeholder="Search tests, doctors, medicines, plans…"
          className="w-full min-w-0 bg-transparent text-sm text-fg outline-none placeholder:text-muted"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-label="Search the site"
        />
        <button type="submit" className="shrink-0 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-600">
          Search
        </button>
      </form>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-full z-50 mt-2 max-h-80 overflow-auto rounded-2xl border border-line bg-surface p-1.5 shadow-[var(--shadow-lift)]"
          data-lenis-prevent
        >
          {results.length === 0 && <li className="px-3 py-3 text-sm text-muted">No results for “{q}”. Try “blood test” or “plans”.</li>}
          {results.map((r, i) => (
            <li key={r.href + r.label} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => go(r.href)}
                onMouseEnter={() => setActive(i)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${
                  i === active ? "bg-brand/8 text-brand dark:bg-brand/20 dark:text-white" : "text-fg"
                }`}
              >
                <span className="truncate font-medium">{r.label}</span>
                <span className="shrink-0 text-xs text-muted">{r.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
