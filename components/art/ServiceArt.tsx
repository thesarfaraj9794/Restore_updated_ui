import type { ArtKind } from "@/lib/content";

/**
 * Bespoke, animated line illustrations — one per service.
 * Pure SVG + CSS (keyframes live in globals.css), so they cost nothing to load.
 */

const GOLD = "#e4cc8e";
const GOLD_DEEP = "#c9a04a";
const LEAF = "#8fbf5a";
const IVORY = "#f4efe4";

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <radialGradient id="art-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD_DEEP} stopOpacity="0.35" />
          <stop offset="100%" stopColor={GOLD_DEEP} stopOpacity="0" />
        </radialGradient>
        <pattern id="art-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill={IVORY} opacity="0.12" />
        </pattern>
      </defs>
      <rect width="400" height="400" fill="url(#art-dots)" />
      <circle cx="200" cy="200" r="170" fill="url(#art-glow)" />
      {children}
    </svg>
  );
}

function Consult() {
  return (
    <Frame label="Video consultation illustration">
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx="200"
          cy="190"
          r="70"
          fill="none"
          stroke={GOLD}
          strokeWidth="1"
          className="art-ripple"
          style={{ animationDelay: `${i * 1.1}s` }}
        />
      ))}
      <rect x="140" y="100" width="120" height="200" rx="22" fill="#0e2a1c" stroke={GOLD} strokeWidth="1.5" />
      <rect x="152" y="118" width="96" height="120" rx="10" fill="none" stroke={IVORY} strokeOpacity="0.25" />
      <circle cx="200" cy="160" r="18" fill="none" stroke={GOLD} strokeWidth="1.5" />
      <path d="M168 222c6-22 58-22 64 0" fill="none" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M60 330h80l14-26 18 50 16-74 14 50h138"
        fill="none"
        stroke={LEAF}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="art-draw"
      />
      <circle cx="200" cy="270" r="9" fill={GOLD_DEEP} className="art-blink" />
    </Frame>
  );
}

function Diagnostics() {
  return (
    <Frame label="Home diagnostics illustration">
      <path
        d="M200 70c40 58 78 104 78 150a78 78 0 0 1-156 0c0-46 38-92 78-150z"
        fill="#0e2a1c"
        stroke={GOLD}
        strokeWidth="1.5"
      />
      <path d="M150 238a52 52 0 0 0 36 42" fill="none" stroke={IVORY} strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
      {[
        [182, 230, 10, 0],
        [214, 200, 7, 0.6],
        [222, 250, 12, 1.2],
        [190, 180, 5, 1.8],
        [170, 260, 6, 2.4],
      ].map(([cx, cy, r, d], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={i % 2 ? LEAF : GOLD}
          strokeWidth="1.5"
          className="art-float"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      <g stroke={IVORY} strokeOpacity="0.35" strokeWidth="1">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="300" x2={i % 2 ? 318 : 328} y1={140 + i * 28} y2={140 + i * 28} />
        ))}
        <line x1="300" x2="300" y1="130" y2="262" />
      </g>
      <text x="80" y="350" fill={GOLD} fontSize="11" fontFamily="monospace" letterSpacing="3">
        REPORT · 24H
      </text>
    </Frame>
  );
}

function Pharmacy() {
  return (
    <Frame label="Medicine delivery illustration">
      <path
        d="M70 320c60 0 60-90 130-90s70-90 130-90"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.5"
        strokeDasharray="4 8"
        className="art-dash"
      />
      <g className="art-spin-slow" style={{ transformOrigin: "200px 200px" }}>
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <g key={deg} transform={`rotate(${deg} 200 200) translate(0 -92)`}>
            <g transform="rotate(35 200 200)">
              <rect x="182" y="186" width="36" height="16" rx="8" fill="#0e2a1c" stroke={i % 2 ? LEAF : GOLD} strokeWidth="1.5" />
              <line x1="200" x2="200" y1="186" y2="202" stroke={i % 2 ? LEAF : GOLD} strokeWidth="1.5" />
            </g>
          </g>
        ))}
      </g>
      <circle cx="200" cy="200" r="46" fill="#0e2a1c" stroke={GOLD} strokeWidth="1.5" />
      <path d="M200 178v44M178 200h44" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      <path d="M318 128l12-12 12 12v18h-24z" fill="none" stroke={IVORY} strokeOpacity="0.6" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="70" cy="320" r="5" fill={LEAF} />
    </Frame>
  );
}

function Hospicash() {
  const cells = Array.from({ length: 28 }, (_, i) => i);
  return (
    <Frame label="Daily hospital allowance illustration">
      <rect x="92" y="96" width="216" height="210" rx="18" fill="#0e2a1c" stroke={GOLD} strokeWidth="1.5" />
      <line x1="92" x2="308" y1="134" y2="134" stroke={GOLD} strokeOpacity="0.5" />
      <circle cx="130" cy="96" r="5" fill={GOLD} />
      <circle cx="270" cy="96" r="5" fill={GOLD} />
      {cells.map((i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        return (
          <rect
            key={i}
            x={108 + col * 27}
            y={150 + row * 36}
            width="18"
            height="18"
            rx="5"
            fill={i >= 9 && i <= 13 ? GOLD : "none"}
            stroke={IVORY}
            strokeOpacity={i >= 9 && i <= 13 ? 0 : 0.2}
            className={i >= 9 && i <= 13 ? "art-pop" : undefined}
            style={{ animationDelay: `${(i - 9) * 0.25}s` }}
          />
        );
      })}
      <g className="art-float" style={{ animationDuration: "5s" }}>
        <circle cx="300" cy="300" r="34" fill="#0e2a1c" stroke={GOLD} strokeWidth="1.5" />
        <circle cx="300" cy="300" r="25" fill="none" stroke={GOLD} strokeOpacity="0.4" />
        <text x="300" y="309" textAnchor="middle" fill={GOLD} fontSize="24" fontFamily="serif">
          ₹
        </text>
      </g>
    </Frame>
  );
}

function Accident() {
  return (
    <Frame label="Accident protection illustration">
      <circle cx="200" cy="200" r="128" fill="none" stroke={GOLD} strokeOpacity="0.25" />
      <g className="art-spin-slow" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="128" fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="60 744" strokeLinecap="round" />
        <circle cx="328" cy="200" r="5" fill={LEAF} />
      </g>
      <path
        d="M200 92l84 32v66c0 58-36 98-84 118-48-20-84-60-84-118v-66z"
        fill="#0e2a1c"
        stroke={GOLD}
        strokeWidth="1.5"
      />
      <path
        d="M162 204l26 26 52-58"
        fill="none"
        stroke={LEAF}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="art-draw"
      />
    </Frame>
  );
}

export default function ServiceArt({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case "consult":
      return <Consult />;
    case "diagnostics":
      return <Diagnostics />;
    case "pharmacy":
      return <Pharmacy />;
    case "hospicash":
      return <Hospicash />;
    case "accident":
      return <Accident />;
  }
}
