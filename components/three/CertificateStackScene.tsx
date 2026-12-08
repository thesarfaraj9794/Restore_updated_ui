"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { ServiceObject } from "./ServiceIcons3D";

export type Doc = { src: string; w: number; h: number };

/** Where each sheet settles: x, y, z, rotY, rotZ, height (world units). */
const SLOTS: [number, number, number, number, number, number][] = [
  [-1.75, 0.35, -0.6, 0.42, 0.05, 3.3],
  [1.75, 0.25, -0.6, -0.42, -0.05, 3.3],
  [0, -0.35, 0.45, 0, 0, 2.55],
];

const ease = (p: number) => 1 - Math.pow(1 - p, 4);

function Sheet({ doc, slot, index, reduced }: { doc: Doc; slot: (typeof SLOTS)[number]; index: number; reduced: boolean }) {
  const tex = useTexture(doc.src, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
  });
  const g = useRef<THREE.Group>(null);
  const age = useRef(0);
  const [x, y, z, ry, rz, h] = slot;
  const w = (h * doc.w) / doc.h;

  useFrame((state, dt) => {
    if (!g.current) return;
    if (!reduced) age.current += Math.min(dt, 0.05);
    const p = reduced ? 1 : ease(THREE.MathUtils.clamp((age.current - 0.2 - index * 0.18) / 1.3, 0, 1));
    const t = reduced ? 0 : state.clock.elapsedTime;
    // deal out from a stack in the centre to the fanned slot
    g.current.position.set(x * p, y * p - (1 - p) * 1.5 + Math.sin(t * 0.9 + index * 1.7) * 0.08, z * p - (1 - p) * 2);
    g.current.rotation.set(Math.sin(t * 0.6 + index) * 0.04, ry * p + (1 - p) * 0.6, rz * p - (1 - p) * 0.3);
    g.current.scale.setScalar(0.6 + 0.4 * p);
  });

  return (
    <group ref={g}>
      {/* card backing gives the sheet a little thickness and a white border */}
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[w + 0.14, h + 0.14, 0.05]} />
        <meshStandardMaterial color="#ffffff" roughness={0.55} />
      </mesh>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={tex} roughness={0.75} />
      </mesh>
    </group>
  );
}

function Medal({ reduced }: { reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  const age = useRef(0);
  useFrame((state, dt) => {
    if (!g.current) return;
    if (!reduced) age.current += Math.min(dt, 0.05);
    const p = reduced ? 1 : ease(THREE.MathUtils.clamp((age.current - 0.9) / 1, 0, 1));
    const t = reduced ? 0 : state.clock.elapsedTime;
    g.current.scale.setScalar(0.95 * Math.max(p, 0.001));
    g.current.position.set(1.85, -1.55 + Math.sin(t * 1.2) * 0.1, 1.4);
    g.current.rotation.y = (1 - p) * Math.PI * 2 + Math.sin(t * 0.8) * 0.45;
  });
  return (
    <group ref={g} scale={0.001}>
      <ServiceObject model="medal" />
    </group>
  );
}

function Rig({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!g.current || reduced) return;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, state.pointer.x * 0.22, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -state.pointer.y * 0.12, 3, dt);
  });
  return <group ref={g}>{children}</group>;
}

/** Floor glow under the stack. */
function Glow() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d")!;
    const grd = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(23,102,61,0.35)");
    grd.addColorStop(1, "rgba(23,102,61,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <mesh position={[0, -2.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[8, 3]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}

export default function CertificateStackScene({ docs, active, reduced }: { docs: Doc[]; active: boolean; reduced: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ fov: 32, position: [0, 0.2, 10] }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <hemisphereLight args={["#ffffff", "#d7e8dd", 1.6]} />
      <directionalLight position={[3, 4, 6]} intensity={1.8} />
      <directionalLight position={[-4, 1, 3]} intensity={0.6} color="#fff2d6" />
      <Suspense fallback={null}>
        <Rig reduced={reduced}>
          {docs.slice(0, 3).map((d, i) => (
            <Sheet key={d.src} doc={d} slot={SLOTS[i]} index={i} reduced={reduced} />
          ))}
          <Medal reduced={reduced} />
          <Glow />
        </Rig>
      </Suspense>
    </Canvas>
  );
}
