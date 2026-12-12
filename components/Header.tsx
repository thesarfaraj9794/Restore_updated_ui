"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { allServiceLinks, company, nav } from "@/lib/content";
import { getLenis } from "@/components/providers/SmoothScroll";
import Icon from "./ui/Icon";
import SearchBox from "./SearchBox";
import ThemeToggle from "./ThemeToggle";

function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Restore Health Services — home">
      <Image src="/media/logo-mark.png" alt="" width={34} height={41} loading="eager" />
      <span className="leading-none">
        <span className="block text-[1.2rem] font-extrabold tracking-[0.12em] text-brand dark:text-white">RESTORE</span>
        <span className="mt-1 block text-[0.6rem] font-semibold tracking-wide text-gold-600">Your Partner in Better Health</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [bar, setBar] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  // close menus whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(false);
    setDrop(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const l = getLenis();
    if (menu) l?.stop();
    else l?.start();
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  useEffect(() => {
    if (!drop) return;
    const onDoc = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDrop(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrop(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [drop]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href === "/services" ? pathname.startsWith("/services") && pathname !== "/services/contact-us" : pathname.startsWith(href);

  const linkCls = (on: boolean) =>
    `relative block px-4 py-3 text-sm font-semibold transition-colors ${
      on ? "text-brand dark:text-gold" : "text-fg/75 hover:text-brand dark:hover:text-gold"
    }`;

  return (
    <>
      {/* Announcement bar */}
      {bar && (
        <div className="relative bg-brand-900 text-white">
          <div className="container-x flex items-center justify-center gap-2 py-2 pr-10 text-center text-[0.8rem]">
            <span className="font-medium">Doctor consultations, discounted lab tests &amp; cashless care — in one annual plan.</span>
            <Link href="/plans" className="hidden shrink-0 font-semibold text-gold underline-offset-4 hover:underline sm:inline">
              View plans →
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setBar(false)}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-white/70 hover:text-white"
            aria-label="Dismiss announcement"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        </div>
      )}

      <header
        className={`sticky top-0 z-50 border-b bg-surface/90 backdrop-blur-xl transition-shadow ${
          scrolled ? "border-line shadow-[0_6px_24px_-16px_rgb(10_43_25/0.4)]" : "border-line/60"
        }`}
      >
        <div className="container-x flex items-center gap-4 py-3 lg:gap-8">
          <Logo />
          <SearchBox className="hidden flex-1 lg:block lg:max-w-xl" />

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <ThemeToggle className="hidden sm:flex" />
            <a
              href={company.loginUrl}
              className="hidden h-10 w-10 items-center justify-center rounded-full border-2 border-gold text-brand transition-colors hover:bg-gold/10 sm:flex dark:text-gold"
              aria-label="Login"
              title="Login"
            >
              <Icon name="login" className="h-5 w-5" />
            </a>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-brand-900 shadow-sm transition-colors hover:bg-[#e6b745] md:inline-flex"
            >
              Book Consultation
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
            </a>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line lg:hidden"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? "Close menu" : "Open menu"}
            >
              <Icon name={menu ? "x" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop nav row */}
        <nav aria-label="Primary" className="hidden border-t border-line lg:block">
          <ul className="container-x flex items-center justify-center gap-1">
            {nav.map((item) =>
              item.dropdown ? (
                <li key={item.href} className="relative" ref={dropRef} onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                  <button
                    type="button"
                    onClick={() => setDrop((d) => !d)}
                    aria-expanded={drop}
                    aria-haspopup="true"
                    className={`flex items-center gap-1 ${linkCls(isActive(item.href))}`}
                  >
                    {item.label}
                    <Icon name="chevron-down" className={`h-4 w-4 transition-transform ${drop ? "rotate-180" : ""}`} />
                  </button>
                  {/* Mega menu */}
                  <div
                    className={`absolute top-full left-1/2 z-50 w-[46rem] -translate-x-1/2 pt-1 transition-all duration-200 ${
                      drop ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-3 shadow-[var(--shadow-lift)]">
                      {allServiceLinks.map((s) => (
                        <Link key={s.href} href={s.href} className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-subtle">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-gold">
                            <Icon name={s.icon} className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-fg group-hover:text-brand dark:group-hover:text-gold">{s.nav}</span>
                            <span className="mt-0.5 block text-xs leading-snug text-muted">{s.short}</span>
                          </span>
                        </Link>
                      ))}
                      <Link href="/services" className="flex items-center justify-between rounded-xl bg-brand p-3 text-sm font-semibold text-white">
                        View all services <Icon name="arrow" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls(isActive(item.href))}>
                    {item.label}
                    {isActive(item.href) && <span className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-brand dark:bg-gold" />}
                  </Link>
                </li>
              ),
            )}
            <li>
              <Link href="/services/contact-us" className={linkCls(pathname === "/services/contact-us")}>
                Contact Us
                {pathname === "/services/contact-us" && <span className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-brand dark:bg-gold" />}
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div id="mobile-menu" className={`fixed inset-0 z-[60] lg:hidden ${menu ? "" : "pointer-events-none"}`} aria-hidden={!menu}>
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${menu ? "opacity-100" : "opacity-0"}`} onClick={() => setMenu(false)} />
        <div
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col overflow-y-auto bg-surface shadow-2xl transition-transform duration-300 ease-[var(--ease-out-expo)] ${
            menu ? "translate-x-0" : "translate-x-full"
          }`}
          data-lenis-prevent
        >
          <div className="flex items-center justify-between border-b border-line p-4">
            <Logo />
            <button type="button" onClick={() => setMenu(false)} className="rounded-full border border-line p-2" aria-label="Close menu">
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>
          <div className="space-y-5 p-4">
            {menu && <SearchBox onNavigate={() => setMenu(false)} />}
            <nav aria-label="Mobile" className="grid">
              {[...nav.filter((n) => !n.dropdown), { label: "Contact Us", href: "/services/contact-us" }].map((n) => (
                <Link key={n.href} href={n.href} className="border-b border-line py-3 font-semibold" tabIndex={menu ? 0 : -1}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <div>
              <p className="eyebrow mb-2 text-gold-600">Services</p>
              <div className="grid gap-1">
                {allServiceLinks.map((s) => (
                  <Link key={s.href} href={s.href} tabIndex={menu ? 0 : -1} className="flex items-center gap-3 rounded-xl p-2 hover:bg-subtle">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand dark:text-gold">
                      <Icon name={s.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-sm font-medium">{s.nav}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-subtle p-3">
              <span className="text-sm font-medium">Dark mode</span>
              <ThemeToggle />
            </div>
            <div className="grid gap-2">
              <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold py-3 text-center text-sm font-bold text-brand-900">
                Book Consultation
              </a>
              <a href={company.loginUrl} className="rounded-full border border-line py-3 text-center text-sm font-semibold">
                Login
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
