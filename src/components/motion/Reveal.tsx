"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_QUERIES, useGSAP } from "@/lib/gsap";

type From = "bottom" | "top" | "left" | "right";

/** Fade in once from a direction when the element reaches 85% of the viewport. */
export function Reveal({
  children,
  from = "bottom",
  offset = 40,
  delay = 0,
  duration = 0.75,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  from?: From;
  offset?: number;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        const axis = from === "left" || from === "right" ? "x" : "y";
        const sign = from === "left" || from === "top" ? -1 : 1;
        gsap.from(el, {
          [axis]: offset * sign,
          autoAlpha: 0,
          duration,
          delay,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as React.Ref<never>} className={cn(className)}>
      {children}
    </Tag>
  );
}
