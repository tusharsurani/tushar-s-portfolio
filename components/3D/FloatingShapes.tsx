"use client";

import { Float, MeshDistortMaterial } from "@react-three/drei";
import { CanvasWrapper } from "./CanvasWrapper";

interface FloatingShapesProps {
  className?: string;
}

export default function FloatingShapes({ className }: FloatingShapesProps) {
  return (
    <CanvasWrapper
      className={className}
      cameraPosition={[0, 0, 6]}
      fov={50}
      fallback={
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-40 w-40 rounded-3xl bg-gradient-to-br from-accent/20 via-glow-purple/20 to-transparent blur-2xl" />
        </div>
      }
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={0.9} />
      <pointLight position={[-3, -2, 2]} intensity={0.6} color="#A78BFA" />

      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh position={[-2.2, 0.6, 0]} rotation={[0.3, 0.6, 0]}>
          <torusKnotGeometry args={[0.7, 0.22, 128, 16]} />
          <MeshDistortMaterial
            color="#64FFDA"
            roughness={0.2}
            metalness={0.3}
            distort={0.3}
            speed={1.5}
          />
        </mesh>
      </Float>

      <Float speed={1.2} rotationIntensity={1} floatIntensity={1.6}>
        <mesh position={[2.4, -0.4, -0.6]}>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial
            color="#A78BFA"
            roughness={0.25}
            metalness={0.4}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[0.4, -1.2, 0.4]} rotation={[0.6, 0.4, 0.2]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#0A192F"
            roughness={0.3}
            metalness={0.7}
            emissive="#64FFDA"
            emissiveIntensity={0.15}
          />
        </mesh>
      </Float>
    </CanvasWrapper>
  );
}
