import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "gold" | "ink" | "ghost-light" | "ghost-dark";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-ink hover:bg-gold-soft",
  ink: "bg-ink text-ivory hover:bg-pine",
  "ghost-light": "border border-ivory/25 text-ivory hover:border-ivory/60 hover:bg-ivory/5",
  "ghost-dark": "border border-ink/20 text-ink hover:border-ink/60 hover:bg-ink/[0.03]",
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} fill="none" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Button({
  href,
  children,
  variant = "gold",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const cls = `group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium tracking-tight transition-colors duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        <Arrow className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-5" />
        <Arrow className="absolute -translate-x-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
      </span>
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
