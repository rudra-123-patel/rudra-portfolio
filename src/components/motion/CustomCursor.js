"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function CustomCursor() {
  const dotRef = useRef(null);

  useGSAP(
    () => {
      const dot = dotRef.current;
      if (!dot) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          let hasMoved = false;
          let isSuppressed = false;
          let isInteractive = false;

          gsap.set(dot, {
            xPercent: -50,
            yPercent: -50,
            scale: 0,
            opacity: 0,
          });

          const xTo = gsap.quickTo(dot, "x", {
            duration: 0.22,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(dot, "y", {
            duration: 0.22,
            ease: "power3.out",
          });

          const syncDotVisual = () => {
            if (isSuppressed) {
              gsap.to(dot, {
                scale: 0,
                opacity: 0,
                duration: 0.16,
                ease: "power2.out",
                overwrite: "auto",
              });
              return;
            }

            gsap.to(dot, {
              scale: isInteractive ? 1.75 : 1,
              opacity: isInteractive ? 0.85 : 1,
              duration: 0.2,
              ease: "power2.out",
              overwrite: "auto",
            });
          };

          const onMouseMove = (event) => {
            const target = event.target instanceof Element ? event.target : null;
            const nextSuppressed = Boolean(
              target?.closest("[data-cursor-suppress]")
            );
            const nextInteractive =
              !nextSuppressed &&
              Boolean(target?.closest("a, button, [role='button']"));

            if (!hasMoved) {
              hasMoved = true;
              gsap.set(dot, { x: event.clientX, y: event.clientY });
              isSuppressed = nextSuppressed;
              isInteractive = nextInteractive;
              syncDotVisual();
              return;
            }

            xTo(event.clientX);
            yTo(event.clientY);

            if (
              nextSuppressed !== isSuppressed ||
              nextInteractive !== isInteractive
            ) {
              isSuppressed = nextSuppressed;
              isInteractive = nextInteractive;
              syncDotVisual();
            }
          };

          const hideCursor = () => {
            hasMoved = false;
            isSuppressed = false;
            isInteractive = false;
            gsap.to(dot, {
              scale: 0,
              opacity: 0,
              duration: 0.18,
              ease: "power2.out",
              overwrite: "auto",
            });
          };

          window.addEventListener("mousemove", onMouseMove, { passive: true });
          document.addEventListener("mouseleave", hideCursor);
          window.addEventListener("blur", hideCursor);

          return () => {
            window.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseleave", hideCursor);
            window.removeEventListener("blur", hideCursor);
            gsap.killTweensOf(dot);
            gsap.set(dot, { clearProps: "all" });
          };
        }
      );
    },
    { scope: dotRef }
  );

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 h-2 w-2 rounded-full bg-accent opacity-0"
    />
  );
}
