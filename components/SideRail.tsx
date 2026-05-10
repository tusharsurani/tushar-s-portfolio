"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";

export function SideRail() {
  return (
    <>
      {/* Left rail: socials */}
      <motion.aside
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed bottom-0 left-6 z-30 hidden flex-col items-center gap-5 xl:flex"
        aria-hidden
      >
        <ul className="pointer-events-auto flex flex-col items-center gap-4">
          {personalInfo.socials
            .filter((s) => s.label !== "Email")
            .map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-md text-ink-dim transition-all hover:-translate-y-1 hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            ))}
        </ul>
        <span className="h-24 w-px bg-gradient-to-b from-ink-dim/40 to-transparent" />
      </motion.aside>

      {/* Right rail: email */}
      <motion.aside
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed bottom-0 right-6 z-30 hidden flex-col items-center gap-5 xl:flex"
        aria-hidden
      >
        <a
          href={`mailto:${personalInfo.email}`}
          className="pointer-events-auto font-mono text-xs tracking-[0.2em] text-ink-dim transition-colors hover:-translate-y-1 hover:text-accent [writing-mode:vertical-rl]"
        >
          {personalInfo.email}
        </a>
        <span className="h-24 w-px bg-gradient-to-b from-ink-dim/40 to-transparent" />
      </motion.aside>
    </>
  );
}
