"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { loader } from "@/lib/loader";

/* ------------------------------------------------------------------ */
/*  Geometry helpers                                                   */
/* ------------------------------------------------------------------ */

const TURNS = 2.4;
const HEIGHT = 7.4;
const RADIUS = 1.05;
const TUBE_SEGMENTS = 520;
const RADIAL = 14;
const RUNGS = 30;

function strand(phase: number) {
  const pts: THREE.Vector3[] = [];
  const n = 240;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = t * TURNS * Math.PI * 2 + phase;
    // taper towards both ends so the helix feels organic, like the logo
    const r = RADIUS * (0.35 + 0.65 * Math.sin(Math.PI * t));
    pts.push(new THREE.Vector3(Math.cos(a) * r, (t - 0.5) * HEIGHT, Math.sin(a) * r));
  }
  return new THREE.CatmullRomCurve3(pts);
}

function leafGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.38, 0.22, 0.38, 0.78, 0, 1.15);
  s.bezierCurveTo(-0.38, 0.78, -0.38, 0.22, 0, 0);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.015,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.025,
    bevelSegments: 3,
    curveSegments: 20,
  });
  g.center();
  // a gentle fold along the midrib
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    p.setZ(i, p.getZ(i) + Math.abs(x) * 0.35);
  }
  g.computeVertexNormals();
  return g;
}

/** Deterministic PRNG so renders stay pure and layouts are stable between visits. */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/* ------------------------------------------------------------------ */
/*  Helix                                                              */
/* ------------------------------------------------------------------ */

function Helix({ introRef }: { introRef: React.RefObject<number> }) {
  const { tubeA, tubeB, rungData } = useMemo(() => {
    const curveA = strand(0);
    const curveB = strand(Math.PI);
    const tubeA = new THREE.TubeGeometry(curveA, TUBE_SEGMENTS, 0.06, RADIAL, false);
    const tubeB = new THREE.TubeGeometry(curveB, TUBE_SEGMENTS, 0.06, RADIAL, false);
    const rungData = Array.from({ length: RUNGS }, (_, k) => {
      const t = 0.04 + (k / (RUNGS - 1)) * 0.92;
      const a = curveA.getPoint(t);
      const b = curveB.getPoint(t);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const dir = b.clone().sub(a);
      const len = dir.length();
      const q = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        dir.normalize(),
      );
      return { t, a, b, mid, len, q };
    });
    return { tubeA, tubeB, rungData };
  }, []);

  const rungs = useRef<THREE.InstancedMesh>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const indexCount = tubeA.index!.count;
  const perSegment = RADIAL * 6;

  useEffect(
    () => () => {
      tubeA.dispose();
      tubeB.dispose();
    },
    [tubeA, tubeB],
  );

  useFrame((state) => {
    const p = easeOut(introRef.current ?? 0);
    const count = Math.floor((indexCount * p) / perSegment) * perSegment;
    tubeA.setDrawRange(0, count);
    tubeB.setDrawRange(0, count);

    const time = state.clock.elapsedTime;
    if (rungs.current && nodes.current) {
      rungData.forEach((r, i) => {
        // each rung "grows" once the strands have reached it
        const local = THREE.MathUtils.clamp((p - r.t) / 0.08, 0, 1);
        const pulse = 1 + Math.sin(time * 1.6 + i * 0.5) * 0.06;
        dummy.position.copy(r.mid);
        dummy.quaternion.copy(r.q);
        dummy.scale.set(0.016 * pulse, r.len * easeOut(local), 0.016 * pulse);
        dummy.updateMatrix();
        rungs.current!.setMatrixAt(i, dummy.matrix);

        const s = 0.075 * easeOut(local) * pulse;
        dummy.quaternion.identity();
        dummy.scale.setScalar(s);
        dummy.position.copy(r.a);
        dummy.updateMatrix();
        nodes.current!.setMatrixAt(i * 2, dummy.matrix);
        dummy.position.copy(r.b);
        dummy.updateMatrix();
        nodes.current!.setMatrixAt(i * 2 + 1, dummy.matrix);
      });
      rungs.current.instanceMatrix.needsUpdate = true;
      nodes.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <mesh geometry={tubeA}>
        <meshPhysicalMaterial
          color="#e0b65c"
          metalness={0.92}
          roughness={0.26}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2.2}
        />
      </mesh>
      <mesh geometry={tubeB}>
        <meshPhysicalMaterial
          color="#f4e4b8"
          metalness={0.9}
          roughness={0.3}
          clearcoat={1}
          envMapIntensity={2}
        />
      </mesh>
      <instancedMesh ref={rungs} args={[undefined, undefined, RUNGS]} frustumCulled={false}>
        <cylinderGeometry args={[1, 1, 1, 8]} />
        <meshStandardMaterial
          color="#efe2bd"
          emissive="#c9a04a"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.35}
          transparent
          opacity={0.9}
        />
      </instancedMesh>
      <instancedMesh ref={nodes} args={[undefined, undefined, RUNGS * 2]} frustumCulled={false}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshPhysicalMaterial
          color="#fff4d6"
          emissive="#e4cc8e"
          emissiveIntensity={0.55}
          metalness={0.3}
          roughness={0.15}
          clearcoat={1}
        />
      </instancedMesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Leaves — echo of the logo's crown                                  */
/* ------------------------------------------------------------------ */

function Leaves({ count, introRef }: { count: number; introRef: React.RefObject<number> }) {
  const geo = useMemo(() => leafGeometry(), []);
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(() => {
    const random = rng(7);
    return Array.from({ length: count }, (_, i) => ({
        angle: (i / count) * Math.PI * 2 + random() * 0.4,
        radius: 2.1 + random() * 1.3,
        y: -2.8 + (i / count) * 5.6 + (random() - 0.5) * 0.6,
        speed: 0.08 + random() * 0.08,
        spin: random() * Math.PI * 2,
        scale: 0.32 + random() * 0.22,
      }));
  }, [count]);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const p = easeOut(THREE.MathUtils.clamp(((introRef.current ?? 0) - 0.35) / 0.65, 0, 1));
    seeds.forEach((s, i) => {
      const a = s.angle + t * s.speed;
      dummy.position.set(
        Math.cos(a) * s.radius,
        s.y + Math.sin(t * 0.6 + i) * 0.18,
        Math.sin(a) * s.radius,
      );
      dummy.rotation.set(
        Math.sin(t * 0.7 + s.spin) * 0.6,
        -a + Math.PI / 2,
        s.spin + Math.sin(t * 0.5 + i) * 0.4,
      );
      dummy.scale.setScalar(s.scale * p);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]} frustumCulled={false}>
      <meshPhysicalMaterial
        color="#5f9a35"
        roughness={0.38}
        metalness={0.05}
        clearcoat={0.8}
        clearcoatRoughness={0.25}
        sheen={1}
        sheenColor="#c8e39c"
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Pollen — drifting light particles                                  */
/* ------------------------------------------------------------------ */

const pollenVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uIntro;
  attribute float aScale;
  attribute float aSpeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y = mod(p.y + uTime * aSpeed + 6.0, 12.0) - 6.0;
    p.x += sin(uTime * 0.3 + position.z) * 0.15;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * 46.0 * uPixelRatio / -mv.z;
    // fade near the top/bottom so particles don't pop
    vAlpha = smoothstep(6.0, 3.5, abs(p.y)) * uIntro;
  }
`;

const pollenFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, a * a * 0.75 * vAlpha);
  }
`;

function Pollen({ count, introRef }: { count: number; introRef: React.RefObject<number> }) {
  const dpr = useThree((s) => s.viewport.dpr);
  const { geometry, material } = useMemo(() => {
    const random = rng(42);
    const pos = new Float32Array(count * 3);
    const scale = new Float32Array(count);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 1.2 + Math.pow(random(), 0.7) * 5.5;
      const a = random() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (random() - 0.5) * 12;
      pos[i * 3 + 2] = Math.sin(a) * r - 1;
      scale[i] = 0.4 + random() * 1.4;
      speed[i] = 0.08 + random() * 0.25;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
    geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
    const material = new THREE.ShaderMaterial({
      vertexShader: pollenVertex,
      fragmentShader: pollenFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: 1 },
        uIntro: { value: 0 },
        uColor: { value: new THREE.Color("#f0d48f") },
      },
    });
    return { geometry, material };
  }, [count]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const m = pointsRef.current?.material as THREE.ShaderMaterial | undefined;
    if (!m) return;
    m.uniforms.uTime.value = state.clock.elapsedTime;
    m.uniforms.uPixelRatio.value = dpr;
    m.uniforms.uIntro.value = easeOut(introRef.current ?? 0);
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}

/* ------------------------------------------------------------------ */
/*  Rig: intro timing, pointer parallax, scroll response               */
/* ------------------------------------------------------------------ */

function Rig({
  layout,
  reducedMotion,
  introRef,
  children,
}: {
  layout: "side" | "center";
  reducedMotion: boolean;
  introRef: React.RefObject<number>;
  children: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const size = useThree((s) => s.size);
  const frames = useRef(0);
  const started = useRef(false);

  useEffect(() => {
    const start = () => (started.current = true);
    if (loader.isReady()) start();
    window.addEventListener("app:ready", start);
    return () => window.removeEventListener("app:ready", start);
  }, []);

  useFrame((state, delta) => {
    // Report readiness after the first couple of frames (shaders compiled)
    if (frames.current < 3 && ++frames.current === 3) loader.done("scene");

    if (started.current) {
      introRef.current = reducedMotion ? 1 : Math.min(1, (introRef.current ?? 0) + delta / 2.6);
    }

    const mobile = size.width < 820;
    const scroll = typeof window !== "undefined" ? window.scrollY / window.innerHeight : 0;
    const g = group.current;
    const s = spin.current;
    if (!g || !s) return;

    const baseX = layout === "side" && !mobile ? 2.7 : 0;
    const baseScale = mobile ? 0.74 : 0.9;

    const px = reducedMotion ? 0 : state.pointer.x;
    const py = reducedMotion ? 0 : state.pointer.y;

    g.position.x = THREE.MathUtils.damp(g.position.x, baseX + px * 0.25, 3, delta);
    g.position.y = THREE.MathUtils.damp(g.position.y, py * 0.15 + scroll * 1.6, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -py * 0.12, 3, delta);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -0.42 + px * 0.08, 3, delta);
    const targetScale = baseScale * (1 + Math.min(scroll, 1) * 0.12);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x || baseScale, targetScale, 3, delta));

    // continuous turn + an intro flourish + scroll-driven twist
    const introSpin = (1 - easeOut(introRef.current ?? 0)) * -2.2;
    s.rotation.y += reducedMotion ? 0 : delta * 0.16;
    s.rotation.x = introSpin * 0.1;
    s.position.y = introSpin * 0.2;
    s.rotation.z = scroll * 0.4;
    s.userData.target = introSpin;
  });

  return (
    <group ref={group}>
      <group ref={spin}>{children}</group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Scene                                                              */
/* ------------------------------------------------------------------ */

export type HelixSceneProps = {
  active: boolean;
  layout?: "side" | "center";
};

export default function HelixScene({ active, layout = "side" }: HelixSceneProps) {
  const introRef = useRef(0);
  const reducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const lowPower = useMemo(
    () => typeof window !== "undefined" && window.innerWidth < 820,
    [],
  );

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, lowPower ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 9], fov: 34, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      fallback={null}
      // track the pointer across the whole page, not just the canvas (text sits on top of it)
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#fff2d6" />
      <pointLight position={[-4, -2, 3]} intensity={8} color="#6e9b3c" distance={12} />

      <Rig layout={layout} reducedMotion={reducedMotion} introRef={introRef}>
        <Helix introRef={introRef} />
        <Leaves count={lowPower ? 7 : 11} introRef={introRef} />
      </Rig>
      <Pollen count={lowPower ? 260 : 620} introRef={introRef} />

      {/* Procedural studio environment — no network HDR download needed */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="rect" intensity={2.4} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={[10, 2, 1]} color="#f6e7c1" />
          <Lightformer form="rect" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[20, 2, 1]} />
          <Lightformer form="rect" intensity={1.6} position={[0, 0, 8]} scale={[12, 6, 1]} color="#fff3d8" />
          <Lightformer form="rect" intensity={1.2} position={[0, 0, -8]} rotation-y={Math.PI} scale={[12, 6, 1]} color="#dfe9cf" />
          <Lightformer form="ring" color="#6e9b3c" intensity={3} position={[-5, -2, 4]} scale={3} />
        </group>
      </Environment>
    </Canvas>
  );
}
