"use client";

import { useRef } from "react";
import { gsap, MOTION_CONFIG, useGSAP } from "@/lib/gsap";
import { aboutData } from "@/data/portfolio";

export function AboutSection() {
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
            start: "top 82%",
            once: true,
          },
        });

        tl.from("[data-about-eyebrow]", {
          y: 12,
          opacity: 0,
          duration: 0.5,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-about-heading]",
            {
              yPercent: 100,
              opacity: 0,
              duration: 0.75,
              ease: "power4.out",
              clearProps: "transform,opacity",
            },
            "-=0.3"
          )
          .from(
            "[data-about-paragraph]",
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            "-=0.45"
          )
          .from(
            "[data-about-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.7,
              stagger: 0.06,
              ease: "power3.inOut",
              clearProps: "transform",
            },
            "-=0.55"
          )
          .from(
            "[data-about-entry]",
            {
              y: 14,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "-=0.6"
          );

        gsap.to("[data-about-drift]", {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* Left Column: Eyebrow, Statement, Personal Paragraphs */}
        <div className="space-y-7 lg:col-span-7">
          <div
            data-about-eyebrow
            className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase"
          >
            <span className="tabular-nums text-accent">01</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <span className="text-muted">About</span>
          </div>

          <div className="overflow-hidden">
            <h2
              id="about-heading"
              data-about-heading
              className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl"
            >
              {aboutData.heading}
            </h2>
          </div>

          <div className="max-w-2xl space-y-5 pt-1 text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
            {aboutData.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                data-about-paragraph
                className={index === 0 ? "text-foreground" : "text-muted"}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Right Column: Structured Editorial Metadata */}
        <div data-about-drift className="lg:col-span-5 lg:pt-10">
          <div
            data-about-rule
            className="h-px w-full bg-border/80"
            aria-hidden="true"
          />

          <dl className="divide-y divide-border/80">
            {aboutData.details.map((detail) => (
              <div
                key={detail.label}
                data-about-entry
                className="group grid gap-1.5 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <dt className="font-mono text-xs tracking-wider text-muted uppercase sm:col-span-4">
                  {detail.label}
                </dt>
                <dd className="sm:col-span-8">
                  <p className="text-sm font-medium text-foreground transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none sm:text-base">
                    {detail.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {detail.meta}
                  </p>
                </dd>
              </div>
            ))}
          </dl>

          <div
            data-about-rule
            className="h-px w-full bg-border/80"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
