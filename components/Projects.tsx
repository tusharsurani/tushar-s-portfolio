"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  PROJECT_CATEGORIES,
  projects,
  type ProjectCategory,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ui/ProjectCard";
import { SectionHeading } from "./ui/SectionHeading";

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section
      id="projects"
      className="relative section-padding"
      aria-labelledby="projects-title"
    >
      <div className="container-wide">
        <SectionHeading
          index="02."
          title="Things I've built"
          description="A selection of recent work spanning machine learning, deep learning, data analysis, and the occasional web app."
        />

        {/* Filter chips */}
        <div className="mb-10 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = filter === cat;
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={active}
                className={cn("chip cursor-hover", active && "chip-active")}
              >
                {cat}
                <span className="font-mono text-[10px] text-ink-dim/70">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-sm text-ink-dim">
            Nothing here yet. Try another category.
          </p>
        ) : null}
      </div>
    </section>
  );
}
