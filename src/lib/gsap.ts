"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/* Register GSAP plugins once, client-side only. ScrollSmoother is loaded on demand (desktop only). */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** Media conditions shared by all motion components. */
export const MOTION_QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  /** Per-character text effects (SplitText): layout-heavy, so tablets and up only. */
  splitText: "(min-width: 992px) and (prefers-reduced-motion: no-preference)",
  /** Small screens get a cheap whole-element fade instead of per-character effects. */
  mobileMotion: "(max-width: 991.98px) and (prefers-reduced-motion: no-preference)",
  /** Smooth scrolling and pinning: large screens with a mouse only. */
  desktopFine:
    "(min-width: 1200px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };

/**
 * Runs `cb` once ScrollSmoother is active (it is loaded on demand, and pins must be created
 * after it). Returns a cleanup that cancels the wait.
 */
export function onSmoothReady(cb: () => void) {
  if (document.documentElement.dataset.smooth) {
    cb();
    return () => {};
  }
  window.addEventListener("gt:smooth", cb, { once: true });
  return () => window.removeEventListener("gt:smooth", cb);
}
