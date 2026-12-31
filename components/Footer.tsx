import Link from "next/link";
import Image from "next/image";
import { allServiceLinks, company } from "@/lib/content";
import { version } from "@/package.json";
import Icon from "./ui/Icon";

const explore = [
  ["About Us", "/about"],
  ["Health Plans", "/plans"],
  ["All Services", "/services"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms-and-conditions"],
  ["Cancellation & Refund Policy", "/cancellation-and-refund-policy"],
];

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white/80">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:py-16 lg:grid-cols-12 lg:gap-12">
        <div className="col-span-2 lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
              <Image src="/media/logo-mark.png" alt="" width={32} height={39} />
            </span>
            <span>
              <span className="block text-xl font-extrabold tracking-[0.12em] text-white">RESTORE</span>
              <span className="block text-xs font-semibold text-gold">Your Partner in Better Health</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Healthcare technology for modern India — built for individuals, families and enterprises across the country.
          </p>
          <div className="mt-6 flex gap-2">
            {(
              [
                ["instagram", company.social.instagram, "Instagram"],
                ["facebook", company.social.facebook, "Facebook"],
                ["linkedin", company.social.linkedin, "LinkedIn"],
              ] as const
            ).map(([icon, href, label]) => (
              <a
                key={icon}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-brand-900"
              >
                <Icon name={icon} className="h-4 w-4" />
              </a>
            ))}
            <a
              href={`mailto:${company.support}`}
              aria-label="Email support"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-brand-900"
            >
              <Icon name="mail" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="eyebrow mb-5 text-gold">Explore</h2>
          <ul className="space-y-3 text-sm">
            {explore.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="hover:text-white">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow mb-5 text-gold">Our Services</h2>
          <ul className="space-y-3 text-sm">
            {allServiceLinks.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:text-white">
                  {s.nav}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-3">
          <h2 className="eyebrow mb-5 text-gold">Contact</h2>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={`mailto:${company.helpline}`} className="flex gap-3 break-all hover:text-white">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {company.helpline}
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className="flex gap-3 hover:text-white">
                <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {company.phone}
              </a>
            </li>
            <li>
              <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <address className="leading-relaxed not-italic">
                  {company.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* office location */}
      <div className="container-x pb-10">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <iframe
            title="Restore Health Services office on Google Maps"
            src={company.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-40 w-full border-0 md:h-48"
          />
          <a
            href={company.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-brand-900/90 px-3.5 py-2 text-xs font-semibold text-white shadow-lg hover:text-gold"
          >
            <Icon name="pin" className="h-3.5 w-3.5 text-gold" /> Get directions
          </a>
        </div>
      </div>

      <div className="container-x pb-10 md:pb-14">
        <p className="bg-linear-to-b from-white via-[#f0e6c7] to-gold bg-clip-text py-2 text-center text-[clamp(3.5rem,18vw,15rem)] leading-[0.85] font-black tracking-[-0.065em] text-transparent">
          RESTORE
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p>© 2026 {company.name}. All rights reserved.</p>
            <span aria-label={`Version ${version}`} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-semibold whitespace-nowrap text-gold">
              v{version}
            </span>
          </div>
          <p>
            {company.legal.toUpperCase()} · GSTIN {company.gstin} · CIN {company.cin}
          </p>
        </div>
      </div>
    </footer>
  );
}
