"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

export type PartnerCard = { name: string; kind: string; logo?: string; color?: string };

const SIZE = 1.9; // square card edge, world units
const GAP = 0.4;
const FLIP_IN = 0.9; // s per card
const STAGGER = 0.16; // s between cards
const HOVER_FLIP = 0.9; // s for the full turn on hover
const SPEED = 0.55; // belt speed, world units per second
const FOV = 28;

/* ------------------------------------------------------------------ */
/*  Card faces — drawn on a 2D canvas so they use the site font         */
/* ------------------------------------------------------------------ */

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function fitText(ctx: CanvasRenderingContext2D, text: string, weight: number, size: number, max: number, font: string) {
  let s = size;
  ctx.font = `${weight} ${s}px ${font}`;
  while (ctx.measureText(text).width > max && s > 30) {
    s -= 3;
    ctx.font = `${weight} ${s}px ${font}`;
  }
}

function toTexture(c: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

async function drawFront(p: PartnerCard, font: string) {
  const N = 768;
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const ctx = c.getContext("2d")!;
  roundRect(ctx, 6, 6, N - 12, N - 12, 84);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#e0e8e2";
  ctx.stroke();

  // logo tile
  const S = 330;
  const lx = (N - S) / 2;
  const ly = 120;
  roundRect(ctx, lx, ly, S, S, 72);
  ctx.fillStyle = p.color ?? "#f5f8f5";
  ctx.fill();
  const img = p.logo ? await loadImage(p.logo) : null;
  if (img) {
    const pad = 40;
    const k = Math.min((S - pad * 2) / img.width, (S - pad * 2) / img.height);
    const iw = img.width * k;
    const ih = img.height * k;
    ctx.drawImage(img, lx + (S - iw) / 2, ly + (S - ih) / 2, iw, ih);
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 170px ${font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(p.name.charAt(0), N / 2, ly + S / 2 + 8);
  }

  // name + kind
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  fitText(ctx, p.name, 800, 70, N - 100, font);
  ctx.fillStyle = "#10241a";
  ctx.fillText(p.name, N / 2, 580);
  ctx.font = `600 42px ${font}`;
  ctx.fillStyle = "#b98a17";
  ctx.fillText(p.kind.toUpperCase(), N / 2, 650);
  return toTexture(c);
}

async function drawBack(font: string) {
  const N = 768;
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const ctx = c.getContext("2d")!;
  roundRect(ctx, 6, 6, N - 12, N - 12, 84);
  const g = ctx.createLinearGradient(0, 0, N, N);
  g.addColorStop(0, "#1f7a4a");
  g.addColorStop(0.55, "#12552f");
  g.addColorStop(1, "#0a2b19");
  ctx.fillStyle = g;
  ctx.fill();
  const logo = await loadImage("/media/logo-mark.png");
  if (logo) {
    const h = 300;
    const w = (logo.width / logo.height) * h;
    ctx.drawImage(logo, (N - w) / 2, 150, w, h);
  }
  ctx.textAlign = "center";
  ctx.fillStyle = "#d9a72e";
  ctx.font = `800 64px ${font}`;
  ctx.fillText("R E S T O R E", N / 2, 560);
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.font = `600 34px ${font}`;
  ctx.fillText("Partner network", N / 2, 620);
  return toTexture(c);
}

/* ------------------------------------------------------------------ */
/*  Layout + motion                                                     */
/* ------------------------------------------------------------------ */

const easeOutBack = (t: number) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);

/** Pointer over the canvas in normalised device coords, written only by the scene's DOM handlers. */
type PointerInput = { x: number; y: number; inside: boolean };

function Cards({ fronts, back, visible, reduced, pointer }: { fronts: THREE.Texture[]; back: THREE.Texture; visible: boolean; reduced: boolean; pointer: React.RefObject<PointerInput> }) {
  const { size, camera } = useThree();
  const start = useRef<number | null>(null); // clock time the entrance began
  const groups = useRef<(THREE.Group | null)[]>([]);
  const hovered = useRef(-1);
  const lastHovered = useRef(-1);
  const hoverFlip = useRef({ index: -1, at: 0 }); // full turn played when a card is hovered
  const offset = useRef(0); // how far the belt has moved left, world units
  const speed = useRef(0);
  const n = fronts.length;
  const spacing = SIZE + GAP;

  // camera distance is set by the canvas height (cards stay the same size on screen);
  // the belt repeats the partners enough times to always overfill the visible width
  const { z, viewW, count } = useMemo(() => {
    const t = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const zz = (SIZE * 1.55) / (2 * t);
    const w = 2 * zz * t * (size.width / size.height);
    const copies = Math.max(1, Math.ceil((w + 2 * spacing) / (n * spacing)));
    return { z: zz, viewW: w, count: n * copies };
  }, [size, n, spacing]);
  const L = count * spacing;

  useEffect(() => {
    camera.position.set(0, 0, z);
    camera.lookAt(0, 0, 0);
  }, [camera, z]);

  useFrame((state, dt) => {
    const now = state.clock.elapsedTime;
    if (visible && start.current === null) start.current = now; // begin the first frame it's on screen
    const t0 = start.current;

    // belt: moves right → left; slows to a stop while a card is hovered
    const target = t0 === null || reduced ? 0 : hovered.current >= 0 ? 0 : SPEED;
    speed.current = THREE.MathUtils.damp(speed.current, target, 3, dt);
    offset.current -= speed.current * dt;

    const rightEdge = viewW / 2 + SIZE / 2; // a card is fully off-screen right of this

    // which card is under the pointer: map the pointer to the z = 0 plane and compare to card centres
    const ptr = pointer.current;
    let under = -1;
    if (ptr.inside) {
      const wx = (ptr.x * viewW) / 2;
      const wy = (ptr.y * viewW * (size.height / size.width)) / 2;
      if (Math.abs(wy) <= SIZE / 2) {
        groups.current.forEach((g, i) => {
          if (g && Math.abs(g.position.x - wx) <= SIZE / 2) under = i;
        });
      }
    }
    hovered.current = under;

    // a newly hovered card does one full turn (Restore side and back again)
    if (hovered.current !== lastHovered.current) {
      if (hovered.current >= 0 && !reduced) hoverFlip.current = { index: hovered.current, at: now };
      lastHovered.current = hovered.current;
    }
    groups.current.forEach((g, i) => {
      if (!g) return;
      // wrap each card around the belt; it re-enters from the right edge
      const x = ((((i * spacing + offset.current) % L) + L) % L) - L / 2 + spacing / 2;
      const fromRight = (rightEdge - x) / spacing; // 0 at the right edge, grows to the left

      // flip 1 — entrance: cards turn over right → left, one after another
      const pTime = t0 === null ? 0 : reduced ? 1 : THREE.MathUtils.clamp((now - t0 - fromRight * STAGGER) / FLIP_IN, 0, 1);
      // flip 2 — every card turns over again as it comes back in from the right edge
      const pEdge = reduced ? 1 : THREE.MathUtils.clamp((fromRight - 0.35) / 2.4, 0, 1);
      const p = Math.min(pTime, pEdge);

      const hov = hovered.current === i ? 1 : 0;
      g.position.x = x;
      g.position.y = THREE.MathUtils.damp(g.position.y, hov * 0.12, 8, dt);
      g.position.z = THREE.MathUtils.damp(g.position.z, Math.sin(p * Math.PI) * 0.45 + hov * 0.35, 10, dt);
      let rotY = -Math.PI * (1 - easeOutBack(p)); // turns right → left
      if (hoverFlip.current.index === i) {
        const q = THREE.MathUtils.clamp((now - hoverFlip.current.at) / HOVER_FLIP, 0, 1);
        rotY -= Math.PI * 2 * (0.5 - 0.5 * Math.cos(q * Math.PI)); // eased full turn, same direction
      }
      g.rotation.y = rotY;
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, hov ? -pointer.current.y * 0.25 : 0, 8, dt);
      g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, 1 + hov * 0.06, 8, dt));
    });
  });

  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <group
          key={i}
          ref={(g) => {
            groups.current[i] = g;
          }}
        >
          <mesh>
            <planeGeometry args={[SIZE, SIZE]} />
            <meshBasicMaterial map={fronts[i % n]} transparent toneMapped={false} />
          </mesh>
          <mesh rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[SIZE, SIZE]} />
            <meshBasicMaterial map={back} transparent toneMapped={false} />
          </mesh>
        </group>
      ))}
    </>
  );
}

export default function PartnerFlipScene({ partners, visible, reduced }: { partners: PartnerCard[]; visible: boolean; reduced: boolean }) {
  const [tex, setTex] = useState<{ fronts: THREE.Texture[]; back: THREE.Texture } | null>(null);
  const pointer = useRef<PointerInput>({ x: 0, y: 0, inside: false });

  useEffect(() => {
    let alive = true;
    const font = getComputedStyle(document.body).fontFamily || "sans-serif";
    document.fonts.ready
      .then(() => Promise.all([Promise.all(partners.map((p) => drawFront(p, font))), drawBack(font)]))
      .then(([fronts, back]) => alive && setTex({ fronts, back }));
    return () => {
      alive = false;
    };
  }, [partners]);

  if (!tex) return null;

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -(((e.clientY - r.top) / r.height) * 2 - 1), inside: true };
  };

  return (
    <div className="h-full w-full" onPointerMove={track} onPointerEnter={track} onPointerLeave={() => (pointer.current = { ...pointer.current, inside: false })}>
    <Canvas camera={{ fov: FOV, position: [0, 0, 8] }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <Cards fronts={tex.fronts} back={tex.back} visible={visible} reduced={reduced} pointer={pointer} />
    </Canvas>
    </div>
  );
}
