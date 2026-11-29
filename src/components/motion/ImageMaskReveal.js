"use client";

import { useRef } from "react";
import { gsap, MOTION_CONFIG, useGSAP } from "@/lib/gsap";

export function ImageMaskReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
}) {
  const frameRef = useRef(null);

  useGSAP(
    () => {
      const frame = frameRef.current;
      if (!frame) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const media = frame.querySelector("[data-mask-media]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: frame,
            start: "top 86%",
            once: true,
          },
          delay,
        });

        tl.fromTo(
          frame,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration,
            ease: "power3.inOut",
            clearProps: "clipPath",
          }
        );

        if (media) {
          tl.from(
            media,
            {
              scale: 1.06,
              duration: duration + 0.15,
              ease: MOTION_CONFIG.ease,
              clearProps: "transform",
            },
            0
          );
        }
      });
    },
    { scope: frameRef }
  );

  return (
    <div ref={frameRef} className={className}>
      {children}
    </div>
  );
}
