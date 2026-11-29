"use client";

import { useRef } from "react";
import { gsap, MOTION_CONFIG, useGSAP } from "@/lib/gsap";

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = MOTION_CONFIG.yOffset,
  duration = MOTION_CONFIG.duration,
  staggerSelector = null,
  stagger = MOTION_CONFIG.stagger,
  scroll = false,
  as: Component = "div",
  ...rest
}) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = staggerSelector
          ? container.querySelectorAll(staggerSelector)
          : container;

        if (!targets || (targets.length !== undefined && targets.length === 0)) {
          return;
        }

        const animationConfig = {
          y,
          opacity: 0,
          duration,
          delay,
          ease: MOTION_CONFIG.ease,
          clearProps: "transform,opacity",
        };

        if (staggerSelector) {
          animationConfig.stagger = stagger;
        }

        if (scroll) {
          animationConfig.scrollTrigger = {
            trigger: container,
            start: MOTION_CONFIG.scrollStart,
            once: true,
          };
        }

        gsap.from(targets, animationConfig);
      });
    },
    { scope: containerRef }
  );

  return (
    <Component ref={containerRef} className={className} {...rest}>
      {children}
    </Component>
  );
}
