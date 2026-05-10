"use client";

import { timeline } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { TimelineItem } from "./ui/TimelineItem";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative section-padding"
      aria-labelledby="experience-title"
    >
      <div className="container-wide">
        <SectionHeading
          index="03."
          title="Where I've been"
          description="A timeline of education, internships, certifications, and the academic projects that shaped my path."
        />

        <div className="relative">
          {/* Vertical line */}
          <span
            aria-hidden
            className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent md:left-1/2"
          />

          <div className="flex flex-col gap-12 md:gap-20">
            {timeline.map((entry, i) => (
              <TimelineItem
                key={`${entry.title}-${i}`}
                index={i}
                kind={entry.kind}
                title={entry.title}
                organisation={entry.organisation}
                period={entry.period}
                location={entry.location}
                description={entry.description}
                bullets={entry.bullets}
                icon={entry.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
