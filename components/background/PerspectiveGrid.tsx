"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PerspectiveGridProps {
  isMobile: boolean;
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

export function PerspectiveGrid({
  isMobile,
  reducedMotion,
  mouseRef,
}: PerspectiveGridProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const width = isMobile ? 28 : 44;
    const depth = isMobile ? 24 : 36;
    const segW = isMobile ? 28 : 48;
    const segD = isMobile ? 24 : 40;
    const geo = new THREE.PlaneGeometry(width, depth, segW, segD);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [isMobile]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const pos = meshRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const t = reducedMotion ? 0 : state.clock.getElapsedTime() * 0.55;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y =
        Math.sin(x * 0.22 + t) * 0.65 +
        Math.cos(z * 0.25 + t * 0.8) * 0.55 +
        Math.sin((x + z) * 0.14 - t * 0.5) * 0.35;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;

    if (!reducedMotion && !isMobile) {
      const targetX = mouseRef.current.x * 0.5;
      const targetZ = mouseRef.current.y * 0.35;
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        targetX,
        0.04
      );
      meshRef.current.position.z = THREE.MathUtils.lerp(
        meshRef.current.position.z,
        targetZ - 4,
        0.04
      );
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[0, -1.6, -4]}
      rotation={[0.08, 0, 0]}
    >
      <meshBasicMaterial
        color="#4A4A4A"
        wireframe
        transparent
        opacity={0.75}
      />
    </mesh>
  );
}
