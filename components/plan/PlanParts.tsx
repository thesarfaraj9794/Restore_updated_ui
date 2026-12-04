import Icon from "../ui/Icon";
import type { IconName } from "@/lib/content";

/** Dark green card header used across the plan and checkout pages. */
export function CardBanner({ kicker, title, icon = "wallet" }: { kicker: string; title: string; icon?: IconName }) {
  return (
    <div className="relative flex items-center gap-3 overflow-hidden bg-brand-700 px-5 py-4 text-white">
      <span aria-hidden className="absolute -top-10 -right-10 h-28 w-28 rounded-full border border-white/10" />
      <span aria-hidden className="absolute -right-2 -bottom-12 h-24 w-24 rounded-full border border-gold/20" />
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
        <Icon name={icon} className="h-[1.1rem] w-[1.1rem]" />
      </span>
      <div className="relative">
        <p className="text-[0.6rem] font-bold tracking-[0.14em] text-[#9be37a] uppercase">{kicker}</p>
        <p className="font-extrabold leading-tight">{title}</p>
      </div>
    </div>
  );
}

/** Small labelled value tile (Plan / Family / Price). */
export function InfoTile({ icon, label, value, gold }: { icon: IconName; label: string; value: string; gold?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 ${gold ? "border-gold/40 bg-gold/10" : "border-leaf/25 bg-leaf/[0.06]"}`}>
      <Icon name={icon} className={`h-5 w-5 ${gold ? "text-gold-600 dark:text-gold" : "text-brand dark:text-leaf"}`} />
      <p className="mt-2.5 text-[0.6rem] font-bold tracking-wider text-muted uppercase">{label}</p>
      <p className={`mt-0.5 font-extrabold ${gold ? "text-gold-600 dark:text-gold" : "text-fg"}`}>{value}</p>
    </div>
  );
}

/** "Yes" / "—" / "2 Credit" / "Free" value in a benefits list. */
export function BenefitValue({ v }: { v: string }) {
  if (v === "Yes")
    return (
      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand dark:text-leaf">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-leaf/15">
          <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.5} />
        </span>
        Yes
      </span>
    );
  if (v === "—") return <span className="shrink-0 text-muted/70">—</span>;
  if (v === "Free")
    return <span className="shrink-0 rounded-full bg-gold/15 px-2 py-0.5 text-[0.7rem] font-bold text-gold-600 dark:text-gold">Free</span>;
  return <span className="shrink-0 rounded-full bg-subtle px-2 py-0.5 text-[0.7rem] font-bold text-fg">{v}</span>;
}
