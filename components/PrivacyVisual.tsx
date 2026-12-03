import SlideObjects from "./three/SlideObjects";
import Icon from "./ui/Icon";

type ChipIcon = "lock" | "shield" | "user";

const chips: { icon: ChipIcon; title: string; sub: string; pos: string; delayed?: boolean }[] = [
  { icon: "lock", title: "Never sold", sub: "Your data stays with us.", pos: "top-5 left-5" },
  { icon: "shield", title: "In-house CRM", sub: "Built & run by our team.", pos: "right-5 top-1/2 hidden -translate-y-1/2 sm:block", delayed: true },
  { icon: "user", title: "Your control", sub: "Access, correct or delete.", pos: "bottom-5 left-5" },
];

/** Hero visual for the privacy page: a dark "vault" with floating 3D shield, padlock and heart. */
export default function PrivacyVisual() {
  return (
    <div className="relative h-80 overflow-hidden rounded-[1.75rem] bg-brand-900 shadow-[var(--shadow-lift)] sm:h-96">
      {/* depth: radial light, fine grid and concentric rings behind the objects */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_42%_50%,#1f7a4a_0%,#0e3a22_55%,#0a2b19_100%)]" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(circle_at_42%_50%,#000_20%,transparent_70%)]"
      />
      {[14, 22, 30].map((r) => (
        <div
          key={r}
          aria-hidden
          className="absolute top-1/2 left-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20"
          style={{ width: `${r}rem`, height: `${r}rem` }}
        />
      ))}
      <div aria-hidden className="absolute top-1/2 left-[42%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/20 blur-3xl" />

      <SlideObjects
        items={[
          { model: "shield", x: -0.1, y: 0.02, size: 1.3 },
          { model: "lock", x: 0.25, y: -0.27, size: 0.65 },
          { model: "heart", x: 0.3, y: 0.29, size: 0.5 },
        ]}
      />

      {chips.map((c) => (
        <div key={c.title} aria-hidden className={`pointer-events-none absolute ${c.pos}`}>
          <div
            className={`care-float flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-3 py-2.5 text-white shadow-xl backdrop-blur-md ${
              c.delayed ? "care-float-delayed" : ""
            }`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 text-gold">
              <Icon name={c.icon} className="h-4.5 w-4.5" />
            </span>
            <span className="text-xs font-semibold">
              {c.title}
              <br />
              <span className="font-normal text-white/70">{c.sub}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
