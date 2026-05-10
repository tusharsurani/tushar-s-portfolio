"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Suspense, ReactNode, useEffect, useState } from "react";
import { prefersReducedMotion as prm, isMobileViewport } from "@/lib/utils";

interface CanvasWrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  /**
   * Render a static fallback instead of mounting the 3D scene when the user
   * prefers reduced motion. Defaults to true.
   */
  respectReducedMotion?: boolean;
  canvasProps?: Partial<CanvasProps>;
}

export function CanvasWrapper({
  children,
  fallback,
  className,
  cameraPosition = [0, 0, 6],
  fov = 60,
  respectReducedMotion = true,
  canvasProps,
}: CanvasWrapperProps) {
  const [shouldRender, setShouldRender] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (respectReducedMotion && prm()) {
      setShouldRender(false);
    }
    setIsMobile(isMobileViewport());

    const onChange = () => setIsMobile(isMobileViewport());
    const mq = window.matchMedia("(max-width: 768px)");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [respectReducedMotion]);

  if (!shouldRender) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div className={className}>
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, isMobile ? 1.25 : 1.6]}
        camera={{ position: cameraPosition, fov }}
        {...canvasProps}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
