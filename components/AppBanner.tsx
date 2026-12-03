import Image from "next/image";
import { company } from "@/lib/content";
import Icon from "./ui/Icon";
import { Reveal } from "./ui/motion";

/* ------------------------------------------------------------------ */
/*  Store buttons                                                       */
/* ------------------------------------------------------------------ */

function AppleLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.13 1.74-3.16 1.82-3.21-1-1.45-2.54-1.65-3.09-1.67-1.31-.13-2.57.78-3.23.78-.67 0-1.69-.76-2.78-.74-1.43.02-2.75.83-3.49 2.11-1.49 2.58-.38 6.4 1.07 8.5.71 1.02 1.55 2.17 2.65 2.13 1.07-.04 1.47-.69 2.76-.69 1.28 0 1.65.69 2.77.67 1.15-.02 1.87-1.04 2.57-2.07.81-1.18 1.14-2.33 1.16-2.39-.03-.01-2.22-.85-2.24-3.37zM14.26 6.35c.59-.71.98-1.7.87-2.69-.85.03-1.87.56-2.48 1.27-.54.63-1.02 1.64-.89 2.61.94.07 1.91-.48 2.5-1.19z" />
    </svg>
  );
}

function PlayLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M3.6 2.2 13.4 12l-9.8 9.8c-.36-.2-.6-.6-.6-1.07V3.27c0-.47.24-.87.6-1.07z" fill="#34a853" />
      <path d="m16.8 8.6-3.4 3.4-9.8-9.8c.33-.18.75-.2 1.12.01L16.8 8.6z" fill="#fbbc04" />
      <path d="m16.8 15.4-12.08 6.8c-.37.2-.79.19-1.12.01l9.8-9.81 3.4 3z" fill="#ea4335" />
      <path d="M20.4 12c0 .44-.23.85-.62 1.07l-2.98 1.68-3.4-2.75 3.4-3.4 2.98 1.68c.39.22.62.63.62 1.07z" fill="#4285f4" />
    </svg>
  );
}

function StoreButton({ href, store }: { href: string; store: "apple" | "google" }) {
  const live = !!href;
  const label = store === "apple" ? "App Store" : "Google Play";
  const inner = (
    <>
      {store === "apple" ? <AppleLogo className="h-7 w-7" /> : <PlayLogo className="h-6.5 w-6.5" />}
      <span className="text-left leading-tight">
        <span className="block text-[0.62rem] font-medium tracking-wide text-white/75 uppercase">
          {live ? (store === "apple" ? "Download on the" : "Get it on") : "Coming soon on"}
        </span>
        <span className="block text-base font-bold">{label}</span>
      </span>
    </>
  );
  const cls =
    "flex min-w-[10.5rem] items-center gap-3 rounded-xl border border-white/25 bg-black/85 px-4 py-2.5 text-white shadow-lg transition-all";
  return live ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:-translate-y-0.5 hover:border-gold`}>
      {inner}
    </a>
  ) : (
    <span aria-disabled className={`${cls} cursor-default opacity-90`}>
      {inner}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Phone mockups — the Restore app's own screens, drawn in HTML        */
/* ------------------------------------------------------------------ */

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative w-[13.5rem] rounded-[2.4rem] bg-[#121614] p-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] ring-1 ring-white/10 ${className}`}>
      <div className="relative h-[27rem] overflow-hidden rounded-[2rem] bg-[#f5f8f5] text-[#10241a]">
        {/* status bar + notch */}
        <div className="flex items-center justify-between px-5 pt-2.5 text-[0.55rem] font-semibold">
          <span>9:41</span>
          <span className="absolute top-2 left-1/2 h-4 w-16 -translate-x-1/2 rounded-full bg-[#121614]" />
          <span className="flex gap-1">
            <span className="h-1.5 w-3 rounded-sm bg-current" />
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="px-3.5 pt-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <Image src="/media/logo-mark.png" alt="" width={16} height={20} />
          <span className="text-[0.7rem] font-extrabold tracking-[0.12em] text-[#17663d]">RESTORE</span>
        </span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#17663d]/10 text-[#17663d]">
          <Icon name="user" className="h-3.5 w-3.5" />
        </span>
      </div>
      <p className="mt-3 text-[0.8rem] font-extrabold">Hello 👋</p>
      <p className="text-[0.55rem] text-[#5a6b61]">How can we help you today?</p>

      {/* membership card */}
      <div className="mt-2.5 rounded-2xl bg-gradient-to-br from-[#17663d] to-[#0a2b19] p-3 text-white">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#d9a72e] px-1.5 py-0.5 text-[0.45rem] font-bold text-[#0a2b19]">ACTIVE</span>
          <span className="text-[0.5rem] text-white/70">Annual plan</span>
        </div>
        <p className="mt-2 text-[0.75rem] font-extrabold">Floater 2B</p>
        <p className="text-[0.5rem] text-white/70">2 Adults · Health profile for each</p>
        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/15 pt-2 text-[0.5rem]">
          <span>
            <span className="block text-white/60">Valid till</span>
            <span className="font-bold">Dec 2027</span>
          </span>
          <span>
            <span className="block text-white/60">Members</span>
            <span className="font-bold">2</span>
          </span>
        </div>
      </div>

      {/* quick actions */}
      <p className="mt-3 text-[0.6rem] font-bold">Quick actions</p>
      <div className="mt-1.5 grid grid-cols-4 gap-1.5 text-center text-[0.45rem] font-semibold">
        {(
          [
            ["video", "Consult"],
            ["flask", "Lab test"],
            ["pill", "Medicine"],
            ["wallet", "Claims"],
          ] as const
        ).map(([icon, label]) => (
          <span key={label} className="rounded-xl bg-white p-1.5 shadow-sm">
            <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-lg bg-[#17663d]/10 text-[#17663d]">
              <Icon name={icon} className="h-3.5 w-3.5" />
            </span>
            <span className="mt-1 block">{label}</span>
          </span>
        ))}
      </div>

      {/* upcoming */}
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-white p-2 shadow-sm">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#d9a72e]/20 text-[#b98a17]">
          <Icon name="calendar" className="h-3.5 w-3.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.55rem] font-bold">Doctor consultation</span>
          <span className="block text-[0.48rem] text-[#5a6b61]">Today · 6:30 PM · Video</span>
        </span>
        <span className="rounded-full bg-[#17663d] px-1.5 py-0.5 text-[0.45rem] font-bold text-white">Join</span>
      </div>

      {/* tab bar */}
      <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-[#e0e8e2] bg-white px-2 pt-1.5 pb-3 text-[0.42rem] text-[#5a6b61]">
        {(
          [
            ["home", "Home"],
            ["file", "Records"],
            ["heart", "Plans"],
            ["user", "Profile"],
          ] as const
        ).map(([icon, label], i) => (
          <span key={label} className={`flex flex-col items-center gap-0.5 ${i === 0 ? "font-bold text-[#17663d]" : ""}`}>
            <Icon name={icon} className="h-3.5 w-3.5" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function ServicesScreen() {
  const rows = [
    ["video", "Online doctor consultation"],
    ["flask", "Book a blood test"],
    ["pill", "Order medicines"],
    ["bed", "Hospicash claim"],
    ["shield", "Accident cover"],
    ["file", "Download e-card"],
    ["headset", "Talk to support"],
  ] as const;
  return (
    <div className="pt-1">
      <div className="bg-[#17663d] px-3.5 pt-2 pb-3 text-white">
        <p className="text-[0.75rem] font-extrabold">Services</p>
        <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-white/15 px-2 py-1.5 text-[0.5rem] text-white/80">
          <Icon name="search" className="h-3 w-3" /> Search services
        </div>
      </div>
      <div className="space-y-1.5 px-3 pt-3">
        {rows.map(([icon, label]) => (
          <div key={label} className="flex items-center gap-2 rounded-xl bg-white px-2 py-1.5 shadow-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#17663d]/10 text-[#17663d]">
              <Icon name={icon} className="h-3.5 w-3.5" />
            </span>
            <span className="flex-1 text-[0.55rem] font-semibold">{label}</span>
            <Icon name="chevron-right" className="h-3 w-3 text-[#5a6b61]" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Banner                                                              */
/* ------------------------------------------------------------------ */

export default function AppBanner() {
  return (
    // Full-bleed band: edge to edge, no rounded corners. Phones rise from the bottom edge and are clipped by it.
    <div className="relative overflow-hidden bg-[linear-gradient(120deg,#0a2b19_0%,#12552f_45%,#17663d_75%,#1f7a4a_100%)] text-white">
      {/* decoration */}
      <div aria-hidden className="absolute -top-24 left-[5%] h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      <div aria-hidden className="absolute right-[15%] -bottom-32 h-80 w-80 rounded-full bg-[#5fa033]/25 blur-3xl" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
      />

      <div className="container-x relative grid gap-8 pt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10 lg:pt-0">
        {/* copy */}
        <Reveal className="lg:py-11">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[0.7rem] font-bold tracking-[0.14em] text-gold uppercase">
            <Icon name="phone" className="h-3.5 w-3.5" /> The Restore app
          </p>
          <h2 className="mt-3 text-3xl leading-[1.1] font-extrabold md:text-[2.4rem]">
            Your health, <span className="text-gold">in your pocket.</span>
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-white/80 md:text-[1.05rem]">
            Book doctor consultations, schedule home blood tests, order medicines, track claims and keep every family member&apos;s
            records in one place — right from your phone.
          </p>

          <div className="mt-5 grid max-w-md grid-cols-2 gap-3">
            {(
              [
                ["activity", "500+", "Expert doctors"],
                ["star", "4.9 / 5", "Rated service"],
              ] as const
            ).map(([icon, value, label]) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-3.5 py-3 backdrop-blur">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/20 text-gold">
                  <Icon name={icon} className={`h-5 w-5 ${icon === "star" ? "fill-current" : ""}`} strokeWidth={icon === "star" ? 1 : 1.8} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xl leading-none font-extrabold">{value}</span>
                  <span className="mt-1 block text-xs text-white/70">{label}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <StoreButton store="apple" href={company.app.appStore} />
            <StoreButton store="google" href={company.app.playStore} />
          </div>
        </Reveal>

        {/* phones — taller than this column on purpose; the band's bottom edge crops them */}
        <div aria-hidden className="relative mx-auto h-[19rem] w-full max-w-[26rem] sm:h-[22rem] lg:h-auto [perspective:1400px]">
          <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-3xl" />
          {/* outer = position, middle = float animation, inner = 3D tilt (each owns its own transform) */}
          <div className="absolute top-14 right-0 hidden sm:block lg:top-16">
            <div className="care-float care-float-delayed">
              <div className="origin-bottom [transform:rotateY(-16deg)_rotateZ(4deg)_scale(0.9)]">
                <Phone>
                  <ServicesScreen />
                </Phone>
              </div>
            </div>
          </div>
          <div className="absolute top-2 left-1/2 -translate-x-1/2 sm:left-[6%] sm:translate-x-0 lg:top-8">
            <div className="care-float">
              <div className="origin-top scale-[0.88] sm:scale-100 sm:[transform:rotateY(12deg)_rotateZ(-3deg)]">
                <Phone>
                  <HomeScreen />
                </Phone>
              </div>
            </div>
          </div>
          {/* floating notification */}
          <div className="absolute top-6 -right-2 z-10 hidden md:block">
            <div className="care-float flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 py-2.5 shadow-xl backdrop-blur-md">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#25d366] text-white">
                <Icon name="check" className="h-4.5 w-4.5" strokeWidth={2.6} />
              </span>
              <span className="text-xs font-semibold">
                Report ready
                <br />
                <span className="font-normal text-white/70">CBC · just now</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
