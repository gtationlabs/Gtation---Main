"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { ScrollSmoother as ScrollSmootherInstance } from "gsap/ScrollSmoother";
import { gsap, MOTION_QUERIES, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * GSAP ScrollSmoother around the page content. Only active on ≥1200px non-touch screens
 * without reduced motion, and only downloaded there. Fixed UI (header, back-to-top) must live
 * outside this wrapper.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const smootherRef = useRef<ScrollSmootherInstance | null>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.desktopFine, () => {
        let cancelled = false;
        void import("gsap/ScrollSmoother").then(({ ScrollSmoother }) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollSmoother);
          smootherRef.current = ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 1.5,
            effects: true,
            smoothTouch: 0.1,
          });
          document.documentElement.dataset.smooth = "on";
          // Pins and sidebars set up before the smoother existed need to re-measure.
          window.dispatchEvent(new Event("gt:smooth"));
          ScrollTrigger.refresh();
        });
        return () => {
          cancelled = true;
          smootherRef.current?.kill();
          smootherRef.current = null;
          delete document.documentElement.dataset.smooth;
        };
      });
      return () => mm.revert();
    },
    { scope: wrapper },
  );

  // New route: jump to top and recalculate every trigger once the new page has rendered.
  useEffect(() => {
    smootherRef.current?.scrollTop(0);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
