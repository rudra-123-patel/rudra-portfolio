"use client";

import { useRef } from "react";
import { gsap, MOTION_CONFIG, useGSAP } from "@/lib/gsap";
import { experienceData } from "@/data/portfolio";

export function ExperienceSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: MOTION_CONFIG.ease },
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
          },
        });

        tl.from("[data-exp-header]", {
          y: 16,
          opacity: 0,
          duration: 0.6,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-exp-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.inOut",
              clearProps: "transform",
            },
            "-=0.35"
          )
          .from(
            "[data-exp-item]",
            {
              y: 14,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "-=0.5"
          );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="overflow-x-clip border-t border-border/80"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div data-exp-header className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
              <span className="tabular-nums text-accent">04</span>
              <span className="h-px w-8 bg-border" aria-hidden="true" />
              <span className="text-muted">Experience</span>
            </div>

            <h2
              id="experience-heading"
              className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl"
            >
              Experience
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div
              data-exp-rule
              className="h-px w-full bg-border/80"
              aria-hidden="true"
            />

            <div className="divide-y divide-border/80">
              {experienceData.map((entry) => (
                <article
                  key={`${entry.company}-${entry.period}`}
                  className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div
                    data-exp-item
                    className="space-y-1 font-mono text-xs text-muted sm:col-span-4"
                  >
                    <p className="tracking-wide uppercase">{entry.period}</p>
                    <p>{entry.location}</p>
                  </div>

                  <div className="space-y-3 sm:col-span-8">
                    <div data-exp-item>
                      <h3 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                        {entry.company}
                      </h3>
                      <p className="mt-1 text-base font-medium text-accent sm:text-lg">
                        {entry.role}
                      </p>
                    </div>

                    {entry.summary && (
                      <p
                        data-exp-item
                        className="max-w-xl text-sm leading-relaxed text-muted sm:text-base"
                      >
                        {entry.summary}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div
              data-exp-rule
              className="h-px w-full bg-border/80"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
