"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { ServiceObject, type ServiceModel } from "./ServiceIcons3D";
import type { PlanVisual } from "./planVisuals";

const RX = 2.65; // ellipse the surrounding objects sit on
const RY = 1.85;

/** Pop-in with a small overshoot, staggered by index. */
const entrance = (age: number, index: number) => {
  const p = THREE.MathUtils.clamp((age - 0.15 - index * 0.12) / 0.8, 0, 1);
  return { p, e: 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2) };
};

function Center({ model, size, reduced }: { model: ServiceModel; size: number; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  const age = useRef(0);
  useFrame((state, dt) => {
    if (!g.current) return;
    if (reduced) {
      g.current.scale.setScalar(size);
      return;
    }
    age.current += Math.min(dt, 0.05);
    const { p, e } = entrance(age.current, 0);
    const t = state.clock.elapsedTime;
    g.current.scale.setScalar(size * Math.max(e, 0.001));
    g.current.position.y = Math.sin(t * 1.1) * 0.12;
    g.current.rotation.y = (1 - p) * Math.PI * 2 + Math.sin(t * 0.6) * 0.35;
    g.current.rotation.x = Math.sin(t * 0.5) * 0.08;
  });
  return (
    <group ref={g} scale={0.001}>
      <ServiceObject model={model} />
    </group>
  );
}

function Satellite({ model, index, count, motion, reduced }: { model: ServiceModel; index: number; count: number; motion: PlanVisual["motion"]; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  const age = useRef(0);
  const base = (index / count) * Math.PI * 2 + Math.PI / 4;
  const size = 0.95 - (count > 5 ? 0.12 : 0) - (index % 2) * 0.08;

  useFrame((state, dt) => {
    if (!g.current) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    if (!reduced) age.current += Math.min(dt, 0.05);
    const { p, e } = reduced ? { p: 1, e: 1 } : entrance(age.current, index + 1);
    // float: stays at its spot; orbit: slowly circles the centre, passing in front and behind
    const a = base + (motion === "orbit" ? t * 0.22 : 0);
    const depth = motion === "orbit" ? Math.sin(a) * 1.2 : (index % 2 ? -0.5 : 0.2);
    g.current.position.set(Math.cos(a) * RX * e, Math.sin(a) * RY * e + Math.sin(t * 1.2 + index) * 0.12, depth);
    g.current.scale.setScalar(size * Math.max(e, 0.001));
    g.current.rotation.y = (1 - p) * Math.PI * 2 + Math.sin(t * 0.7 + index) * 0.5;
    g.current.rotation.z = Math.sin(t * 0.6 + index) * 0.08;
  });

  return (
    <group ref={g} scale={0.001}>
      <ServiceObject model={model} />
    </group>
  );
}

/** Whole group leans a little toward the pointer. */
function Rig({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!g.current || reduced) return;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, state.pointer.x * 0.25, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -state.pointer.y * 0.15, 3, dt);
  });
  return <group ref={g}>{children}</group>;
}

export default function PlanObjectsScene({ visual, reduced, active }: { visual: PlanVisual; reduced: boolean; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ fov: 30, position: [0, 0, 13] }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.15;
      }}
      fallback={null}
    >
      <hemisphereLight args={["#ffffff", "#cfe3d6", 1.5]} />
      <directionalLight position={[3, 4, 6]} intensity={2.4} />
      <directionalLight position={[-4, -1, 3]} intensity={0.7} color="#fff2d6" />
      <Rig reduced={reduced}>
        <Center model={visual.center} size={1.9} reduced={reduced} />
        {visual.around.map((m, i) => (
          <Satellite key={m} model={m} index={i} count={visual.around.length} motion={visual.motion} reduced={reduced} />
        ))}
      </Rig>
    </Canvas>
  );
}
