"use client";

import { motion } from "framer-motion";
import { Download, GraduationCap } from "lucide-react";
import Image from "next/image";
import { aboutSkills, personalInfo } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { SkillBar } from "./ui/SkillBar";

export function About() {
  return (
    <section
      id="about"
      className="relative section-padding"
      aria-labelledby="about-title"
    >
      <div className="container-wide">
        <SectionHeading
          index="01."
          title="About me"
          description="A quick introduction to who I am, what I do, and the toolkit I rely on every day."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photo + animated 3D border */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="group relative perspective-1000">
              <motion.div
                whileHover={{ rotateY: -6, rotateX: 4 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="relative aspect-[4/5] preserve-3d"
              >
                {/* Glow */}
                <div className="absolute -inset-3 -z-10 rounded-2xl bg-gradient-to-br from-accent/30 via-glow-purple/20 to-transparent opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-90" />

                {/* Animated border */}
                <span className="pointer-events-none absolute -inset-px rounded-2xl bg-[conic-gradient(from_180deg_at_50%_50%,#64FFDA_0%,#A78BFA_25%,transparent_50%,#64FFDA_100%)] opacity-60 [mask:linear-gradient(#000,#000)_content-box,linear-gradient(#000,#000)] [mask-composite:exclude] [padding:1px] animate-spin-slow" />

                {/* Photo */}
                <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                  <Image
                    src={personalInfo.avatarUrl}
                    alt={`Portrait of ${personalInfo.name}`}
                    fill
                    sizes="(max-width: 1024px) 320px, 420px"
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                </div>

                {/* Decorative outline frame */}
                <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl border border-accent/40" />
              </motion.div>
            </div>
          </motion.div>

          {/* Bio + skills + education */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 text-base leading-relaxed text-ink-dim"
            >
              <p>
                Hello! I'm{" "}
                <span className="text-accent">{personalInfo.name}</span> — a
                B.E. Computer Science graduate (Data Science specialisation)
                based in {personalInfo.location}. I love taking ideas from
                whiteboard to a working model in production.
              </p>
              <p>
                Most of my time is spent training models, exploring datasets,
                and shipping clean APIs that make those models useful. I'm
                fascinated by the way good data, careful evaluation and a
                little bit of UX can compound into products that feel almost
                magical.
              </p>
              <p>
                When I'm not at the keyboard, you'll find me reading research
                papers, sketching system designs, or hunting for the perfect
                cup of coffee.
              </p>
            </motion.div>

            {/* Skill bars */}
            <div className="mt-10">
              <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-accent">
                Toolkit
              </h3>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {aboutSkills.map((s, i) => (
                  <SkillBar
                    key={s.name}
                    name={s.name}
                    level={s.level}
                    delay={i * 0.06}
                  />
                ))}
              </div>
            </div>

            {/* Education snippet + Resume CTA */}
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-md border border-accent/30 bg-accent/5 text-accent">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">
                    B.E. in Computer Science Engineering
                  </p>
                  <p className="text-xs text-ink-dim">
                    Vidush Somany Institute of Technology & Research · 2023 – 2027
                  </p>
                </div>
              </motion.div>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
