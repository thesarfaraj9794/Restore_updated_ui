"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { ServiceObject, type ServiceModel } from "./ServiceIcons3D";

/** One floating 3D object. `x`/`y` are fractions of the slide (-0.5…0.5, centre = 0). */
export type SlideObject = { model: ServiceModel; x: number; y: number; size?: number };

function Floater({ item, index, reduced }: { item: SlideObject; index: number; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  const age = useRef(0);
  const { viewport } = useThree();
  const size = item.size ?? 1;

  useFrame((state, dt) => {
    if (!g.current) return;
    g.current.position.x = item.x * viewport.width;
    const baseY = item.y * viewport.height;
    if (reduced) {
      g.current.position.y = baseY;
      g.current.scale.setScalar(size);
      g.current.rotation.set(0, 0, 0);
      return;
    }
    age.current += Math.min(dt, 0.05);
    // staggered pop-in with an overshoot, spinning a full turn as it arrives
    const p = THREE.MathUtils.clamp((age.current - 0.35 - index * 0.18) / 0.9, 0, 1);
    const back = 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2);
    const t = state.clock.elapsedTime + index * 1.3;
    g.current.scale.setScalar(size * Math.max(back, 0));
    g.current.rotation.y = (1 - p) * -Math.PI * 2 + Math.sin(t * 0.8) * 0.5;
    g.current.rotation.x = Math.sin(t * 0.6) * 0.12;
    g.current.rotation.z = Math.sin(t * 0.7) * 0.08;
    g.current.position.y = baseY + Math.sin(t * 1.3) * 0.14 - (1 - p) * 0.8;
  });

  return (
    <group ref={g} scale={0}>
      <ServiceObject model={item.model} />
    </group>
  );
}

export default function SlideObjectsScene({
  items,
  active,
  play,
  reduced,
}: {
  items: SlideObject[];
  active: boolean;
  /** bumps every time the slide becomes active, replaying the entrance */
  play: number;
  reduced: boolean;
}) {
  return (
    <Canvas
      className="!pointer-events-none"
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ fov: 30, position: [0, 0, 12] }}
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
      <group key={play}>
        {items.map((it, i) => (
          <Floater key={it.model} item={it} index={i} reduced={reduced} />
        ))}
      </group>
    </Canvas>
  );
}
