"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const MOTION_CONFIG = {
  duration: 0.7,
  ease: "power3.out",
  stagger: 0.08,
  yOffset: 20,
  scrollStart: "top 85%",
};

export function createReducedMotionMedia(callback) {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", callback);
  return mm;
}

export { gsap, ScrollTrigger, useGSAP };
