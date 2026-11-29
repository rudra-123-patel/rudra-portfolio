"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, MOTION_CONFIG, useGSAP } from "@/lib/gsap";
import { contactData } from "@/data/portfolio";
import { siteConfig } from "@/data/site";

const MAILTO_HREF = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
  siteConfig.emailSubject
)}`;

function copyWithExecCommandFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const success = document.execCommand("copy");
  document.body.removeChild(textarea);
  return success;
}

export function ContactSection() {
  const sectionRef = useRef(null);
  const timeoutRef = useRef(null);
  const [copyStatus, setCopyStatus] = useState("idle");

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

        tl.from("[data-contact-eyebrow]", {
          y: 12,
          opacity: 0,
          duration: 0.5,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-contact-heading]",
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
            "[data-contact-item]",
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "-=0.45"
          )
          .from(
            "[data-contact-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.75,
              ease: "power3.inOut",
              clearProps: "transform",
            },
            "-=0.45"
          )
          .from(
            "[data-contact-social]",
            {
              y: 12,
              opacity: 0,
              duration: 0.55,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "-=0.45"
          );
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const scheduleStatusReset = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
    }, 3000);
  };

  const handleCopyEmail = async () => {
    try {
      if (
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        await navigator.clipboard.writeText(siteConfig.email);
        setCopyStatus("copied");
        scheduleStatusReset();
        return;
      }

      const fallbackWorked = copyWithExecCommandFallback(siteConfig.email);
      setCopyStatus(fallbackWorked ? "copied" : "error");
      scheduleStatusReset();
    } catch {
      try {
        const fallbackWorked = copyWithExecCommandFallback(siteConfig.email);
        setCopyStatus(fallbackWorked ? "copied" : "error");
      } catch {
        setCopyStatus("error");
      }
      scheduleStatusReset();
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="overflow-x-clip border-t border-border/80 bg-surface/25"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="max-w-4xl space-y-10 sm:space-y-12">
          {/* Closing Editorial Invitation */}
          <div className="space-y-6">
            <div
              data-contact-eyebrow
              className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase"
            >
              <span className="tabular-nums text-accent">05</span>
              <span className="h-px w-8 bg-border" aria-hidden="true" />
              <span className="text-muted">Contact</span>
            </div>

            <div className="overflow-hidden">
              <h2
                id="contact-heading"
                data-contact-heading
                className="text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl"
              >
                {contactData.heading}
              </h2>
            </div>

            <p
              data-contact-item
              className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed"
            >
              {contactData.description}
            </p>
          </div>

          {/* Primary Email Action */}
          <div data-contact-item className="space-y-3">
            <div>
              <a
                href={MAILTO_HREF}
                aria-label={`Send an email to ${siteConfig.email}`}
                className="group inline-flex items-baseline gap-2.5 break-all text-xl font-medium tracking-[-0.02em] text-foreground transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:break-normal sm:text-3xl lg:text-4xl"
              >
                <span className="underline decoration-border decoration-1 underline-offset-8 transition-colors duration-200 group-hover:decoration-accent">
                  {siteConfig.email}
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transform-none sm:h-6 sm:w-6"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="cursor-pointer font-mono text-xs tracking-widest text-muted uppercase transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {copyStatus === "copied" ? "Copied to clipboard" : "Copy email"}
              </button>

              <span role="status" aria-live="polite" className="text-xs">
                {copyStatus === "error" && (
                  <span className="text-muted">
                    Clipboard unavailable — copy{" "}
                    <span className="font-mono text-foreground">
                      {siteConfig.email}
                    </span>
                  </span>
                )}
              </span>
            </div>
          </div>

          {/* Visual Separator Between Primary Invitation and Social Links */}
          <div
            data-contact-rule
            className="h-px w-full bg-border/80"
            aria-hidden="true"
          />

          {/* Secondary Editorial Social Text Links */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p
              data-contact-social
              className="font-mono text-xs tracking-widest text-muted uppercase"
            >
              Elsewhere
            </p>

            <div className="flex flex-wrap items-center gap-8 sm:gap-12">
              <a
                data-contact-social
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Rudra Patel's GitHub profile in a new tab"
                className="group inline-flex items-center gap-1.5 text-base font-medium text-foreground transition-all duration-200 hover:translate-x-0.5 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transform-none sm:text-lg"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>

              <a
                data-contact-social
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Rudra Patel's LinkedIn profile in a new tab"
                className="group inline-flex items-center gap-1.5 text-base font-medium text-foreground transition-all duration-200 hover:translate-x-0.5 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transform-none sm:text-lg"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
