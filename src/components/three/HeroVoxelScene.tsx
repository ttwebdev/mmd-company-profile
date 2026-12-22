"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePerformanceTier, type PerformanceTier } from "./usePerformanceTier";

interface BarSpec {
  x: number;
  z: number;
  baseHeight: number;
  isCyan: boolean;
  phase: number;
}

/**
 * Generates an architectural 3D stepped "M" bar matrix + rising growth diagonal
 * directly inspired by the Megha Digital brand mark.
 */
function buildLogoMatrix(): BarSpec[] {
  const bars: BarSpec[] = [];
  const cols = 13;
  const rows = 5;
  const spacingX = 0.56;
  const spacingZ = 0.56;

  for (let ix = 0; ix < cols; ix++) {
    const nx = (ix / (cols - 1)) * 2 - 1; // -1 .. 1
    const absX = Math.abs(nx);

    // Classic stepped M silhouette: tall outer pillars + central V valley + rising right growth accent
    let profile = 0.55;
    if (absX > 0.72) {
      profile = 1.45 + (1 - absX) * 2.2;
    } else if (absX > 0.42) {
      profile = 2.6 - (0.72 - absX) * 1.4;
    } else {
      profile = 0.95 + absX * 2.4;
    }

    // Add ascending growth vector bias toward upper-right (logo's upward arrow)
    if (nx > 0.15) {
      profile += nx * 0.65;
    }

    for (let iz = 0; iz < rows; iz++) {
      const nz = (iz / (rows - 1)) * 2 - 1;
      const depthAtten = 1 - Math.abs(nz) * 0.32;
      const height = Math.max(0.45, profile * depthAtten);
      const isCyan = height > 1.85 || (nx > 0.45 && nz <= 0);

      bars.push({
        x: (ix - (cols - 1) / 2) * spacingX,
        z: (iz - (rows - 1) / 2) * spacingZ,
        baseHeight: height,
        isCyan,
        phase: ix * 0.45 + iz * 0.65,
      });
    }
  }
  return bars;
}

function VoxelMMatrix({ tier }: { tier: PerformanceTier }) {
  const groupRef = useRef<THREE.Group>(null);
  const barsRef = useRef<THREE.InstancedMesh>(null);
  const pixelsRef = useRef<THREE.InstancedMesh>(null);

  const barSpecs = useMemo(() => buildLogoMatrix(), []);
  const pixelCount = tier === "high" ? 72 : 34;

  const pixelSpecs = useMemo(() => {
    const items: Array<{
      x: number;
      y: number;
      z: number;
      size: number;
      speed: number;
      offset: number;
      bright: boolean;
    }> = [];
    for (let i = 0; i < pixelCount; i++) {
      const angle = (i / pixelCount) * Math.PI * 2;
      const radius = 1.4 + ((i * 37) % 100) / 26;
      items.push({
        x: Math.cos(angle) * radius + ((i % 5) - 2) * 0.35,
        y: 1.4 + ((i * 29) % 100) / 36,
        z: Math.sin(angle) * (radius * 0.55) - 0.3,
        size: 0.12 + ((i * 13) % 10) * 0.016,
        speed: 0.45 + ((i * 17) % 10) * 0.08,
        offset: i * 0.6,
        bright: i % 3 !== 0,
      });
    }
    return items;
  }, [pixelCount]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  const deepNavy = useMemo(() => new THREE.Color("#00356e"), []);
  const midBlue = useMemo(() => new THREE.Color("#0078b8"), []);
  const electricCyan = useMemo(() => new THREE.Color("#00d2ff"), []);
  const brightCyan = useMemo(() => new THREE.Color("#38e8ff"), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    // Smooth mouse parallax on the entire architectural sculpture
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.38 + pointerX * 0.32,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.24 - pointerY * 0.16,
        0.05
      );
    }

    // Ripple wave across stepped M bars reacting to cursor & time
    if (barsRef.current) {
      const rippleCenterX = pointerX * 3.2;
      const rippleCenterZ = -pointerY * 1.4;

      for (let i = 0; i < barSpecs.length; i++) {
        const b = barSpecs[i];
        const dist = Math.hypot(b.x - rippleCenterX, b.z - rippleCenterZ);
        const ripple = Math.exp(-dist * 0.55) * 0.55;
        const breathe = Math.sin(t * 1.25 + b.phase) * 0.14;
        const h = Math.max(0.35, b.baseHeight + breathe + ripple);

        dummy.position.set(b.x, h / 2 - 1.35, b.z);
        dummy.scale.set(0.34, h, 0.34);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        barsRef.current.setMatrixAt(i, dummy.matrix);

        // Dynamic color gradient from deep navy to electric cyan on ripple peaks
        const mix = THREE.MathUtils.clamp((h - 0.6) / 2.6 + ripple * 0.7, 0, 1);
        if (mix < 0.5) {
          color.copy(deepNavy).lerp(midBlue, mix * 2);
        } else {
          color.copy(midBlue).lerp(electricCyan, (mix - 0.5) * 2);
        }
        barsRef.current.setColorAt(i, color);
      }
      barsRef.current.instanceMatrix.needsUpdate = true;
      if (barsRef.current.instanceColor) {
        barsRef.current.instanceColor.needsUpdate = true;
      }
    }

    // Floating digital pixels ascending subtly
    if (pixelsRef.current) {
      for (let i = 0; i < pixelSpecs.length; i++) {
        const p = pixelSpecs[i];
        const floatY = p.y + Math.sin(t * p.speed + p.offset) * 0.28;
        dummy.position.set(p.x, floatY - 1.1, p.z);
        dummy.scale.setScalar(p.size);
        dummy.rotation.set(t * 0.2 + p.offset, t * 0.3 + p.offset, 0);
        dummy.updateMatrix();
        pixelsRef.current.setMatrixAt(i, dummy.matrix);

        color.copy(p.bright ? brightCyan : midBlue);
        pixelsRef.current.setColorAt(i, color);
      }
      pixelsRef.current.instanceMatrix.needsUpdate = true;
      if (pixelsRef.current.instanceColor) {
        pixelsRef.current.instanceColor.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* Base reflective floor grid hint */}
      <gridHelper
        args={[11, 18, "#00a8e8", "#0a2540"]}
        position={[0, -1.36, 0]}
      />

      {/* Stepped M Voxel Bars */}
      <instancedMesh
        ref={barsRef}
        args={[undefined, undefined, barSpecs.length]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          roughness={0.28}
          metalness={0.55}
          emissive="#003d66"
          emissiveIntensity={0.35}
        />
      </instancedMesh>

      {/* Floating Digital Pixels */}
      <instancedMesh
        ref={pixelsRef}
        args={[undefined, undefined, pixelSpecs.length]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          roughness={0.2}
          metalness={0.3}
          emissive="#00d2ff"
          emissiveIntensity={0.7}
        />
      </instancedMesh>
    </group>
  );
}

function HeroFallbackVisual() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="bg-pixel-grid absolute inset-0 opacity-60" />
      <div className="absolute right-[-6%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-cyan-electric/15 blur-3xl" />
      <div className="absolute right-[8%] top-1/2 hidden -translate-y-1/2 gap-3 opacity-35 lg:flex lg:items-end">
        {[64, 118, 176, 128, 92, 134, 188, 146, 212].map((height, idx) => (
          <div
            key={idx}
            style={{ height }}
            className="w-4 bg-gradient-to-t from-navy-corporate via-cyan-deep to-cyan-electric"
          />
        ))}
      </div>
    </div>
  );
}

export function HeroVoxelScene() {
  const tier = usePerformanceTier();

  if (tier === "fallback") {
    return <HeroFallbackVisual />;
  }

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0"
    >
      <Canvas
        dpr={tier === "high" ? [1, 1.75] : [1, 1.25]}
        camera={{ position: [0, 1.2, 7.2], fov: 42 }}
        gl={{
          antialias: tier === "high",
          powerPreference: "high-performance",
          alpha: true,
        }}
      >
        <ambientLight intensity={0.75} color="#b8e5ff" />
        <directionalLight
          position={[5, 8, 6]}
          intensity={1.7}
          color="#00d2ff"
        />
        <directionalLight
          position={[-6, 3, -4]}
          intensity={0.9}
          color="#005e9e"
        />
        <pointLight position={[2.2, 2.4, 2.5]} intensity={1.8} color="#00e2fa" />
        <VoxelMMatrix tier={tier} />
      </Canvas>
    </div>
  );
}

