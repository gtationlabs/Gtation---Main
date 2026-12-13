"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_QUERIES, useGSAP } from "@/lib/gsap";

/** Image wrapper: the image starts at scale 1.3 and settles to 1 as it scrolls into view. */
export function ImageScale({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      const img = el?.querySelector("img");
      if (!el || !img) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        gsap.fromTo(
          img,
          { scale: 1.3 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}
