"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, services, company } from "@/lib/content";
import { getLenis } from "@/components/providers/SmoothScroll";
import { useAppReady } from "@/lib/loader";

const DARK_TOP = ["/", "/about"];

export default function Header() {
  const pathname = usePathname();
  const ready = useAppReady();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the menu whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const onDark = DARK_TOP.includes(pathname) && !scrolled && !open;
  const tone = onDark || open ? "text-ivory" : "text-ink";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,opacity] duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0"
        } ${ready ? "" : "opacity-0"}`}
      >
        <div className="container-x pt-4">
          <div
            className={`flex items-center justify-between rounded-full px-3 py-2 pl-4 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
              scrolled && !open
                ? "bg-paper/80 shadow-[0_1px_0_rgb(10_29_21/0.08),0_12px_40px_-20px_rgb(10_29_21/0.35)] backdrop-blur-xl"
                : "bg-transparent"
            } ${tone}`}
          >
            <Link href="/" className="flex items-center gap-3" aria-label="Restore Health Services, home">
              <Image src="/media/logo-mark.png" alt="" width={26} height={31} loading="eager" />
              <span className="font-serif text-[1.35rem] leading-none tracking-[0.14em]">RESTORE</span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              {nav.map((item) => {
                const active = item.href === pathname || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 text-sm transition-opacity hover:opacity-100 ${
                      active ? "opacity-100" : "opacity-70"
                    }`}
                  >
                    {item.label}
                    {active && <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                className={`hidden rounded-full px-5 py-2.5 text-sm font-medium transition-colors sm:inline-flex ${
                  onDark ? "bg-ivory text-ink hover:bg-gold" : "bg-ink text-ivory hover:bg-pine"
                }`}
              >
                Talk to us
              </Link>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ${
                      open ? "top-1.5 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ${
                      open ? "top-1.5 -rotate-45" : "top-3"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-ink text-ivory transition-[clip-path] duration-700 ease-[var(--ease-in-out-quint)] md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <div className="container-x flex h-full flex-col pt-28 pb-10">
          <nav className="flex flex-col" aria-label="Mobile">
            {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }].map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={open ? 0 : -1}
                className={`display border-b border-ivory/10 py-3 text-5xl transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] ${
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 grid grid-cols-2 gap-2 text-sm text-ivory/60">
            {services.map((s) => (
              <Link key={s.slug} href={s.href} tabIndex={open ? 0 : -1} className="py-1">
                {s.name}
              </Link>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-1 text-sm">
            <a href={company.phoneHref} tabIndex={open ? 0 : -1} className="text-gold">
              {company.phone}
            </a>
            <a href={`mailto:${company.helpline}`} tabIndex={open ? 0 : -1} className="text-ivory/60">
              {company.helpline}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
