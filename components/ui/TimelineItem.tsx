"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { GlassCard } from "./GlassCard";

interface TimelineItemProps {
  index: number;
  kind: string;
  title: string;
  organisation: string;
  period: string;
  location?: string;
  description: string;
  bullets?: string[];
  icon: LucideIcon;
}

export function TimelineItem({
  index,
  kind,
  title,
  organisation,
  period,
  location,
  description,
  bullets,
  icon: Icon,
}: TimelineItemProps) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12">
      {/* Left side / odd index goes right */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={
          isLeft
            ? "md:pr-8 md:text-right md:[&>div]:ml-auto"
            : "md:col-start-2 md:pl-8"
        }
      >
        <GlassCard className="relative w-full max-w-xl p-6">
          <div
            className={`flex items-center gap-2 ${
              isLeft ? "md:justify-end" : ""
            }`}
          >
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              {kind}
            </span>
            <span className="font-mono text-xs text-ink-dim">{period}</span>
          </div>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink">
            {title}
          </h3>
          <p className="text-sm text-ink-dim">
            {organisation}
            {location ? ` · ${location}` : ""}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-dim/90">
            {description}
          </p>
          {bullets && bullets.length > 0 ? (
            <ul
              className={`mt-3 space-y-1.5 text-sm text-ink-dim/90 ${
                isLeft ? "md:list-inside" : ""
              }`}
            >
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  {!isLeft && (
                    <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-accent" />
                  )}
                  <span className={isLeft ? "md:w-full" : ""}>{b}</span>
                  {isLeft && (
                    <span className="mt-1.5 hidden h-1 w-1 flex-none rounded-full bg-accent md:block" />
                  )}
                </li>
              ))}
            </ul>
          ) : null}
        </GlassCard>
      </motion.div>

      {/* Center node */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="absolute left-4 top-6 -translate-x-1/2 md:left-1/2"
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-navy shadow-[0_0_30px_-6px_rgba(100,255,218,0.6)]">
          <Icon className="h-4 w-4 text-accent" />
          <span className="absolute -inset-1 -z-10 rounded-full bg-accent/10 blur-md" />
        </span>
      </motion.div>
    </div>
  );
}
