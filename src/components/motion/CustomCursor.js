"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const HIDE_CURSOR_SELECTOR = [
  "[data-cursor-suppress]",
  "[data-cursor-hide]",
  "[data-project-row]",
  "[data-about-entry]",
  "[data-skill-item]",
  "a",
  "button",
  "[role='button']",
  "input",
  "textarea",
  "select",
  "summary",
  "label[for]",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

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
          let isHidden = true;
          let lastX = 0;
          let lastY = 0;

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

          const setDotHidden = (nextHidden) => {
            if (nextHidden === isHidden) return;
            isHidden = nextHidden;

            gsap.to(dot, {
              scale: nextHidden ? 0 : 1,
              opacity: nextHidden ? 0 : 1,
              duration: 0.18,
              ease: "power2.out",
              overwrite: "auto",
            });
          };

          const checkTarget = (target) => {
            const el = target instanceof Element ? target : null;
            return Boolean(el?.closest(HIDE_CURSOR_SELECTOR));
          };

          const onPointerMove = (event) => {
            if (event.pointerType && event.pointerType !== "mouse") return;

            lastX = event.clientX;
            lastY = event.clientY;
            const nextHidden = checkTarget(event.target);

            if (!hasMoved) {
              hasMoved = true;
              gsap.set(dot, { x: lastX, y: lastY });
              setDotHidden(nextHidden);
              return;
            }

            xTo(lastX);
            yTo(lastY);
            setDotHidden(nextHidden);
          };

          const onPointerOver = (event) => {
            if (!hasMoved) return;
            if (event.pointerType && event.pointerType !== "mouse") return;
            setDotHidden(checkTarget(event.target));
          };

          const onScroll = () => {
            if (!hasMoved) return;
            const el = document.elementFromPoint(lastX, lastY);
            setDotHidden(checkTarget(el));
          };

          const hideCursor = () => {
            hasMoved = false;
            setDotHidden(true);
          };

          window.addEventListener("pointermove", onPointerMove, {
            passive: true,
          });
          document.addEventListener("pointerover", onPointerOver, {
            passive: true,
          });
          window.addEventListener("scroll", onScroll, { passive: true });
          document.addEventListener("mouseleave", hideCursor);
          window.addEventListener("blur", hideCursor);

          return () => {
            window.removeEventListener("pointermove", onPointerMove);
            document.removeEventListener("pointerover", onPointerOver);
            window.removeEventListener("scroll", onScroll);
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
