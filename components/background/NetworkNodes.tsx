"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NetworkNodesProps {
  isMobile: boolean;
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

interface NodePoint {
  position: [number, number, number];
  scale: number;
  phase: number;
}

export function NetworkNodes({
  isMobile,
  reducedMotion,
  mouseRef,
}: NetworkNodesProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, edgeGeometry, ringGeometry } = useMemo(() => {
    const count = isMobile ? 12 : 24;
    const pts: NodePoint[] = [];

    // Deterministic pseudo-random distribution for clean architectural topology
    const seed = (i: number) => {
      const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < count; i++) {
      const rx = (seed(i * 3 + 1) - 0.5) * (isMobile ? 16 : 28);
      const ry = (seed(i * 3 + 2) - 0.35) * (isMobile ? 8 : 11);
      const rz = -4 - seed(i * 3 + 3) * (isMobile ? 14 : 22);
      const scale = 0.09 + seed(i * 7) * 0.08;
      pts.push({
        position: [rx, ry, rz],
        scale,
        phase: seed(i * 11) * Math.PI * 2,
      });
    }

    // Connect nearby nodes with fine lines
    const edgePositions: number[] = [];
    const maxDist = isMobile ? 7.5 : 8.5;
    for (let i = 0; i < pts.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < pts.length; j++) {
        if (connections >= 2) break;
        const dx = pts[i].position[0] - pts[j].position[0];
        const dy = pts[i].position[1] - pts[j].position[1];
        const dz = pts[i].position[2] - pts[j].position[2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDist) {
          edgePositions.push(...pts[i].position, ...pts[j].position);
          connections++;
        }
      }
    }

    const eGeo = new THREE.BufferGeometry();
    eGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(edgePositions, 3)
    );

    const rGeo = new THREE.RingGeometry(0.72, 1.0, 24);

    return { nodes: pts, edgeGeometry: eGeo, ringGeometry: rGeo };
  }, [isMobile]);

  useFrame((state) => {
    if (!groupRef.current) return;
    if (!reducedMotion && !isMobile) {
      const targetX = mouseRef.current.x * 0.65;
      const targetY = mouseRef.current.y * 0.35;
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

    if (!reducedMotion) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#353535" transparent opacity={0.55} />
      </lineSegments>
      {nodes.map((node, idx) => (
        <mesh
          key={idx}
          position={node.position}
          scale={node.scale}
          geometry={ringGeometry}
        >
          <meshBasicMaterial
            color="#a0a0a0"
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

