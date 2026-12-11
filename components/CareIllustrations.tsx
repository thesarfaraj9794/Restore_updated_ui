/**
 * Small flat illustrations for the care marquee, drawn in the logo palette.
 * Every scene uses a 160×110 viewBox with the floor at y = 100.
 */

const C = {
  green: "#17663d",
  greenDark: "#0d4426",
  leaf: "#5fa033",
  leafLight: "#a7cf7a",
  gold: "#d9a72e",
  goldLight: "#f1d48a",
  skin: "#f0c39d",
  skin2: "#c98d6a",
  hair: "#2b211c",
  white: "#ffffff",
  coat: "#f4f7f5",
  line: "#cfdcd3",
  ink: "#1d2b24",
  blood: "#b0101c",
};

type Hair = "short" | "bun" | "long" | "cap";

/** Standing person, feet at (x, y). About 62 units tall. */
function Stander({ x, y, top, bottom = C.ink, skin = C.skin, hair = "short", coat = false, flip = false, arms = "down" }: {
  x: number;
  y: number;
  top: string;
  bottom?: string;
  skin?: string;
  hair?: Hair;
  coat?: boolean;
  flip?: boolean;
  arms?: "down" | "forward";
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      {/* legs + shoes */}
      <rect x={-5.5} y={-25} width={4.5} height={24} rx={2} fill={bottom} />
      <rect x={1} y={-25} width={4.5} height={24} rx={2} fill={bottom} />
      <ellipse cx={-3} cy={-1} rx={4} ry={1.8} fill={C.ink} />
      <ellipse cx={4} cy={-1} rx={4} ry={1.8} fill={C.ink} />
      {/* body */}
      <path d="M-9 -24 Q-10 -44 -4 -47 L4 -47 Q10 -44 9 -24 Z" fill={coat ? C.coat : top} stroke={coat ? C.line : "none"} strokeWidth={0.8} />
      {coat && <path d="M-3 -47 L0 -38 L3 -47" fill={top} />}
      {coat && <path d="M-4 -44 Q-6 -34 -1 -32 Q3 -31 3 -35" stroke={C.ink} strokeWidth={1} fill="none" />}
      {/* arms */}
      {arms === "down" ? (
        <>
          <rect x={-12} y={-45} width={4} height={20} rx={2} fill={coat ? C.coat : top} stroke={coat ? C.line : "none"} strokeWidth={0.6} />
          <rect x={8} y={-45} width={4} height={20} rx={2} fill={coat ? C.coat : top} stroke={coat ? C.line : "none"} strokeWidth={0.6} />
          <circle cx={-10} cy={-24} r={2.2} fill={skin} />
          <circle cx={10} cy={-24} r={2.2} fill={skin} />
        </>
      ) : (
        <>
          <path d="M6 -44 L18 -34" stroke={coat ? C.coat : top} strokeWidth={4.5} strokeLinecap="round" />
          <path d="M-6 -44 L14 -31" stroke={coat ? C.coat : top} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={19} cy={-33} r={2.2} fill={skin} />
          <circle cx={15} cy={-30} r={2.2} fill={skin} />
        </>
      )}
      {/* head */}
      <rect x={-2} y={-51} width={4} height={5} fill={skin} />
      <circle cx={0} cy={-56} r={6.5} fill={skin} />
      <Hairdo kind={hair} />
    </g>
  );
}

/** Seated person facing right, hips at (x, y). */
function Sitter({ x, y, top, bottom = C.ink, skin = C.skin, hair = "short", coat = false, flip = false, hand = "lap" }: {
  x: number;
  y: number;
  top: string;
  bottom?: string;
  skin?: string;
  hair?: Hair;
  coat?: boolean;
  flip?: boolean;
  hand?: "lap" | "forward" | "phone";
}) {
  const fill = coat ? C.coat : top;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      {/* thigh + shin */}
      <rect x={-2} y={-4} width={16} height={6} rx={3} fill={bottom} />
      <rect x={10} y={-2} width={5} height={18} rx={2.4} fill={bottom} />
      <ellipse cx={15} cy={16} rx={4.5} ry={1.8} fill={C.ink} />
      {/* torso */}
      <path d="M-8 0 Q-9 -20 -3 -24 L4 -24 Q9 -21 8 0 Z" fill={fill} stroke={coat ? C.line : "none"} strokeWidth={0.8} />
      {coat && <path d="M-2 -24 L1 -16 L4 -24" fill={top} />}
      {/* arm */}
      {hand === "lap" && (
        <>
          <path d="M4 -20 L8 -8 L14 -6" stroke={fill} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx={15} cy={-6} r={2.2} fill={skin} />
        </>
      )}
      {hand === "forward" && (
        <>
          <path d="M4 -20 L12 -12 L20 -12" stroke={fill} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx={21} cy={-12} r={2.2} fill={skin} />
        </>
      )}
      {hand === "phone" && (
        <>
          <path d="M4 -20 L10 -12 L10 -22" stroke={fill} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x={8} y={-31} width={5} height={8} rx={1} fill={C.ink} />
          <circle cx={10.5} cy={-22} r={2.2} fill={skin} />
        </>
      )}
      {/* head */}
      <rect x={-1.5} y={-28} width={4} height={5} fill={skin} />
      <g transform="translate(0.5 23)">
        <circle cx={0} cy={-56} r={6.5} fill={skin} />
        <Hairdo kind={hair} />
      </g>
    </g>
  );
}

function Hairdo({ kind }: { kind: Hair }) {
  if (kind === "bun")
    return (
      <>
        <path d="M-6.8 -56 Q-7 -64 0 -63.5 Q7 -64 6.8 -57 Q3 -60 -2 -59 Q-5 -58 -6.8 -56 Z" fill={C.hair} />
        <circle cx={-5} cy={-63} r={3.6} fill={C.hair} />
      </>
    );
  if (kind === "long")
    return <path d="M-7 -55 Q-8 -64 0 -63.5 Q8 -64 7 -55 L8 -45 L4 -46 Q5 -54 2 -58 Q-4 -57 -5 -52 L-4 -46 L-8 -45 Z" fill={C.hair} />;
  if (kind === "cap")
    return (
      <>
        <path d="M-7 -56 Q-7 -64 0 -64 Q7 -64 7 -56 Z" fill={C.green} />
        <rect x={3} y={-57.5} width={8} height={2.4} rx={1.2} fill={C.greenDark} />
      </>
    );
  return <path d="M-6.8 -56 Q-7.5 -64 0 -63.5 Q7.5 -64 6.8 -56 Q4 -59 -1 -59 Q-5 -59 -6.8 -56 Z" fill={C.hair} />;
}

function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -6 Q-8 -20 -3 -30 Q1 -20 0 -6" fill={C.leaf} />
      <path d="M0 -6 Q8 -18 6 -28 Q-1 -18 0 -6" fill={C.leafLight} />
      <path d="M0 -6 Q-12 -12 -12 -20 Q-3 -15 0 -6" fill={C.green} />
      <path d="M-5 -7 L5 -7 L4 0 L-4 0 Z" fill={C.gold} />
    </g>
  );
}

function Floor() {
  return <ellipse cx={80} cy={100} rx={74} ry={5} fill={C.green} opacity={0.08} />;
}

/* ------------------------------------------------------------------ */
/*  Scenes                                                             */
/* ------------------------------------------------------------------ */

export function VirtualConsultArt() {
  return (
    <>
      <Floor />
      {/* chair */}
      <rect x={34} y={60} width={4} height={28} rx={2} fill={C.greenDark} />
      <rect x={34} y={78} width={24} height={4} rx={2} fill={C.greenDark} />
      <rect x={45} y={82} width={3} height={18} fill={C.greenDark} />
      <Sitter x={46} y={78} top={C.leaf} hair="bun" hand="forward" />
      {/* desk */}
      <rect x={70} y={74} width={78} height={4} rx={2} fill={C.gold} />
      <rect x={74} y={78} width={3} height={22} fill={C.gold} />
      <rect x={141} y={78} width={3} height={22} fill={C.gold} />
      {/* laptop with doctor on screen */}
      <rect x={88} y={44} width={44} height={29} rx={3} fill={C.ink} />
      <rect x={91} y={47} width={38} height={23} rx={1.5} fill="#e7f3ea" />
      <circle cx={110} cy={56} r={4.5} fill={C.skin2} />
      <path d="M104 70 Q104 62 110 62 Q116 62 116 70 Z" fill={C.coat} stroke={C.line} strokeWidth={0.6} />
      <path d="M108 62 L110 66 L112 62" fill={C.green} />
      <path d="M105.5 54 Q106 50 110 50 Q114 50 114.5 54 Q112 52.5 110 52.5 Q107 52.5 105.5 54 Z" fill={C.hair} />
      <path d="M82 74 L136 74 L132 72 L86 72 Z" fill="#9aa8a0" />
      <Plant x={144} y={74} s={0.7} />
    </>
  );
}

export function PharmacyArt() {
  return (
    <>
      <Floor />
      {/* doorway */}
      <rect x={58} y={28} width={36} height={72} rx={2} fill="#e6f1e9" stroke={C.line} strokeWidth={1.2} />
      <circle cx={88} cy={66} r={1.6} fill={C.gold} />
      <Stander x={52} y={100} top={C.green} hair="cap" arms="forward" />
      {/* parcel */}
      <rect x={66} y={58} width={16} height={12} rx={1.5} fill={C.gold} />
      <path d="M66 63 L82 63 M74 58 L74 70" stroke="#b7881c" strokeWidth={1} />
      <Stander x={98} y={100} top={C.coat} bottom={C.green} hair="long" arms="forward" flip />
      <Plant x={22} y={100} s={1.1} />
      <Plant x={138} y={100} s={1.2} />
    </>
  );
}

export function TeleConsultArt() {
  return (
    <>
      <Floor />
      {/* big phone with doctor */}
      <rect x={18} y={16} width={40} height={78} rx={7} fill={C.ink} />
      <rect x={21} y={22} width={34} height={66} rx={4} fill="#e7f3ea" />
      <circle cx={38} cy={42} r={6} fill={C.skin} />
      <path d="M31.5 40 Q32 33 38 33 Q44 33 44.5 40 Q41 37 38 37 Q34 37 31.5 40 Z" fill={C.hair} />
      <path d="M28 66 Q28 52 38 52 Q48 52 48 66 Z" fill={C.coat} stroke={C.line} strokeWidth={0.6} />
      <path d="M35.5 52 L38 57 L40.5 52" fill={C.green} />
      <rect x={30} y={72} width={16} height={4} rx={2} fill={C.green} />
      {/* chat bubble */}
      <rect x={64} y={18} width={24} height={16} rx={8} fill={C.white} stroke={C.line} />
      <path d="M76 30 C70 25 71 21 74 21 C75.5 21 76 22.5 76 22.5 C76 22.5 76.5 21 78 21 C81 21 82 25 76 30 Z" fill={C.gold} />
      {/* side table */}
      <rect x={78} y={74} width={20} height={3} rx={1.5} fill={C.gold} />
      <rect x={87} y={77} width={2.5} height={23} fill={C.gold} />
      <rect x={84} y={66} width={7} height={8} rx={1.5} fill={C.white} stroke={C.line} />
      {/* armchair */}
      <rect x={106} y={60} width={44} height={22} rx={9} fill={C.leaf} />
      <rect x={104} y={76} width={48} height={12} rx={6} fill={C.green} />
      <rect x={110} y={88} width={3} height={12} fill={C.greenDark} />
      <rect x={143} y={88} width={3} height={12} fill={C.greenDark} />
      <Sitter x={130} y={78} top={C.gold} bottom={C.greenDark} hair="short" hand="phone" flip skin={C.skin2} />
    </>
  );
}

export function LabTestArt() {
  return (
    <>
      <Floor />
      {/* bench */}
      <rect x={60} y={70} width={88} height={5} rx={2.5} fill={C.green} />
      <rect x={66} y={75} width={3} height={25} fill={C.greenDark} />
      <rect x={139} y={75} width={3} height={25} fill={C.greenDark} />
      {/* tube rack */}
      <rect x={70} y={62} width={30} height={8} rx={1.5} fill={C.gold} />
      {[75, 83, 91].map((x, i) => (
        <g key={x}>
          <rect x={x} y={44} width={5} height={22} rx={2.5} fill={C.white} stroke={C.line} />
          <rect x={x + 0.8} y={54 - i * 3} width={3.4} height={11 + i * 3} rx={1.7} fill={i === 1 ? C.leaf : C.blood} />
        </g>
      ))}
      {/* microscope */}
      <rect x={116} y={66} width={20} height={4} rx={2} fill={C.ink} />
      <path d="M128 66 L128 52 L122 44" stroke={C.ink} strokeWidth={4} strokeLinecap="round" fill="none" />
      <rect x={118} y={38} width={6} height={10} rx={2} transform="rotate(-35 121 43)" fill={C.greenDark} />
      <rect x={119} y={58} width={10} height={2.5} rx={1} fill={C.gold} />
      <Stander x={40} y={100} top={C.green} hair="bun" coat arms="forward" />
      {/* flask in hand */}
      <path d="M57 52 L57 58 L53 66 L65 66 L61 58 L61 52 Z" fill="#e7f3ea" stroke={C.line} />
      <path d="M54.5 63 L63.5 63 L65 66 L53 66 Z" fill={C.leaf} />
    </>
  );
}

export function DoctorConsultArt() {
  return (
    <>
      <Floor />
      {/* window */}
      <rect x={66} y={14} width={30} height={26} rx={2} fill="#e7f3ea" stroke={C.line} />
      <path d="M81 14 L81 40 M66 27 L96 27" stroke={C.line} />
      {/* doctor (left, seated) */}
      <rect x={24} y={62} width={4} height={26} rx={2} fill={C.greenDark} />
      <Sitter x={36} y={80} top={C.green} hair="short" coat hand="forward" skin={C.skin2} />
      {/* desk */}
      <rect x={52} y={72} width={56} height={5} rx={2.5} fill={C.gold} />
      <rect x={56} y={77} width={3} height={23} fill={C.gold} />
      <rect x={101} y={77} width={3} height={23} fill={C.gold} />
      <rect x={70} y={66} width={16} height={6} rx={1} fill={C.white} stroke={C.line} />
      <rect x={92} y={60} width={6} height={12} rx={1.5} fill={C.leaf} />
      {/* patient (right, seated, facing left) */}
      <rect x={128} y={80} width={18} height={4} rx={2} fill={C.greenDark} />
      <rect x={136} y={84} width={3} height={16} fill={C.greenDark} />
      <Sitter x={130} y={80} top={C.gold} bottom={C.ink} hair="long" hand="lap" flip />
      <Plant x={152} y={100} s={0.8} />
    </>
  );
}

export function HospicashArt() {
  return (
    <>
      <Floor />
      {/* IV stand */}
      <rect x={28} y={30} width={2} height={70} fill="#9aa8a0" />
      <rect x={22} y={30} width={14} height={2} rx={1} fill="#9aa8a0" />
      <rect x={30} y={33} width={8} height={12} rx={2} fill="#e7f3ea" stroke={C.line} />
      <path d="M34 45 Q36 60 48 64" stroke={C.line} fill="none" />
      {/* bed */}
      <rect x={40} y={70} width={76} height={8} rx={3} fill={C.green} />
      <rect x={40} y={56} width={5} height={44} rx={2} fill={C.greenDark} />
      <rect x={112} y={62} width={4} height={38} rx={2} fill={C.greenDark} />
      <rect x={46} y={62} width={18} height={9} rx={4} fill={C.white} stroke={C.line} />
      <circle cx={56} cy={59} r={6} fill={C.skin} />
      <path d="M50 58 Q50 52 56 52 Q62 52 62 57 Q58 55 55 55.5 Q52 56 50 58 Z" fill={C.hair} />
      <path d="M60 62 Q80 56 112 63 L112 71 L60 71 Z" fill={C.leafLight} />
      {/* coins */}
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={138} cy={96 - i * 5} rx={11} ry={3.6} fill={i === 3 ? C.goldLight : C.gold} stroke="#b7881c" strokeWidth={0.8} />
      ))}
      <circle cx={138} cy={66} r={10} fill={C.gold} stroke="#b7881c" />
      <text x={138} y={70.5} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.greenDark}>
        ₹
      </text>
    </>
  );
}

export function AccidentCoverArt() {
  return (
    <>
      <Floor />
      {/* shield */}
      <path d="M92 16 L122 26 L122 52 Q122 76 92 90 Q62 76 62 52 L62 26 Z" fill={C.green} />
      <path d="M92 22 L116 30 L116 52 Q116 71 92 83 Z" fill={C.greenDark} opacity={0.35} />
      <rect x={88} y={36} width={8} height={26} rx={1.5} fill={C.white} />
      <rect x={79} y={45} width={26} height={8} rx={1.5} fill={C.white} />
      <path d="M62 26 L92 16 L122 26" stroke={C.gold} strokeWidth={2.5} fill="none" strokeLinejoin="round" />
      {/* sparkles */}
      <path d="M134 30 L136 36 L142 38 L136 40 L134 46 L132 40 L126 38 L132 36 Z" fill={C.gold} />
      <path d="M50 20 L51 23 L54 24 L51 25 L50 28 L49 25 L46 24 L49 23 Z" fill={C.leaf} />
      <Stander x={34} y={100} top={C.gold} bottom={C.greenDark} hair="short" skin={C.skin2} />
      <Stander x={140} y={100} top={C.leaf} hair="long" flip />
    </>
  );
}

export function CertificateArt() {
  return (
    <>
      <Floor />
      {/* framed certificate */}
      <rect x={44} y={14} width={72} height={56} rx={3} fill={C.gold} />
      <rect x={48} y={18} width={64} height={48} rx={2} fill="#fffdf6" />
      <rect x={60} y={26} width={40} height={4} rx={2} fill={C.green} />
      <rect x={56} y={35} width={48} height={2.5} rx={1.25} fill={C.line} />
      <rect x={62} y={41} width={36} height={2.5} rx={1.25} fill={C.line} />
      <rect x={56} y={56} width={18} height={2} rx={1} fill={C.line} />
      <rect x={86} y={56} width={18} height={2} rx={1} fill={C.line} />
      {/* seal with ribbons */}
      <path d="M76 60 L72 74 L78 70 L80 76 L82 62 Z" fill={C.green} />
      <path d="M84 60 L88 74 L82 70 L80 76 L78 62 Z" fill={C.greenDark} />
      <circle cx={80} cy={56} r={8} fill={C.gold} stroke="#b7881c" />
      <path d="M76.5 56 L79 58.5 L83.5 53.5" stroke={C.white} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Stander x={30} y={100} top={C.green} hair="short" coat arms="down" skin={C.skin2} />
      <Stander x={132} y={100} top={C.gold} bottom={C.greenDark} hair="bun" flip />
      <Plant x={150} y={100} s={0.8} />
    </>
  );
}

export function SupportTeamArt() {
  return (
    <>
      <Floor />
      {/* desk with laptop */}
      <rect x={26} y={72} width={108} height={5} rx={2.5} fill={C.gold} />
      <rect x={32} y={77} width={3} height={23} fill={C.gold} />
      <rect x={125} y={77} width={3} height={23} fill={C.gold} />
      <rect x={68} y={52} width={30} height={20} rx={2} fill={C.ink} />
      <rect x={70.5} y={54.5} width={25} height={15} rx={1} fill="#e7f3ea" />
      <path d="M78 62 C74 58.5 74.5 56 77 56 C78 56 78.5 57 78.5 57 C78.5 57 79 56 80 56 C82.5 56 83 58.5 78.5 62 Z" fill={C.green} />
      <rect x={86} y={58} width={7} height={2} rx={1} fill={C.line} />
      <rect x={86} y={62} width={5} height={2} rx={1} fill={C.line} />
      {/* two agents with headsets */}
      <Sitter x={46} y={72} top={C.green} hair="bun" hand="forward" />
      <path d="M39.5 40 Q39.5 30 46.5 30 Q53.5 30 53.5 40" stroke={C.ink} strokeWidth={1.8} fill="none" />
      <circle cx={41} cy={44} r={1.6} fill={C.gold} />
      <Sitter x={116} y={72} top={C.leaf} hair="short" hand="forward" flip skin={C.skin2} />
      <path d="M108.5 40 Q108.5 30 115.5 30 Q122.5 30 122.5 40" stroke={C.ink} strokeWidth={1.8} fill="none" />
      <circle cx={121} cy={44} r={1.6} fill={C.gold} />
      {/* chat bubbles */}
      <rect x={58} y={20} width={22} height={14} rx={7} fill={C.white} stroke={C.line} />
      <circle cx={64} cy={27} r={1.5} fill={C.green} />
      <circle cx={69} cy={27} r={1.5} fill={C.green} />
      <circle cx={74} cy={27} r={1.5} fill={C.green} />
      <rect x={84} y={14} width={22} height={14} rx={7} fill={C.gold} />
      <path d="M90 21 L94 24 L100 18" stroke={C.white} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** FAQ: a visitor with a question, answered on a big phone screen. */
export function FaqArt() {
  return (
    <>
      <Floor />
      <Plant x={18} y={100} s={0.8} />
      {/* big phone with the answer */}
      <rect x={84} y={14} width={48} height={86} rx={8} fill={C.ink} />
      <rect x={87.5} y={20} width={41} height={74} rx={4} fill="#f3f8f4" />
      <rect x={102} y={16} width={12} height={2} rx={1} fill="#3a4a42" />
      {/* question bubble on screen */}
      <rect x={92} y={26} width={26} height={11} rx={5.5} fill={C.line} />
      <rect x={96} y={30.5} width={14} height={2} rx={1} fill={C.white} />
      {/* answer bubble */}
      <rect x={98} y={42} width={27} height={20} rx={6} fill={C.green} />
      <rect x={102} y={47} width={17} height={2} rx={1} fill={C.leafLight} />
      <rect x={102} y={51.5} width={12} height={2} rx={1} fill={C.leafLight} />
      <rect x={102} y={56} width={15} height={2} rx={1} fill={C.leafLight} />
      {/* tick */}
      <circle cx={108} cy={76} r={8} fill={C.gold} />
      <path d="M104 76 L107 79 L112.5 73" stroke={C.white} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* visitor pointing at the phone */}
      <Stander x={60} y={100} top={C.leaf} hair="long" arms="forward" />
      {/* thought bubble with "?" */}
      <circle cx={46} cy={36} r={1.6} fill={C.white} stroke={C.line} />
      <circle cx={42} cy={30} r={2.6} fill={C.white} stroke={C.line} />
      <circle cx={34} cy={18} r={11} fill={C.gold} />
      <text x={34} y={23} textAnchor="middle" fontSize={15} fontWeight={900} fill={C.white}>
        ?
      </text>
      {/* idea bulb */}
      <g transform="translate(144 22)">
        <circle cx={0} cy={0} r={6} fill={C.goldLight} />
        <rect x={-2.5} y={5} width={5} height={4} rx={1} fill={C.green} />
        <path d="M0 -10 V-13 M8 -7 L10 -9 M-8 -7 L-10 -9" stroke={C.gold} strokeWidth={1.6} strokeLinecap="round" />
      </g>
    </>
  );
}
