"use client";

import { motion } from "framer-motion";

interface ProgressRingProps {
  label: string;
  value: number;
  size?: number;
  stroke?: number;
  delay?: number;
}

export function ProgressRing({
  label,
  value,
  size = 96,
  stroke = 6,
  delay = 0,
}: ProgressRingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          <defs>
            <linearGradient
              id={`ring-${label.replace(/\s/g, "-")}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#64FFDA" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={stroke}
            fill="none"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={`url(#ring-${label.replace(/\s/g, "-")})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 1.4,
              ease: [0.16, 1, 0.3, 1],
              delay,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono text-sm font-medium text-ink tabular-nums">
          {value}%
        </div>
      </div>
      <span className="text-center text-xs text-ink-dim">{label}</span>
    </div>
  );
}
