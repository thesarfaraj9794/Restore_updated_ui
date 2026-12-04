import Link from "next/link";
import Icon from "../ui/Icon";

/** Glows, grid and rings behind the dark plan / checkout heroes. */
export function PlanHeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_80%_40%,rgb(31_122_74/0.55),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_10%_100%,rgb(217_167_46/0.18),transparent_70%)]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(70%_70%_at_60%_40%,#000,transparent)]" />
      <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full border border-white/5" />
      <div className="absolute -top-16 -left-8 h-48 w-48 rounded-full border border-gold/10" />
    </div>
  );
}

export function HeroCrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-white/55">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevron-right" className="h-3.5 w-3.5" />}
            {it.href ? (
              <Link href={it.href} className="transition-colors hover:text-gold">
                {it.label}
              </Link>
            ) : (
              <span className="font-semibold text-white" aria-current="page">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
