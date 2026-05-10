"use client";

import { OrbitControls, Sphere } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { sphereSkills } from "@/lib/data";
import { CanvasWrapper } from "./CanvasWrapper";

function fibonacciSphere(samples: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const phi = Math.PI * (Math.sqrt(5) - 1);
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    points.push(new THREE.Vector3(x * radius, y * radius, z * radius));
  }
  return points;
}

function SkillNodes({ radius }: { radius: number }) {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(
    () => fibonacciSphere(sphereSkills.length, radius),
    [radius]
  );

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.18;
      group.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <group ref={group}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos.toArray()}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#64FFDA" : i % 3 === 1 ? "#A78BFA" : "#CCD6F6"}
            emissive={i % 3 === 0 ? "#64FFDA" : "#A78BFA"}
            emissiveIntensity={0.4}
            roughness={0.2}
          />
        </mesh>
      ))}
      {/* Subtle latitude / longitude wireframe */}
      <mesh>
        <sphereGeometry args={[radius, 24, 16]} />
        <meshBasicMaterial
          color="#64FFDA"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>
    </group>
  );
}

interface SkillsSphereProps {
  className?: string;
}

export default function SkillsSphere({ className }: SkillsSphereProps) {
  return (
    <CanvasWrapper
      className={className}
      cameraPosition={[0, 0, 5.5]}
      fov={50}
      fallback={
        <div className="flex h-full items-center justify-center">
          <div className="h-48 w-48 rounded-full border border-accent/20 bg-gradient-to-br from-accent/10 to-glow-purple/10 blur-sm" />
        </div>
      }
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#64FFDA" />
      <pointLight position={[-5, -3, -3]} intensity={0.8} color="#A78BFA" />

      <SkillNodes radius={2.1} />

      {/* Glowing core */}
      <Sphere args={[0.5, 32, 32]}>
        <meshStandardMaterial
          color="#64FFDA"
          emissive="#64FFDA"
          emissiveIntensity={0.6}
          transparent
          opacity={0.25}
        />
      </Sphere>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </CanvasWrapper>
  );
}
