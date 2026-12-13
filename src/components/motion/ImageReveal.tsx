"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_QUERIES, useGSAP } from "@/lib/gsap";

/** Template `.reveal`: the frame slides in from the left while the image counter-slides
 *  and scales from 1.3 to 1. */
export function ImageReveal({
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
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
          defaults: { duration: 1.5, ease: "power2.out" },
        });
        tl.set(el, { autoAlpha: 1 })
          .from(el, { xPercent: -100 })
          .from(img, { xPercent: 100, scale: 1.3, delay: -1.5 });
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
