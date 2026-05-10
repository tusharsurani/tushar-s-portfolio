"use client";

import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: "soft" | "medium" | "strong";
  border?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, intensity = "medium", border = true, ...props }, ref) => {
    const intensityClass =
      intensity === "soft"
        ? "backdrop-blur-md bg-white/[0.02]"
        : intensity === "strong"
        ? "backdrop-blur-2xl bg-white/[0.06]"
        : "backdrop-blur-xl bg-white/[0.035]";

    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-2xl",
          intensityClass,
          border && "border border-white/10",
          "shadow-[0_8px_32px_-12px_rgba(2,6,23,0.5)]",
          className
        )}
        {...props}
      />
    );
  }
);

GlassCard.displayName = "GlassCard";
