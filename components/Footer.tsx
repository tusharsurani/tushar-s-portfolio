"use client";

import { ArrowUp } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-navy/40">
      <div className="container-wide flex flex-col items-center gap-6 py-10 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-1 md:items-start">
          <span className="font-mono text-xs text-ink-dim">
            Designed &amp; built by{" "}
            <span className="text-accent">{personalInfo.name}</span>
          </span>
          <span className="font-mono text-[11px] text-ink-dim/70">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-3">
          {personalInfo.socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={
                href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              aria-label={label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-ink-dim transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-md border border-accent/40 text-accent transition-all hover:-translate-y-0.5 hover:bg-accent/10"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
