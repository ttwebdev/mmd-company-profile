"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ServicePillarId } from "@/lib/site-config";
import { usePerformanceTier, type PerformanceTier } from "./usePerformanceTier";

const PARTICLE_COUNT = 144;

interface FormationData {
  positions: Float32Array;
  scales: Float32Array;
}

/**
 * Computes deterministic 3D target coordinates for the 3 PRD service pillars:
 * - ai: Neural Node Constellation
 * - security: Protective Hexagonal Grid / Shield
 * - multimedia: Precision UI Wireframe Cube & Layered Planes
 */
function buildFormations(): Record<ServicePillarId, FormationData> {
  const aiPos = new Float32Array(PARTICLE_COUNT * 3);
  const aiScale = new Float32Array(PARTICLE_COUNT);

  const secPos = new Float32Array(PARTICLE_COUNT * 3);
  const secScale = new Float32Array(PARTICLE_COUNT);

  const mmPos = new Float32Array(PARTICLE_COUNT * 3);
  const mmScale = new Float32Array(PARTICLE_COUNT);

  // 1. AI: Neural Node Constellation (golden-spiral layered neural clusters)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const layer = i % 3; // 3 concentric neural shells
    const r = 1.05 + layer * 0.72;
    const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    aiPos[i * 3] = Math.cos(theta) * radiusAtY * r;
    aiPos[i * 3 + 1] = y * r * 0.92;
    aiPos[i * 3 + 2] = Math.sin(theta) * radiusAtY * r;
    aiScale[i] = layer === 0 ? 0.16 : layer === 1 ? 0.12 : 0.09;
  }

  // 2. Cyber Security: Protective Hexagonal Shield Grid
  const cols = 12;
  const rows = 12;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const hexOffset = row % 2 === 0 ? 0 : 0.5;
    const u = ((col + hexOffset) / cols - 0.5) * 4.4;
    const v = (row / rows - 0.5) * 4.0;
    const dist = Math.hypot(u, v);
    const domeZ = Math.cos(Math.min(dist * 0.55, Math.PI / 2)) * 1.35 - 0.4;

    secPos[i * 3] = u;
    secPos[i * 3 + 1] = v;
    secPos[i * 3 + 2] = domeZ;
    secScale[i] = dist < 1.3 ? 0.15 : 0.11;
  }

  // 3. Multimedia & Digital Development: Precision Cube & Layered UI Planes
  const side = 6; // 6 * 6 * 4 = 144
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const plane = Math.floor(i / (side * side)); // 0..3 UI depth layers
    const rem = i % (side * side);
    const gx = rem % side;
    const gy = Math.floor(rem / side);

    const x = (gx - (side - 1) / 2) * 0.62;
    const y = (gy - (side - 1) / 2) * 0.52;
    const z = (plane - 1.5) * 0.85;

    // Emphasize perimeter wireframe & stepped pixel accents
    const isEdge = gx === 0 || gx === side - 1 || gy === 0 || gy === side - 1;
    mmPos[i * 3] = x;
    mmPos[i * 3 + 1] = y;
    mmPos[i * 3 + 2] = z;
    mmScale[i] = isEdge ? 0.14 : 0.09;
  }

  return {
    ai: { positions: aiPos, scales: aiScale },
    security: { positions: secPos, scales: secScale },
    multimedia: { positions: mmPos, scales: mmScale },
  };
}

function MorphingMatrix({
  activePillar,
  tier,
}: {
  activePillar: ServicePillarId;
  tier: PerformanceTier;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const formations = useMemo(() => buildFormations(), []);
  const currentPos = useMemo(
    () => new Float32Array(formations.ai.positions),
    [formations]
  );
  const currentScales = useMemo(
    () => new Float32Array(formations.ai.scales),
    [formations]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  const palette = useMemo(
    () => ({
      ai: [new THREE.Color("#00d2ff"), new THREE.Color("#0078b8")],
      security: [new THREE.Color("#38e8ff"), new THREE.Color("#004e8e")],
      multimedia: [new THREE.Color("#00c8ee"), new THREE.Color("#0f4c81")],
    }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const target = formations[activePillar];
    const lerpSpeed = Math.min(1, delta * 4.5);

    if (groupRef.current) {
      groupRef.current.rotation.y =
        t * (activePillar === "security" ? 0.22 : 0.34) +
        state.pointer.x * 0.35;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        activePillar === "multimedia" ? 0.28 : 0.12 - state.pointer.y * 0.2,
        0.05
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.5) * 0.25;
    }

    if (!meshRef.current) return;

    const [primary, secondary] = palette[activePillar];
    const activeCount = tier === "high" ? PARTICLE_COUNT : 96;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (i >= activeCount) {
        dummy.scale.setScalar(0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        continue;
      }

      const idx = i * 3;
      currentPos[idx] = THREE.MathUtils.lerp(
        currentPos[idx],
        target.positions[idx],
        lerpSpeed
      );
      currentPos[idx + 1] = THREE.MathUtils.lerp(
        currentPos[idx + 1],
        target.positions[idx + 1],
        lerpSpeed
      );
      currentPos[idx + 2] = THREE.MathUtils.lerp(
        currentPos[idx + 2],
        target.positions[idx + 2],
        lerpSpeed
      );
      currentScales[i] = THREE.MathUtils.lerp(
        currentScales[i],
        target.scales[i],
        lerpSpeed
      );

      const pulse = 1 + Math.sin(t * 2.2 + i * 0.35) * 0.12;
      dummy.position.set(
        currentPos[idx],
        currentPos[idx + 1],
        currentPos[idx + 2]
      );
      dummy.scale.setScalar(currentScales[i] * pulse);
      dummy.rotation.set(t * 0.3 + i * 0.1, t * 0.25 + i * 0.1, 0);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);

      const mix = (Math.sin(t * 1.4 + i * 0.25) + 1) * 0.5;
      color.copy(secondary).lerp(primary, mix);
      meshRef.current.setColorAt(i, color);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, PARTICLE_COUNT]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          roughness={0.25}
          metalness={0.5}
          emissive="#006699"
          emissiveIntensity={0.45}
        />
      </instancedMesh>

      <mesh ref={ringRef}>
        <torusGeometry args={[2.55, 0.014, 12, 80]} />
        <meshBasicMaterial color="#00d2ff" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

function ServicesFallbackVisual({
  activePillar,
}: {
  activePillar: ServicePillarId;
}) {
  const pattern =
    activePillar === "ai"
      ? "Neural Node Constellation"
      : activePillar === "security"
      ? "Protective Hexagonal Grid"
      : "Precision UI & Voxel Matrix";

  return (
    <div className="bg-pixel-grid flex h-full w-full flex-col items-center justify-center p-8 text-center">
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={i}
            className={`h-4 w-4 transition-colors duration-300 ${
              activePillar === "ai"
                ? i % 3 === 0
                  ? "bg-cyan-electric"
                  : "bg-navy-corporate"
                : activePillar === "security"
                ? i % 2 === 0
                  ? "bg-cyan-mid"
                  : "bg-slate-700"
                : i < 5 || i >= 20 || i % 5 === 0 || i % 5 === 4
                ? "bg-cyan-electric"
                : "bg-navy-mid"
            }`}
          />
        ))}
      </div>
      <p className="mt-6 text-xs font-medium text-cyan-electric/90">{pattern}</p>
    </div>
  );
}

export function ServicesMorphScene({
  activePillar,
}: {
  activePillar: ServicePillarId;
}) {
  const tier = usePerformanceTier();

  if (tier === "fallback") {
    return <ServicesFallbackVisual activePillar={activePillar} />;
  }

  return (
    <Canvas
      dpr={tier === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{
        antialias: tier === "high",
        powerPreference: "high-performance",
        alpha: true,
      }}
    >
      <ambientLight intensity={0.85} color="#cceeff" />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#00d2ff" />
      <pointLight position={[-4, -3, 3]} intensity={1.1} color="#0068a8" />
      <MorphingMatrix activePillar={activePillar} tier={tier} />
    </Canvas>
  );
}

