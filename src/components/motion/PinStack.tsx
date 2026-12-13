"use client";

import { useRef } from "react";
import { gsap, MOTION_QUERIES, onSmoothReady, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Stacked panels (template `.project-panel`): on ≥1200px each child marked
 * [data-pin-panel] pins at 10% from the top and the next one scrolls over it.
 */
export function PinStack({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const wrapper = ref.current;
      if (!wrapper) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.desktopFine, (ctx) =>
        onSmoothReady(() =>
          ctx.add(() => {
            const panels = gsap.utils.toArray<HTMLElement>("[data-pin-panel]", wrapper);
            panels.forEach((panel) => {
              ScrollTrigger.create({
                trigger: panel,
                pin: panel,
                start: "top 10%",
                end: "bottom 65%",
                endTrigger: wrapper,
                pinSpacing: false,
              });
            });
          }),
        ),
      );
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
