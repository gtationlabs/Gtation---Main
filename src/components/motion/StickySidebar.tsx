"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_QUERIES, onSmoothReady, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Sticky sidebar that also works inside ScrollSmoother (where CSS `position: sticky` cannot):
 * when smooth scrolling is active the sidebar is pinned with ScrollTrigger, otherwise plain CSS
 * sticky is used (desktop ≥992px only).
 */
export function StickySidebar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      const parent = el?.parentElement;
      if (!el || !parent) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.desktopFine, (ctx) =>
        onSmoothReady(() =>
          ctx.add(() => {
            const offset = 120;
            ScrollTrigger.create({
              trigger: el,
              start: `top ${offset}px`,
              endTrigger: parent,
              end: () => `bottom ${offset + el.offsetHeight}px`,
              pin: true,
              pinSpacing: false,
              invalidateOnRefresh: true,
            });
          }),
        ),
      );
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <aside
      ref={ref}
      className={cn("self-start lg:sticky lg:top-[120px] [html[data-smooth]_&]:static", className)}
    >
      {children}
    </aside>
  );
}
