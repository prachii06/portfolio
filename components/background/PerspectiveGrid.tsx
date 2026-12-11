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
  const groupRef = useRef<THREE.Group>(null);
  const tunnelRef = useRef<THREE.Group>(null);

  const zStep = 3.5;
  const zCount = isMobile ? 10 : 14;
  const totalDepth = zStep * zCount;

  const { lineGeo, pointsGeo } = useMemo(() => {
    const halfW = isMobile ? 9 : 13;
    const halfH = isMobile ? 7 : 9;
    const cols = isMobile ? 4 : 6;
    const rows = isMobile ? 4 : 5;

    const linePositions: number[] = [];
    const pointPositions: number[] = [];

    const xCoords: number[] = [];
    for (let i = 0; i <= cols; i++) {
      xCoords.push(-halfW + (i / cols) * (halfW * 2));
    }

    const yCoords: number[] = [];
    for (let j = 0; j <= rows; j++) {
      yCoords.push(-halfH + (j / rows) * (halfH * 2));
    }

    // Build repeating slices along Z
    for (let k = 0; k < zCount; k++) {
      const z = -k * zStep;

      // Outer & inner horizontal/vertical frame lines for this slice
      // Perimeter + internal lattice lines
      for (let i = 0; i <= cols; i++) {
        const x = xCoords[i];
        // Vertical line on the slice
        linePositions.push(x, -halfH, z, x, halfH, z);
      }
      for (let j = 0; j <= rows; j++) {
        const y = yCoords[j];
        // Horizontal line on the slice
        linePositions.push(-halfW, y, z, halfW, y, z);
      }

      // Vertex dots at intersections (skipping center-most dense clutter on mobile)
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          pointPositions.push(xCoords[i], yCoords[j], z);
        }
      }
    }

    // Longitudinal Z-axis lines connecting slices from front to back
    const zFront = zStep;
    const zBack = -totalDepth;
    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        // Keep perimeter & major intersections to preserve clean tunnel depth
        const isEdge = i === 0 || i === cols || j === 0 || j === rows;
        const isMajor = i % 2 === 0 && j % 2 === 0;
        if (isEdge || isMajor) {
          linePositions.push(
            xCoords[i],
            yCoords[j],
            zFront,
            xCoords[i],
            yCoords[j],
            zBack
          );
        }
      }
    }

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(pointPositions, 3)
    );

    return { lineGeo: lGeo, pointsGeo: pGeo };
  }, [isMobile, zCount, totalDepth]);

  useFrame((state) => {
    if (!tunnelRef.current || !groupRef.current) return;

    if (!reducedMotion) {
      const t = state.clock.getElapsedTime();
      // Seamless forward tunnel motion
      tunnelRef.current.position.z = (t * 1.4) % zStep;
    }

    if (!reducedMotion && !isMobile) {
      const targetX = mouseRef.current.x * 0.45;
      const targetY = mouseRef.current.y * 0.3;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        0.04
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={tunnelRef}>
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color="#555555" transparent opacity={0.55} />
        </lineSegments>
        <points geometry={pointsGeo}>
          <pointsMaterial
            color="#FFFFFF"
            size={isMobile ? 0.11 : 0.1}
            sizeAttenuation
            transparent
            opacity={0.95}
          />
        </points>
      </group>
    </group>
  );
}
