"use client";

import { Canvas, createPortal, useFrame } from "@react-three/fiber";
import { Center } from "@react-three/drei";
import { Fragment, useMemo, useRef } from "react";
import * as THREE from "three";

export type ServiceModel =
  | "tube"
  | "stethoscope"
  | "capsule"
  | "coins"
  | "shield"
  | "heart"
  | "medal"
  | "headset"
  | "lock";

const C = {
  green: "#17663d",
  greenLight: "#2f8f5b",
  gold: "#d9a72e",
  red: "#d8423f",
  rose: "#e04a5a",
  white: "#f4f6f2",
  steel: "#b9c2c8",
  dark: "#1d2b24",
};

/* ------------------------------------------------------------------ */
/*  Small materials helper                                             */
/* ------------------------------------------------------------------ */

function Mat({ color, metal = 0, rough = 0.35, opacity }: { color: string; metal?: number; rough?: number; opacity?: number }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={metal}
      roughness={rough}
      transparent={opacity !== undefined}
      opacity={opacity ?? 1}
      depthWrite={opacity === undefined}
    />
  );
}

function extrude(shape: THREE.Shape, depth = 0.22, bevel = 0.06) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 28,
  });
  g.center();
  return g;
}

/* ------------------------------------------------------------------ */
/*  Models — built from primitives, no external assets                 */
/* ------------------------------------------------------------------ */

function TestTube() {
  return (
    <group rotation={[0, 0, -0.38]}>
      {/* glass */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 1.5, 32, 1, true]} />
        <Mat color="#dff3ea" rough={0.05} opacity={0.35} />
      </mesh>
      <mesh position={[0, -0.65, 0]}>
        <sphereGeometry args={[0.3, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <Mat color="#dff3ea" rough={0.05} opacity={0.35} />
      </mesh>
      {/* sample */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.7, 32]} />
        <Mat color={C.red} rough={0.25} />
      </mesh>
      <mesh position={[0, -0.65, 0]}>
        <sphereGeometry args={[0.25, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <Mat color={C.red} rough={0.25} />
      </mesh>
      {/* cap */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.24, 32]} />
        <Mat color={C.green} rough={0.4} />
      </mesh>
    </group>
  );
}

function Stethoscope() {
  return (
    <group position={[0, 0.05, 0]}>
      {/* ear tubes */}
      <mesh position={[0, 0.35, 0]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.5, 0.06, 16, 48, Math.PI]} />
        <Mat color={C.steel} metal={0.8} rough={0.25} />
      </mesh>
      <mesh position={[-0.5, 0.62, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <Mat color={C.dark} />
      </mesh>
      <mesh position={[0.5, 0.62, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <Mat color={C.dark} />
      </mesh>
      <mesh position={[-0.5, 0.48, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.28, 16]} />
        <Mat color={C.steel} metal={0.8} rough={0.25} />
      </mesh>
      <mesh position={[0.5, 0.48, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.28, 16]} />
        <Mat color={C.steel} metal={0.8} rough={0.25} />
      </mesh>
      {/* tubing */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 0.62, 16]} />
        <Mat color={C.green} rough={0.5} />
      </mesh>
      {/* chest piece */}
      <mesh position={[0, -0.6, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.14, 40]} />
        <Mat color={C.steel} metal={0.9} rough={0.2} />
      </mesh>
      <mesh position={[0, -0.6, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 40]} />
        <Mat color={C.gold} metal={0.6} rough={0.3} />
      </mesh>
    </group>
  );
}

function Capsule() {
  const half = useMemo(() => new THREE.SphereGeometry(0.34, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), []);
  return (
    <group rotation={[0.2, 0, Math.PI / 4]}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.6, 32]} />
        <Mat color={C.green} rough={0.2} />
      </mesh>
      <mesh position={[0, 0.6, 0]} geometry={half}>
        <Mat color={C.green} rough={0.2} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.6, 32]} />
        <Mat color={C.white} rough={0.2} />
      </mesh>
      <mesh position={[0, -0.6, 0]} rotation={[Math.PI, 0, 0]} geometry={half}>
        <Mat color={C.white} rough={0.2} />
      </mesh>
    </group>
  );
}

function Coins() {
  const coin = (y: number, x = 0, key?: number) => (
    <group key={key} position={[x, y, 0]}>
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 0.14, 48]} />
        <Mat color={C.gold} metal={0.85} rough={0.28} />
      </mesh>
      <mesh position={[0, 0.071, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.005, 48]} />
        <Mat color="#c99520" metal={0.9} rough={0.35} />
      </mesh>
    </group>
  );
  return (
    <group rotation={[0.35, 0, 0]} position={[0, -0.15, 0]}>
      {[0, 1, 2, 3].map((i) => coin(-0.35 + i * 0.16, i % 2 ? 0.03 : -0.02, i))}
      {/* a standing coin in front */}
      <group position={[0.45, 0.25, 0.35]} rotation={[Math.PI / 2, 0, 0.3]}>
        {coin(0)}
      </group>
    </group>
  );
}

function Shield() {
  const { shield, cross } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.8);
    s.bezierCurveTo(0.3, 0.68, 0.5, 0.65, 0.65, 0.62);
    s.lineTo(0.65, 0.05);
    s.bezierCurveTo(0.62, -0.42, 0.3, -0.68, 0, -0.85);
    s.bezierCurveTo(-0.3, -0.68, -0.62, -0.42, -0.65, 0.05);
    s.lineTo(-0.65, 0.62);
    s.bezierCurveTo(-0.5, 0.65, -0.3, 0.68, 0, 0.8);
    const c = new THREE.Shape();
    const a = 0.1, b = 0.3;
    c.moveTo(-a, b); c.lineTo(a, b); c.lineTo(a, a); c.lineTo(b, a); c.lineTo(b, -a);
    c.lineTo(a, -a); c.lineTo(a, -b); c.lineTo(-a, -b); c.lineTo(-a, -a); c.lineTo(-b, -a);
    c.lineTo(-b, a); c.lineTo(-a, a); c.lineTo(-a, b);
    return { shield: extrude(s, 0.18, 0.07), cross: extrude(c, 0.08, 0.03) };
  }, []);
  return (
    <group>
      <mesh geometry={shield}>
        <Mat color={C.green} rough={0.3} metal={0.1} />
      </mesh>
      <mesh geometry={cross} position={[0, 0.02, 0.2]}>
        <Mat color={C.white} rough={0.3} />
      </mesh>
    </group>
  );
}

function Heart() {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.7);
    s.bezierCurveTo(-0.15, -0.55, -0.8, -0.15, -0.8, 0.25);
    s.bezierCurveTo(-0.8, 0.6, -0.5, 0.78, -0.3, 0.78);
    s.bezierCurveTo(-0.12, 0.78, 0, 0.65, 0, 0.5);
    s.bezierCurveTo(0, 0.65, 0.12, 0.78, 0.3, 0.78);
    s.bezierCurveTo(0.5, 0.78, 0.8, 0.6, 0.8, 0.25);
    s.bezierCurveTo(0.8, -0.15, 0.15, -0.55, 0, -0.7);
    return extrude(s, 0.26, 0.1);
  }, []);
  return (
    <mesh geometry={geo}>
      <Mat color={C.rose} rough={0.25} metal={0.05} />
    </mesh>
  );
}

function Medal() {
  const star = useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.11 : 0.25;
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      const p: [number, number] = [Math.cos(a) * r, Math.sin(a) * r];
      if (i === 0) s.moveTo(...p);
      else s.lineTo(...p);
    }
    return extrude(s, 0.04, 0.02);
  }, []);
  return (
    <group position={[0, -0.05, 0]}>
      {/* ribbon */}
      <mesh position={[-0.2, 0.55, -0.05]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.28, 0.75, 0.04]} />
        <Mat color={C.green} rough={0.6} />
      </mesh>
      <mesh position={[0.2, 0.55, -0.06]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.28, 0.75, 0.04]} />
        <Mat color={C.greenLight} rough={0.6} />
      </mesh>
      {/* disc */}
      <mesh position={[0, -0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.12, 48]} />
        <Mat color={C.gold} metal={0.85} rough={0.25} />
      </mesh>
      <mesh position={[0, -0.15, 0.06]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.4, 0.025, 12, 48]} />
        <Mat color="#c99520" metal={0.9} rough={0.3} />
      </mesh>
      <mesh geometry={star} position={[0, -0.15, 0.09]}>
        <Mat color="#f1d27a" metal={0.7} rough={0.25} />
      </mesh>
    </group>
  );
}

function Headset() {
  return (
    <group position={[0, -0.05, 0]}>
      <mesh position={[0, 0.05, 0]}>
        <torusGeometry args={[0.6, 0.07, 16, 48, Math.PI]} />
        <Mat color={C.dark} rough={0.45} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[0.6 * side, -0.05, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.24, 0.24, 0.2, 32]} />
            <Mat color={C.green} rough={0.35} />
          </mesh>
          <mesh position={[-0.11 * side, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.04, 32]} />
            <Mat color={C.dark} rough={0.8} />
          </mesh>
        </group>
      ))}
      {/* mic boom */}
      <mesh position={[0.4, -0.35, 0.18]} rotation={[0.3, 0, -0.9]}>
        <cylinderGeometry args={[0.03, 0.03, 0.55, 12]} />
        <Mat color={C.dark} rough={0.45} />
      </mesh>
      <mesh position={[0.2, -0.52, 0.26]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <Mat color={C.gold} metal={0.5} rough={0.35} />
      </mesh>
    </group>
  );
}

function Lock() {
  const body = useMemo(() => {
    const s = new THREE.Shape();
    const w = 0.55, h = 0.42, r = 0.12;
    s.moveTo(-w + r, -h);
    s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r);
    s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h);
    s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r);
    s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
    return extrude(s, 0.3, 0.07);
  }, []);
  return (
    <group position={[0, -0.12, 0]}>
      {/* shackle */}
      <mesh position={[0, 0.42, 0]}>
        <torusGeometry args={[0.33, 0.075, 16, 40, Math.PI]} />
        <Mat color={C.gold} metal={0.85} rough={0.22} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[0.33 * side, 0.32, 0]}>
          <cylinderGeometry args={[0.075, 0.075, 0.22, 20]} />
          <Mat color={C.gold} metal={0.85} rough={0.22} />
        </mesh>
      ))}
      {/* body */}
      <mesh geometry={body} position={[0, -0.12, 0]}>
        <Mat color={C.green} rough={0.3} metal={0.1} />
      </mesh>
      {/* keyhole */}
      <mesh position={[0, -0.05, 0.23]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.04, 24]} />
        <Mat color={C.gold} metal={0.7} rough={0.3} />
      </mesh>
      <mesh position={[0, -0.2, 0.23]}>
        <boxGeometry args={[0.07, 0.2, 0.04]} />
        <Mat color={C.gold} metal={0.7} rough={0.3} />
      </mesh>
    </group>
  );
}

const MODELS: Record<ServiceModel, () => React.JSX.Element> = {
  tube: TestTube,
  stethoscope: Stethoscope,
  capsule: Capsule,
  coins: Coins,
  shield: Shield,
  heart: Heart,
  medal: Medal,
  headset: Headset,
  lock: Lock,
};

export function ServiceObject({ model }: { model: ServiceModel }) {
  const Model = MODELS[model];
  return <Center><Model /></Center>;
}

/* ------------------------------------------------------------------ */
/*  Motion                                                             */
/* ------------------------------------------------------------------ */

function Spinner({
  index,
  hovered,
  reduced,
  children,
}: {
  index: number;
  hovered: React.RefObject<number>;
  reduced: boolean;
  children: React.ReactNode;
}) {
  const g = useRef<THREE.Group>(null);
  const age = useRef(0);
  const wasOn = useRef(false);

  // Only drawn while its tile is hovered (see IconViews): each hover pops the
  // model in with a full spin, then it keeps swaying and bobbing.
  useFrame((state, dt) => {
    if (!g.current) return;
    const on = hovered.current === index;
    if (on && !wasOn.current) age.current = 0;
    wasOn.current = on;
    if (!on) return;
    if (reduced) {
      g.current.rotation.set(0, 0, 0);
      g.current.position.y = 0;
      g.current.scale.setScalar(1);
      return;
    }
    age.current += Math.min(dt, 0.05);
    const p = THREE.MathUtils.clamp(age.current / 0.55, 0, 1);
    // ease-out-back so it overshoots slightly as it lands
    const pop = 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2);
    const t = state.clock.elapsedTime;
    g.current.rotation.y = (1 - p) * -Math.PI * 2 + Math.sin(t * 2) * 0.35;
    g.current.rotation.x = Math.sin(t * 1.4) * 0.08;
    g.current.rotation.z = 0;
    g.current.position.y = Math.sin(t * 3) * 0.08 + 0.06;
    g.current.scale.setScalar(Math.max(pop, 0) * 1.08);
  });

  return <group ref={g}>{children}</group>;
}

function Lights() {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#cfe3d6", 1.4]} />
      <directionalLight position={[2.5, 3, 4]} intensity={2.2} />
      <directionalLight position={[-3, -1, 2]} intensity={0.6} color="#fff2d6" />
    </>
  );
}

function IconViews({ slots, models, hovered, reduced }: {
  slots: React.RefObject<HTMLElement | null>[];
  models: ServiceModel[];
  hovered: React.RefObject<number>;
  reduced: boolean;
}) {
  const views = useMemo(() => models.map((model) => {
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.z = 4.6;
    return { model, camera, scene: new THREE.Scene() };
  }), [models]);

  useFrame(({ gl }) => {
    // Measure both layers in the same frame so scrolling and card transforms
    // cannot shift the models out of their reserved icon slots.
    const canvas = gl.domElement.getBoundingClientRect();
    const autoClear = gl.autoClear;
    gl.autoClear = false;
    gl.setScissorTest(false);
    // Three only sets a transparent clear colour once it renders a scene; until a
    // tile is hovered nothing renders, so set it explicitly or the canvas clears to black.
    gl.setClearColor(0x000000, 0);
    gl.clear(true, true, true);
    gl.setScissorTest(true);

    views.forEach(({ scene, camera }, index) => {
      // only the hovered tile shows its 3D model; the rest keep their flat icon
      if (hovered.current !== index) return;
      const slot = slots[index].current?.getBoundingClientRect();
      if (!slot || !slot.width || !slot.height || slot.bottom <= 0 || slot.top >= window.innerHeight) return;

      const left = slot.left - canvas.left;
      const bottom = canvas.bottom - slot.bottom;
      const aspect = slot.width / slot.height;
      if (camera.aspect !== aspect) {
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
      }
      gl.setViewport(left, bottom, slot.width, slot.height);
      gl.setScissor(left, bottom, slot.width, slot.height);
      gl.render(scene, camera);
    });

    gl.setScissorTest(false);
    gl.setViewport(0, 0, canvas.width, canvas.height);
    gl.autoClear = autoClear;
  }, 1);

  return views.map(({ model, scene, camera }, index) => {
    const Model = MODELS[model];
    return (
      <Fragment key={model}>
        {createPortal(
          <>
            <Lights />
            <Spinner index={index} hovered={hovered} reduced={reduced}>
              <Center><Model /></Center>
            </Spinner>
          </>,
          scene,
          { camera },
        )}
      </Fragment>
    );
  });
}

export default function ServiceIcons3D({
  slots,
  models,
  hovered,
  active,
  reduced,
  eventSource,
}: {
  slots: React.RefObject<HTMLElement | null>[];
  models: ServiceModel[];
  hovered: React.RefObject<number>;
  active: boolean;
  reduced: boolean;
  eventSource: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Canvas
      className="!pointer-events-none !absolute inset-0"
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
      }}
      eventSource={eventSource as React.RefObject<HTMLElement>}
      fallback={null}
    >
      <IconViews slots={slots} models={models} hovered={hovered} reduced={reduced} />
    </Canvas>
  );
}
