"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function PageTransition() {
  const overlayRef = useRef(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const handlePageShow = (event) => {
      if (event.persisted) {
        setIsDone(true);
      }
    };

    window.addEventListener("pageshow", handlePageShow);

    // Failsafe: never leave the visitor behind the overlay if animations fail.
    const safetyTimer = window.setTimeout(() => {
      setIsDone(true);
    }, 1800);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  useGSAP(
    () => {
      if (isDone) return;
      const overlay = overlayRef.current;
      if (!overlay) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const timer = window.setTimeout(() => setIsDone(true), 0);
        return () => window.clearTimeout(timer);
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          onComplete: () => setIsDone(true),
        });

        tl.from("[data-pt-word]", {
          yPercent: 110,
          opacity: 0,
          duration: 0.42,
          ease: "power3.out",
          clearProps: "transform,opacity",
        })
          .from(
            "[data-pt-dot]",
            {
              scale: 0,
              opacity: 0,
              duration: 0.28,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            "-=0.2"
          )
          .to(
            overlay,
            {
              yPercent: -100,
              duration: 0.52,
              ease: "power3.inOut",
              onStart: () => {
                overlay.style.pointerEvents = "none";
              },
            },
            "+=0.14"
          );
      });
    },
    { scope: overlayRef, dependencies: [isDone] }
  );

  if (isDone) return null;

  return (
    <div
      ref={overlayRef}
      data-page-loader="true"
      data-cursor-suppress="true"
      aria-hidden="true"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-background text-foreground"
    >
      <div className="flex items-center gap-3 overflow-hidden px-6">
        <span
          data-pt-word
          className="inline-block text-lg font-semibold tracking-[0.22em] text-foreground uppercase sm:text-2xl"
        >
          RUDRA PATEL
        </span>
        <span
          data-pt-dot
          className="inline-block h-2 w-2 rounded-full bg-accent"
        />
      </div>
    </div>
  );
}
