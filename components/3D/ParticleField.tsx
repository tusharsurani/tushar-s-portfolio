"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { CanvasWrapper } from "./CanvasWrapper";

function ParticleSystem({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const { mouse } = useThree();

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Distribute roughly within a 14x10x8 box
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      sizes[i] = Math.random() * 0.05 + 0.02;
    }
    return { positions, sizes };
  }, [count]);

  // Build a small set of "neural" connections between nearest neighbours.
  const connectionPositions = useMemo(() => {
    const neighbours = 2;
    const segments: number[] = [];
    for (let i = 0; i < count; i++) {
      const xi = positions[i * 3];
      const yi = positions[i * 3 + 1];
      const zi = positions[i * 3 + 2];
      // Pick `neighbours` nearest neighbours (rough — sample a window).
      const candidates: { idx: number; d: number }[] = [];
      for (let j = i + 1; j < Math.min(i + 18, count); j++) {
        const dx = positions[j * 3] - xi;
        const dy = positions[j * 3 + 1] - yi;
        const dz = positions[j * 3 + 2] - zi;
        const d = dx * dx + dy * dy + dz * dz;
        candidates.push({ idx: j, d });
      }
      candidates.sort((a, b) => a.d - b.d);
      candidates.slice(0, neighbours).forEach((c) => {
        if (c.d < 6) {
          segments.push(
            xi,
            yi,
            zi,
            positions[c.idx * 3],
            positions[c.idx * 3 + 1],
            positions[c.idx * 3 + 2]
          );
        }
      });
    }
    return new Float32Array(segments);
  }, [positions, count]);

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return g;
  }, [positions, sizes]);

  const lineGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      "position",
      new THREE.BufferAttribute(connectionPositions, 3)
    );
    return g;
  }, [connectionPositions]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        mouse.y * 0.15,
        0.04
      );
      pointsRef.current.position.x = THREE.MathUtils.lerp(
        pointsRef.current.position.x,
        mouse.x * 0.4,
        0.05
      );
    }
    if (linesRef.current) {
      linesRef.current.rotation.copy(pointsRef.current!.rotation);
      linesRef.current.position.copy(pointsRef.current!.position);
    }

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouse.x * 0.3,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      -mouse.y * 0.2,
      0.04
    );
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      <points ref={pointsRef} geometry={geom}>
        <pointsMaterial
          size={0.06}
          sizeAttenuation
          transparent
          opacity={0.9}
          color={new THREE.Color("#64FFDA")}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments ref={linesRef} geometry={lineGeom}>
        <lineBasicMaterial
          color={new THREE.Color("#A78BFA")}
          transparent
          opacity={0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      <ambientLight intensity={0.3} />
    </group>
  );
}

interface ParticleFieldProps {
  className?: string;
  count?: number;
}

export default function ParticleField({
  className,
  count,
}: ParticleFieldProps) {
  return (
    <CanvasWrapper
      className={className}
      cameraPosition={[0, 0, 6]}
      fov={70}
      fallback={
        <div className="absolute inset-0 bg-hero-glow opacity-60" />
      }
    >
      <ParticleSystem count={count ?? 600} />
    </CanvasWrapper>
  );
}
