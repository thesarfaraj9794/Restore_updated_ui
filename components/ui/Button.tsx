import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";

type Variant = "primary" | "gold" | "outline" | "white" | "ghost-white" | "whatsapp";
type Size = "md" | "lg";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-600 shadow-sm",
  gold: "bg-gold text-brand-900 hover:bg-[#e6b745] shadow-sm",
  outline: "border border-line bg-surface text-fg hover:border-brand hover:text-brand",
  white: "bg-white text-brand-900 hover:bg-white/90",
  "ghost-white": "border border-white/30 text-white hover:bg-white/10",
  whatsapp: "bg-[#25d366] text-white hover:bg-[#1fbd5a] shadow-sm",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[0.95rem]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  className = "",
  icon = "arrow",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: "arrow" | "whatsapp" | "phone" | "none";
}) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 active:scale-[0.98] ${styles[variant]} ${sizes[size]} ${className}`;
  const inner = (
    <>
      {icon === "whatsapp" && <Icon name="whatsapp" className="h-4.5 w-4.5" />}
      {icon === "phone" && <Icon name="phone" className="h-4 w-4" />}
      <span>{children}</span>
      {icon === "arrow" && <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2.2} />}
    </>
  );
  const external = href.startsWith("http");
  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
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
