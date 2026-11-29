"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { gsap, MOTION_CONFIG, useGSAP } from "@/lib/gsap";
import { heroData } from "@/data/portfolio";
import { siteConfig } from "@/data/site";
import { MagneticButton } from "@/components/motion/MagneticButton";

function SplitWord({ text, animated = true }) {
  return (
    <span aria-hidden="true" className="inline-flex overflow-hidden">
      {text.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          data-hero-char={animated ? true : undefined}
          className={
            animated ? "inline-block will-change-transform" : "inline-block"
          }
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export function HeroSection() {
  const heroRef = useRef(null);
  const headingRef = useRef(null);
  const spotlightRef = useRef(null);

  useGSAP(
    () => {
      const container = heroRef.current;
      const heading = headingRef.current;
      const spotlight = spotlightRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: MOTION_CONFIG.ease },
        });

        tl.from("[data-hero-top]", {
          y: 12,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-hero-char]",
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.75,
              stagger: 0.032,
              ease: "power4.out",
              clearProps: "transform,opacity",
            },
            "-=0.25"
          )
          .from(
            "[data-hero-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.85,
              ease: "power3.inOut",
              clearProps: "transform",
            },
            "-=0.45"
          )
          .from(
            "[data-hero-intro]",
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "-=0.5"
          );

        gsap.to("[data-hero-scroll-fade]", {
          y: -24,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          if (!heading || !spotlight) return;

          const state = { x: 0, y: 0, r: 0 };
          let isActive = false;

          const applyMask = () => {
            spotlight.style.setProperty("--mx", `${state.x.toFixed(1)}px`);
            spotlight.style.setProperty("--my", `${state.y.toFixed(1)}px`);
            spotlight.style.setProperty("--mr", `${state.r.toFixed(1)}px`);
            spotlight.style.opacity = state.r <= 0.5 ? "0" : "1";
          };

          const xTo = gsap.quickTo(state, "x", {
            duration: 0.24,
            ease: "power3.out",
            onUpdate: applyMask,
          });
          const yTo = gsap.quickTo(state, "y", {
            duration: 0.24,
            ease: "power3.out",
            onUpdate: applyMask,
          });
          const rTo = gsap.quickTo(state, "r", {
            duration: 0.3,
            ease: "power3.out",
            onUpdate: applyMask,
          });

          const getCoords = (event) => {
            const rect = heading.getBoundingClientRect();
            return {
              x: event.clientX - rect.left,
              y: event.clientY - rect.top,
            };
          };

          const onEnter = (event) => {
            const { x, y } = getCoords(event);
            isActive = true;
            state.x = x;
            state.y = y;
            applyMask();
            xTo(x);
            yTo(y);
            rTo(60);
          };

          const onMove = (event) => {
            const { x, y } = getCoords(event);
            if (!isActive) {
              isActive = true;
              state.x = x;
              state.y = y;
              applyMask();
              rTo(60);
            }
            xTo(x);
            yTo(y);
          };

          const onLeave = () => {
            isActive = false;
            rTo(0);
          };

          heading.addEventListener("mouseenter", onEnter);
          heading.addEventListener("mousemove", onMove);
          heading.addEventListener("mouseleave", onLeave);

          return () => {
            heading.removeEventListener("mouseenter", onEnter);
            heading.removeEventListener("mousemove", onMove);
            heading.removeEventListener("mouseleave", onLeave);
            gsap.killTweensOf(state);
            spotlight.style.opacity = "0";
          };
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="mx-auto max-w-6xl overflow-x-clip px-5 pt-6 pb-2 sm:px-6 sm:pt-12 sm:pb-4"
    >
      <div data-hero-scroll-fade className="space-y-5 sm:space-y-8">
        {/* Location: centered on mobile, aligned with editorial heading axis on tablet/desktop */}
        <div
          data-hero-top
          className="flex items-center justify-center gap-3 border-b border-border/80 pb-3 sm:justify-start sm:gap-4 sm:pl-[15%] lg:pl-[19%]"
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span className="font-mono text-xs tracking-widest text-muted uppercase">
            {heroData.location}
          </span>
        </div>

        {/* Asymmetric Editorial Name (centered on mobile, desktop/tablet preserved) */}
        <div className="py-3 sm:py-8">
          <h1
            ref={headingRef}
            data-cursor-suppress="true"
            className="relative overflow-hidden text-center text-[clamp(2.85rem,13.5vw,4rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-foreground select-none sm:text-left sm:text-[clamp(2.65rem,11.5vw,8.75rem)] sm:leading-[0.88] sm:select-auto"
          >
            <span className="sr-only">{heroData.name}</span>

            {/* Base Theme Layer */}
            <span className="block sm:pl-[17%] lg:pl-[23%]">
              <SplitWord text={heroData.firstName} />
            </span>
            <span className="mt-1.5 block sm:mt-2 sm:pl-[29%] lg:pl-[38%]">
              <SplitWord text={heroData.lastName} />
              <span
                data-hero-intro
                className="ml-2 inline-block h-2.5 w-2.5 rounded-full bg-accent align-baseline sm:ml-3.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </span>

            {/* Opposite-Theme Spotlight Layer (sharp circular window clipped to heading) */}
            <span
              ref={spotlightRef}
              aria-hidden="true"
              style={{
                opacity: 0,
                clipPath:
                  "circle(var(--mr, 0px) at var(--mx, 50%) var(--my, 50%))",
                WebkitClipPath:
                  "circle(var(--mr, 0px) at var(--mx, 50%) var(--my, 50%))",
              }}
              className="pointer-events-none absolute inset-0 select-none bg-[#101114] text-[#F5F5F5] dark:bg-[#FAFAFA] dark:text-[#18181B]"
            >
              <span className="block sm:pl-[17%] lg:pl-[23%]">
                <SplitWord text={heroData.firstName} animated={false} />
              </span>
              <span className="mt-1.5 block sm:mt-2 sm:pl-[29%] lg:pl-[38%]">
                <SplitWord text={heroData.lastName} animated={false} />
                <span className="ml-2 inline-block h-2.5 w-2.5 rounded-full bg-[#8B5CF6] align-baseline sm:ml-3.5 sm:h-4 sm:w-4 dark:bg-[#7C3AED]" />
              </span>
            </span>
          </h1>
        </div>

        {/* Hairline Divider */}
        <div
          data-hero-rule
          className="h-px w-full bg-border"
          aria-hidden="true"
        />

        {/* Two-Column Editorial Introduction */}
        <div className="grid gap-6 pt-0 sm:gap-8 sm:pt-1 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div data-hero-intro className="space-y-2 sm:space-y-3 lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-accent uppercase">
              00 / Identity
            </p>
            <p className="text-base font-medium tracking-tight text-foreground sm:text-xl">
              {heroData.role}
            </p>
            <p className="text-sm leading-relaxed text-muted">
              Based in {heroData.location}. Focused on clean interfaces, subtle
              motion, and reliable web engineering.
            </p>
          </div>

          <div className="space-y-5 sm:space-y-7 lg:col-span-7">
            <p
              data-hero-intro
              className="max-w-2xl text-[1.0625rem] leading-[1.6] font-normal tracking-[-0.015em] text-foreground sm:text-2xl sm:leading-relaxed"
            >
              {heroData.description}
            </p>

            {/* Focused Hero Actions */}
            <div
              data-hero-intro
              className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-3"
            >
              <MagneticButton className="col-span-2 w-full sm:col-span-1 sm:w-auto">
                <Link
                  href="#projects"
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors duration-200 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none sm:min-h-0 sm:w-auto sm:justify-start"
                >
                  <span>View Selected Work</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <Link
                href="#contact"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent/50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none sm:min-h-0 sm:w-auto sm:justify-start sm:px-5"
              >
                <span>Contact Me</span>
              </Link>

              <MagneticButton
                strength={0.18}
                maxOffset={5}
                className="w-full sm:w-auto"
              >
                <a
                  href={siteConfig.links.resume}
                  download={siteConfig.links.resumeFilename}
                  aria-label="Download Rudra Patel's resume as PDF"
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent/50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none sm:min-h-0 sm:w-auto sm:justify-start"
                >
                  <Download
                    className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                  <span>Resume</span>
                </a>
              </MagneticButton>
            </div>

            {/* Simple Editorial Social Links */}
            <div
              data-hero-intro
              className="flex flex-wrap items-center gap-6 border-t border-border/70 pt-4 text-sm text-muted"
            >
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 py-1 transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:py-0"
              >
                <span className="underline decoration-border underline-offset-4 transition-colors group-hover:decoration-accent">
                  GitHub
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 py-1 transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:py-0"
              >
                <span className="underline decoration-border underline-offset-4 transition-colors group-hover:decoration-accent">
                  LinkedIn
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Divider Separating Hero from About */}
      <div
        data-hero-intro
        className="mt-10 h-px w-full bg-border/80 sm:mt-16"
        aria-hidden="true"
      />
    </section>
  );
}
