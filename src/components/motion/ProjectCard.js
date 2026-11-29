"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function ProjectCard({ children, className = "" }) {
  const rowRef = useRef(null);

  useGSAP(
    () => {
      const row = rowRef.current;
      if (!row) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(row, {
          opacity: 0,
          y: 20,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            once: true,
          },
        });
      });

      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          const image = row.querySelector("[data-project-image]");
          const title = row.querySelector("[data-project-title]");

          const onEnter = () => {
            if (image) {
              gsap.to(image, {
                scale: 1.03,
                duration: 0.45,
                ease: "power2.out",
                overwrite: "auto",
              });
            }

            if (title) {
              gsap.to(title, {
                x: 6,
                duration: 0.3,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          };

          const onLeave = () => {
            if (image) {
              gsap.to(image, {
                scale: 1,
                duration: 0.4,
                ease: "power2.out",
                overwrite: "auto",
                clearProps: "transform",
              });
            }

            if (title) {
              gsap.to(title, {
                x: 0,
                duration: 0.3,
                ease: "power2.out",
                overwrite: "auto",
                clearProps: "transform",
              });
            }
          };

          row.addEventListener("mouseenter", onEnter);
          row.addEventListener("mouseleave", onLeave);

          return () => {
            row.removeEventListener("mouseenter", onEnter);
            row.removeEventListener("mouseleave", onLeave);
          };
        }
      );
    },
    { scope: rowRef }
  );

  return (
    <article ref={rowRef} data-project-row className={className}>
      {children}
    </article>
  );
}
