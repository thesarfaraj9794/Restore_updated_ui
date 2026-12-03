/** Small editorial label: a short rule followed by spaced caps. Used instead of pill badges. */
export default function Kicker({ children, tone = "gold", className = "" }: { children: React.ReactNode; tone?: "gold" | "brand"; className?: string }) {
  return (
    <p
      className={`flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.2em] uppercase ${
        tone === "gold" ? "text-gold" : "text-brand dark:text-gold"
      } ${className}`}
    >
      <span aria-hidden className="h-px w-8 bg-current opacity-70" />
      {children}
    </p>
  );
}
