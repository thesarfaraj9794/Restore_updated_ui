"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

export type CardInfo = { label: string; type: string; cover: string; who: string; price: string; featured?: boolean };

const W = 3.4;
const H = 2.14;
const T = 0.05;
const PX = 1024; // texture width
const PY = Math.round((PX * H) / W);

/* ------------------------------------------------------------------ */
/*  Card faces drawn on a 2D canvas (site font, crisp text)             */
/* ------------------------------------------------------------------ */

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((res) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });
}

function tex(c: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function base(dark: boolean) {
  const c = document.createElement("canvas");
  c.width = PX;
  c.height = PY;
  const ctx = c.getContext("2d")!;
  rr(ctx, 0, 0, PX, PY, 56);
  ctx.save();
  ctx.clip();
  const g = ctx.createLinearGradient(0, 0, PX, PY);
  if (dark) {
    g.addColorStop(0, "#1f7a4a");
    g.addColorStop(0.5, "#12552f");
    g.addColorStop(1, "#0a2b19");
  } else {
    g.addColorStop(0, "#f6dc8c");
    g.addColorStop(0.4, "#d9a72e");
    g.addColorStop(0.72, "#b98a17");
    g.addColorStop(1, "#ecc964");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PX, PY);
  // guilloche rings
  ctx.lineWidth = 2;
  ctx.strokeStyle = dark ? "rgba(217,167,46,0.22)" : "rgba(10,43,25,0.13)";
  for (let r = 120; r < 560; r += 38) {
    ctx.beginPath();
    ctx.arc(PX - 40, PY + 40, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // sheen
  const s = ctx.createLinearGradient(0, 0, PX, 0);
  s.addColorStop(0.15, "rgba(255,255,255,0)");
  s.addColorStop(0.35, "rgba(255,255,255,0.10)");
  s.addColorStop(0.55, "rgba(255,255,255,0)");
  ctx.fillStyle = s;
  ctx.fillRect(0, 0, PX, PY);
  return { c, ctx };
}

async function drawFront(p: CardInfo, font: string) {
  const { c, ctx } = base(true); // the plan pages always show the deep-green card
  const ink = "#ffffff";
  const gold = "#e6b745";
  const logo = await loadImage("/media/logo-mark.png");
  if (logo) ctx.drawImage(logo, 64, 56, 54, (54 * logo.height) / logo.width);
  ctx.fillStyle = gold;
  ctx.font = `800 40px ${font}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText("R E S T O R E", 136, 92);
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.font = `600 22px ${font}`;
  ctx.fillText("Health Services", 136, 124);

  // type tag
  ctx.font = `800 22px ${font}`;
  const tag = (p.featured ? "MOST COMPLETE" : p.type.toUpperCase() + " PLAN").split("").join(" ");
  const tw = ctx.measureText(tag).width + 40;
  rr(ctx, PX - 64 - tw, 60, tw, 48, 12);
  ctx.strokeStyle = "rgba(230,183,69,0.7)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = gold;
  ctx.fillText(tag, PX - 64 - tw + 20, 92);

  // chip
  const cg = ctx.createLinearGradient(64, 190, 164, 262);
  cg.addColorStop(0, "#fff4cc");
  cg.addColorStop(1, "#c99520");
  rr(ctx, 64, 180, 110, 82, 14);
  ctx.fillStyle = cg;
  ctx.fill();
  ctx.strokeStyle = "rgba(10,43,25,0.35)";
  ctx.lineWidth = 2;
  for (const y of [207, 235]) {
    ctx.beginPath();
    ctx.moveTo(64, y);
    ctx.lineTo(174, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(119, 180);
  ctx.lineTo(119, 262);
  ctx.stroke();
  // contactless
  ctx.strokeStyle = "rgba(255,255,255,0.6)";
  ctx.lineWidth = 4;
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.arc(200, 221, 14 + k * 12, -0.8, 0.8);
    ctx.stroke();
  }

  // cover
  ctx.textAlign = "right";
  ctx.fillStyle = gold;
  ctx.font = `800 46px ${font}`;
  ctx.fillText(p.cover, PX - 64, 236);
  ctx.textAlign = "left";

  // name
  ctx.fillStyle = ink;
  let size = 84;
  ctx.font = `800 ${size}px ${font}`;
  while (ctx.measureText(p.label).width > PX - 128 && size > 40) {
    size -= 4;
    ctx.font = `800 ${size}px ${font}`;
  }
  ctx.fillText(p.label, 64, 372);
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = `600 30px ${font}`;
  ctx.fillText(p.who, 64, 418);

  // footer
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 478);
  ctx.lineTo(PX - 64, 478);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = `700 20px ${font}`;
  ctx.fillText("A N N U A L   M E M B E R S H I P", 64, 524);
  ctx.fillStyle = gold;
  ctx.font = `800 48px ${font}`;
  ctx.fillText(p.price, 64, 580);
  const pw = ctx.measureText(p.price).width;
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.font = `700 24px ${font}`;
  ctx.fillText("+ GST", 64 + pw + 14, 578);
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = `700 20px ${font}`;
  ctx.fillText("V A L I D I T Y", PX - 64, 524);
  ctx.fillStyle = ink;
  ctx.font = `800 36px ${font}`;
  ctx.fillText("1 Year", PX - 64, 576);
  ctx.restore();
  return tex(c);
}

async function drawBack(font: string) {
  const { c, ctx } = base(true);
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(0, 70, PX, 96);
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  rr(ctx, 64, 210, 560, 70, 10);
  ctx.fill();
  ctx.fillStyle = "#0a2b19";
  ctx.font = `italic 600 30px ${font}`;
  ctx.fillText("Authorised member", 90, 256);
  const logo = await loadImage("/media/logo-mark.png");
  if (logo) {
    const h = 200;
    const w = (logo.width / logo.height) * h;
    ctx.globalAlpha = 0.9;
    ctx.drawImage(logo, PX - 80 - w, 210, w, h);
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = `600 26px ${font}`;
  ["Doctor consultations · Lab test discounts", "Hospicash · Personal accident cover", "24/7 care support"].forEach((l, i) =>
    ctx.fillText(l, 64, 360 + i * 44),
  );
  ctx.fillStyle = "#e6b745";
  ctx.font = `800 34px ${font}`;
  ctx.fillText("R E S T O R E   H E A L T H", 64, 580);
  ctx.restore();
  return tex(c);
}

/* ------------------------------------------------------------------ */
/*  Scene pieces                                                        */
/* ------------------------------------------------------------------ */

function Card({ info, reduced }: { info: CardInfo; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  const [faces, setFaces] = useState<[THREE.Texture, THREE.Texture] | null>(null);
  const age = useRef(0);
  const flip = useRef(0); // number of half turns requested
  const spin = useRef(0);

  useEffect(() => {
    let off = false;
    const font = getComputedStyle(document.body).fontFamily || "sans-serif";
    document.fonts.ready
      .then(() => Promise.all([drawFront(info, font), drawBack(font)]))
      .then(([f, b]) => !off && setFaces([f, b]));
    return () => {
      off = true;
    };
  }, [info]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => (flip.current += 1), 6500);
    return () => window.clearInterval(id);
  }, [reduced]);

  useFrame((state, dt) => {
    if (!g.current || !faces) return;
    const d = Math.min(dt, 0.05);
    age.current += d;
    if (reduced) {
      g.current.rotation.set(-0.12, -0.35, 0.04);
      return;
    }
    // entrance: rise up spinning in, with a little overshoot
    const p = THREE.MathUtils.clamp(age.current / 1.4, 0, 1);
    const e = 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2);
    const t = state.clock.elapsedTime;
    spin.current = THREE.MathUtils.damp(spin.current, flip.current * Math.PI * 2, 2.4, d); // full turn every few seconds
    const px = state.pointer.x;
    const py = state.pointer.y;
    g.current.rotation.y = (1 - e) * Math.PI * 1.5 - 0.32 + spin.current + px * 0.35 + Math.sin(t * 0.5) * 0.08;
    g.current.rotation.x = -0.1 - py * 0.25 + Math.sin(t * 0.7) * 0.04;
    g.current.rotation.z = 0.05 + Math.sin(t * 0.4) * 0.03;
    g.current.position.y = Math.sin(t * 1.1) * 0.08 - (1 - e) * 2.2;
    g.current.scale.setScalar(Math.max(0.001, e));
  });

  if (!faces) return null;
  return (
    <group ref={g} scale={0.001}>
      <RoundedBox args={[W, H, T]} radius={0.024} smoothness={4}>
        <meshStandardMaterial color="#c99520" metalness={0.85} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, 0, T / 2 + 0.002]}>
        <planeGeometry args={[W, H]} />
        <meshPhysicalMaterial map={faces[0]} transparent roughness={0.35} metalness={0.15} clearcoat={1} clearcoatRoughness={0.15} />
      </mesh>
      <mesh position={[0, 0, -T / 2 - 0.002]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[W, H]} />
        <meshPhysicalMaterial map={faces[1]} transparent roughness={0.4} metalness={0.15} clearcoat={1} clearcoatRoughness={0.2} />
      </mesh>
    </group>
  );
}

/** Gold and green sparks drifting up around the card. */
function Sparks({ count = 70, reduced }: { count?: number; reduced: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (k: number) => {
          const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
          return x - Math.floor(x);
        };
        return { x: (r(1) - 0.5) * 8, y: (r(2) - 0.5) * 5, z: (r(3) - 0.5) * 3 - 0.8, s: 0.018 + r(4) * 0.04, v: 0.15 + r(5) * 0.35, ph: r(6) * 6.28 };
      }),
    [count],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colors = useMemo(() => {
    const a = new Float32Array(count * 3);
    const gold = new THREE.Color("#f2c75c");
    const leaf = new THREE.Color("#8fd16a");
    seeds.forEach((_, i) => (i % 3 === 0 ? leaf : gold).toArray(a, i * 3));
    return a;
  }, [count, seeds]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    seeds.forEach((s, i) => {
      const y = ((s.y + t * s.v + 2.5) % 5) - 2.5;
      dummy.position.set(s.x + Math.sin(t * 0.6 + s.ph) * 0.15, y, s.z);
      const fade = 1 - Math.abs(y) / 2.5;
      dummy.scale.setScalar(s.s * (0.4 + fade));
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 10, 10]}>
        <instancedBufferAttribute attach="attributes-color" args={[colors, 3]} />
      </sphereGeometry>
      <meshBasicMaterial vertexColors toneMapped={false} transparent opacity={0.9} />
    </instancedMesh>
  );
}

/** A soft medical cross floating behind the card. */
function Cross({ position, scale, speed, reduced }: { position: [number, number, number]; scale: number; speed: number; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!g.current || reduced) return;
    const t = state.clock.elapsedTime * speed;
    g.current.rotation.set(Math.sin(t) * 0.4, t, Math.cos(t * 0.7) * 0.3);
    g.current.position.y = position[1] + Math.sin(t * 1.3) * 0.15;
  });
  return (
    <group ref={g} position={position} scale={scale}>
      <RoundedBox args={[0.9, 0.3, 0.3]} radius={0.08}>
        <meshStandardMaterial color="#5fa033" metalness={0.2} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[0.3, 0.9, 0.3]} radius={0.08}>
        <meshStandardMaterial color="#5fa033" metalness={0.2} roughness={0.35} />
      </RoundedBox>
    </group>
  );
}

function Orbit({ reduced }: { reduced: boolean }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (reduced) return;
    if (a.current) a.current.rotation.z += dt * 0.15;
    if (b.current) b.current.rotation.z -= dt * 0.1;
  });
  return (
    <group position={[0, 0, -1.2]}>
      <mesh ref={a} rotation={[1.25, 0, 0]}>
        <torusGeometry args={[2.6, 0.012, 8, 160]} />
        <meshBasicMaterial color="#e6b745" transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <mesh ref={b} rotation={[1.1, 0.4, 0]}>
        <torusGeometry args={[3.1, 0.008, 8, 160]} />
        <meshBasicMaterial color="#8fd16a" transparent opacity={0.35} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function PlanCardScene({ info, reduced, active }: { info: CardInfo; reduced: boolean; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ fov: 32, position: [0, 0, 7.4] }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
      }}
      fallback={null}
    >
      <hemisphereLight args={["#ffffff", "#1f4d33", 1.4]} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <pointLight position={[-3, -1, 3]} intensity={6} color="#f2c75c" />
      <Orbit reduced={reduced} />
      <Sparks reduced={reduced} />
      <Cross position={[-2.6, 1.3, -0.8]} scale={0.55} speed={0.6} reduced={reduced} />
      <Cross position={[2.7, -1.35, -0.6]} scale={0.42} speed={0.8} reduced={reduced} />
      <Card info={info} reduced={reduced} />
    </Canvas>
  );
}
