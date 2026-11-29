"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  maxOffset = 7,
}) {
  const wrapperRef = useRef(null);

  useGSAP(
    () => {
      const el = wrapperRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          const xTo = gsap.quickTo(el, "x", {
            duration: 0.35,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: 0.35,
            ease: "power3.out",
          });

          const onMove = (event) => {
            const rect = el.getBoundingClientRect();
            const relX = event.clientX - (rect.left + rect.width / 2);
            const relY = event.clientY - (rect.top + rect.height / 2);
            const nextX = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
            const nextY = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
            xTo(nextX);
            yTo(nextY);
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);

          return () => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
            gsap.set(el, { clearProps: "transform" });
          };
        }
      );
    },
    { scope: wrapperRef }
  );

  return (
    <div ref={wrapperRef} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
