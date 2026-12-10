import Icon from "./ui/Icon";
import type { IconName } from "@/lib/content";

const C = {
  green: "#17663d",
  greenDark: "#0d4426",
  leaf: "#5fa033",
  gold: "#d9a72e",
  skin: "#f0c39d",
  skinShade: "#e0a982",
  hair: "#3a2a22",
  ink: "#1d2b24",
  mint: "#e3f1e7",
  line: "#cfe3d6",
};

/** Floating icon tiles around the illustration. */
const tiles: { icon: IconName; pos: string; delay: string }[] = [
  { icon: "heart", pos: "top-[24%] right-[9%]", delay: "" },
  { icon: "flask", pos: "top-[44%] right-[4%]", delay: "care-float-delayed" },
  { icon: "pill", pos: "bottom-[24%] left-[6%]", delay: "care-float-delayed" },
  { icon: "file", pos: "top-[30%] left-[9%]", delay: "" },
  { icon: "activity", pos: "bottom-[14%] right-[14%]", delay: "" },
];

/**
 * Contact hero illustration: a support agent with a headset stepping out of a phone held in
 * a hand, chat bubbles on the screen, and floating care icons. Drawn in the logo palette.
 */
export default function ContactHeroArt() {
  return (
    <div className="relative mx-auto aspect-[1/1] w-full max-w-[26rem] overflow-hidden lg:max-w-[min(28rem,calc(100svh-15rem))] rounded-[2rem] border border-line bg-surface shadow-[var(--shadow-lift)]">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        {/* backdrop circle + orbit */}
        <circle cx={200} cy={205} r={128} fill={C.mint} />
        <ellipse cx={200} cy={205} rx={168} ry={110} fill="none" stroke={C.line} strokeWidth={1.5} />

        {/* hand + phone */}
        <path d="M150 400 L168 300 Q170 280 186 278 L250 278 Q262 280 262 296 L262 330 Q262 352 246 366 L226 400 Z" fill={C.skin} />
        <path d="M120 400 L150 330 L162 400 Z" fill={C.green} />
        <rect x={150} y={150} width={104} height={200} rx={16} fill={C.ink} />
        <rect x={157} y={160} width={90} height={180} rx={11} fill="#f4faf6" />
        {/* thumb + fingers over the phone edge */}
        <path d="M150 300 Q136 290 140 272 Q146 262 156 270 L160 296 Z" fill={C.skin} />
        {[220, 244, 268].map((y) => (
          <rect key={y} x={246} y={y} width={22} height={18} rx={9} fill={C.skin} stroke={C.skinShade} strokeWidth={1} />
        ))}

        {/* chat bubbles on screen */}
        <rect x={166} y={268} width={62} height={18} rx={6} fill="#ffffff" stroke={C.line} />
        <rect x={172} y={274} width={36} height={3} rx={1.5} fill={C.line} />
        <rect x={172} y={280} width={24} height={3} rx={1.5} fill={C.line} />
        <circle cx={220} cy={277} r={4} fill={C.leaf} />
        <rect x={176} y={292} width={62} height={18} rx={6} fill="#ffffff" stroke={C.line} />
        <path d="M186 304 C182 300 182.5 297 185 297 C186 297 186.5 298 186.5 298 C186.5 298 187 297 188 297 C190.5 297 191 300 186.5 304 Z" fill={C.green} />
        <rect x={194} y={298} width={36} height={3} rx={1.5} fill={C.line} />
        <rect x={194} y={304} width={26} height={3} rx={1.5} fill={C.line} />
        <circle cx={172} cy={326} r={3} fill={C.ink} />

        {/* agent stepping out of the phone */}
        <g>
          {/* body / coat */}
          <path d="M162 262 Q160 210 200 202 Q240 210 238 262 Z" fill={C.green} />
          <path d="M190 204 L200 232 L210 204 Z" fill="#ffffff" />
          <path d="M184 206 L196 250 L200 232 Z" fill={C.greenDark} />
          <path d="M216 206 L204 250 L200 232 Z" fill={C.greenDark} />
          {/* raised arm (waving) */}
          <path d="M168 220 Q146 214 136 192" stroke={C.green} strokeWidth={13} strokeLinecap="round" fill="none" />
          <circle cx={134} cy={187} r={7} fill={C.skin} />
          {/* other arm holding a clipboard */}
          <path d="M232 222 Q240 244 222 254" stroke={C.green} strokeWidth={13} strokeLinecap="round" fill="none" />
          <rect x={196} y={236} width={30} height={22} rx={3} fill="#2f3f57" transform="rotate(-10 211 247)" />
          <circle cx={220} cy={254} r={6} fill={C.skin} />
          {/* neck + head */}
          <rect x={193} y={186} width={14} height={18} rx={4} fill={C.skinShade} />
          <ellipse cx={200} cy={170} rx={21} ry={23} fill={C.skin} />
          <path d="M178 172 Q174 140 200 138 Q228 138 224 170 Q222 154 206 150 Q190 152 180 170 Z" fill={C.hair} />
          <path d="M222 160 Q236 190 226 214 Q222 196 218 176 Z" fill={C.hair} />
          {/* glasses */}
          <circle cx={191} cy={172} r={6} fill="none" stroke={C.ink} strokeWidth={1.6} />
          <circle cx={209} cy={172} r={6} fill="none" stroke={C.ink} strokeWidth={1.6} />
          <path d="M197 172 L203 172" stroke={C.ink} strokeWidth={1.6} />
          <path d="M195 184 Q200 188 205 184" stroke="#b5654a" strokeWidth={1.8} fill="none" strokeLinecap="round" />
          {/* headset */}
          <path d="M178 168 Q178 144 200 144 Q222 144 222 168" stroke={C.ink} strokeWidth={3} fill="none" />
          <rect x={173} y={163} width={8} height={14} rx={4} fill={C.ink} />
          <rect x={219} y={163} width={8} height={14} rx={4} fill={C.ink} />
          <path d="M177 176 Q180 190 192 190" stroke={C.ink} strokeWidth={2} fill="none" />
          <circle cx={193} cy={190} r={2.5} fill={C.gold} />
        </g>
      </svg>

      {/* floating tiles */}
      {tiles.map((t) => (
        <span key={t.icon} className={`absolute ${t.pos}`}>
          <span className={`care-float ${t.delay} flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-brand shadow-[0_10px_24px_-10px_rgba(10,43,25,0.45)] ring-1 ring-line md:h-14 md:w-14 dark:text-gold`}>
            <Icon name={t.icon} className="h-5.5 w-5.5 md:h-6 md:w-6" />
          </span>
        </span>
      ))}
    </div>
  );
}
