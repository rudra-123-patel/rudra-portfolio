"use client";

import { useRef } from "react";
import { gsap, MOTION_CONFIG, useGSAP } from "@/lib/gsap";
import { skillCategories } from "@/data/portfolio";

export function SkillsSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-skills-header]", {
          y: 16,
          opacity: 0,
          duration: 0.65,
          ease: MOTION_CONFIG.ease,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
          },
        });

        const rows = section.querySelectorAll("[data-skill-row]");
        rows.forEach((row) => {
          const label = row.querySelector("[data-skill-label]");
          const items = row.querySelectorAll("[data-skill-item]");

          const tl = gsap.timeline({
            defaults: { ease: MOTION_CONFIG.ease },
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              once: true,
            },
          });

          if (label) {
            tl.from(label, {
              y: 12,
              opacity: 0,
              duration: 0.5,
              clearProps: "transform,opacity",
            });
          }

          if (items.length > 0) {
            tl.from(
              items,
              {
                y: 10,
                opacity: 0,
                duration: 0.45,
                stagger: 0.04,
                clearProps: "transform,opacity",
              },
              label ? "-=0.32" : 0
            );
          }
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="overflow-x-clip border-t border-border/80"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-22">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div data-skills-header className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
              <span className="tabular-nums text-accent">02</span>
              <span className="h-px w-8 bg-border" aria-hidden="true" />
              <span className="text-muted">Skills</span>
            </div>

            <h2
              id="skills-heading"
              className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl"
            >
              Capabilities &amp; Stack
            </h2>

            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Technologies and tools I work with to build modern, responsive
              interfaces and full-stack web applications.
            </p>
          </div>

          <div className="divide-y divide-border/80 border-y border-border/80 lg:col-span-8">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                data-skill-row
                className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-6"
              >
                <h3
                  data-skill-label
                  className="font-mono text-xs tracking-widest text-muted uppercase sm:col-span-4"
                >
                  {category.title}
                </h3>

                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:col-span-8">
                  {category.items.map((skill, skillIndex) => (
                    <li
                      key={skill}
                      data-skill-item
                      className="group inline-flex items-center gap-5"
                    >
                      <span className="relative text-sm font-medium tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent sm:text-base">
                        {skill}
                      </span>
                      {skillIndex < category.items.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-border transition-colors duration-200 group-hover:bg-accent/60"
                        />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
