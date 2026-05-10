"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { skillCategories } from "@/lib/data";
import { GlassCard } from "./ui/GlassCard";
import { ProgressRing } from "./ui/ProgressRing";
import { SectionHeading } from "./ui/SectionHeading";

const SkillsSphere = dynamic(() => import("./3D/SkillsSphere"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <div className="h-44 w-44 rounded-full border border-accent/20 bg-gradient-to-br from-accent/10 to-glow-purple/10 blur-sm" />
    </div>
  ),
});

export function Skills() {
  return (
    <section
      id="skills"
      className="relative section-padding"
      aria-labelledby="skills-title"
    >
      <div className="container-wide">
        <SectionHeading
          index="04."
          title="Skills & toolkit"
          description="A non-exhaustive map of what I've worked with — orbiting in 3D, then broken down by category."
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square w-full lg:col-span-5"
          >
            <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-radial from-accent/20 via-glow-purple/10 to-transparent blur-2xl" />
            <SkillsSphere className="h-full w-full" />
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <GlassCard className="h-full p-5">
                  <h3 className="font-display text-base font-semibold text-ink">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-dim">
                    {cat.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3">
                    {cat.skills.map((s, j) => (
                      <ProgressRing
                        key={s.name}
                        label={s.name}
                        value={s.level}
                        size={72}
                        stroke={5}
                        delay={j * 0.05}
                      />
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
