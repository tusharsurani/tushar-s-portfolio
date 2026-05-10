"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import dynamic from "next/dynamic";
import { TypingEffect } from "./ui/TypingEffect";
import { ROLES } from "@/lib/constants";
import { personalInfo } from "@/lib/data";

const ParticleField = dynamic(() => import("./3D/ParticleField"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-hero-glow opacity-50" />,
});

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <ParticleField className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-0 bg-grid-fade" />
      </div>

      <div className="container-wide relative z-10 flex flex-col gap-6 pt-24">
        <motion.span
          variants={fade}
          custom={0.05}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 self-start font-mono text-sm text-accent"
        >
          <span className="h-px w-8 bg-accent/60" />
          Hi, my name is
        </motion.span>

        <motion.h1
          variants={fade}
          custom={0.15}
          initial="hidden"
          animate="show"
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="block text-gradient-mono">{personalInfo.name}.</span>
          <span className="mt-2 block text-balance text-3xl text-ink-dim sm:text-4xl md:text-5xl lg:text-6xl">
            I build intelligence into data.
          </span>
        </motion.h1>

        <motion.div
          variants={fade}
          custom={0.3}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-base text-ink-dim sm:text-lg"
        >
          <span className="text-accent">{">_"}</span>
          <TypingEffect words={ROLES} className="text-ink" />
        </motion.div>

        <motion.p
          variants={fade}
          custom={0.42}
          initial="hidden"
          animate="show"
          className="max-w-2xl text-balance text-base leading-relaxed text-ink-dim md:text-lg"
        >
          {personalInfo.tagline} I work at the intersection of statistics,
          machine learning, and clean engineering — turning messy datasets into
          products people actually use.
        </motion.p>

        <motion.div
          variants={fade}
          custom={0.55}
          initial="hidden"
          animate="show"
          className="mt-2 flex flex-wrap items-center gap-3"
        >
          <a href="#projects" className="btn-primary">
            View Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
          <span className="ml-1 inline-flex items-center gap-1.5 text-xs text-ink-dim">
            <MapPin className="h-3.5 w-3.5" />
            {personalInfo.location}
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ink-dim hover:text-accent"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Scroll
          </span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
