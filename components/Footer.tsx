import Link from "next/link";
import { company, services } from "@/lib/content";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="grain relative overflow-hidden bg-ink text-ivory">
      <div className="container-x pt-24 pb-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-4xl md:text-5xl">
              Care that keeps
              <br />
              <em className="text-gold">up with you.</em>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-gold-soft"
              >
                Message on WhatsApp
              </a>
              <a
                href={company.phoneHref}
                className="rounded-full border border-ivory/20 px-5 py-3 text-sm transition-colors hover:border-ivory/60"
              >
                {company.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="eyebrow mb-5 text-ivory/40">Services</p>
              <ul className="space-y-3 text-sm text-ivory/75">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={s.href} className="link-u hover:text-ivory">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5 text-ivory/40">Company</p>
              <ul className="space-y-3 text-sm text-ivory/75">
                {[
                  ["About", "/about"],
                  ["Plans", "/plans"],
                  ["Credentials", "/credentials"],
                  ["Contact", "/contact"],
                ].map(([l, h]) => (
                  <li key={h}>
                    <Link href={h} className="link-u hover:text-ivory">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow mb-5 text-ivory/40">Reach us</p>
              <address className="space-y-3 text-sm not-italic text-ivory/75">
                <a href={`mailto:${company.helpline}`} className="link-u block break-all hover:text-ivory">
                  {company.helpline}
                </a>
                <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-ivory">
                  {company.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </a>
                <span className="flex gap-4 pt-2">
                  <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" className="link-u hover:text-ivory">
                    LinkedIn
                  </a>
                  <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" className="link-u hover:text-ivory">
                    Instagram
                  </a>
                  <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" className="link-u hover:text-ivory">
                    Facebook
                  </a>
                </span>
              </address>
            </div>
          </div>
        </div>

        <div
          aria-hidden
          className="display pointer-events-none mt-20 select-none text-center text-[22vw] leading-[0.75] tracking-[0.04em] text-transparent [-webkit-text-stroke:1px_rgb(228_204_142/0.35)]"
        >
          RESTORE
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legal}
          </p>
          <p className="font-mono">
            GSTIN {company.gstin} · CIN {company.cin}
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-ivory">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ivory">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-ivory">
              Refunds
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
