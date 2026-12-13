"use client";

import { useRef } from "react";
import { gsap, MOTION_QUERIES, SplitText, useGSAP } from "@/lib/gsap";

/** Template `.tz-itm-title`: characters fade from 30% to full opacity as you scroll past. */
export function ScrubText({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const target = ref.current?.firstElementChild;
      if (!target) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.splitText, () => {
        const split = SplitText.create(target, {
          type: "words,chars",
          charsClass: "split-char",
          autoSplit: true,
          aria: "auto",
          onSplit: (self) =>
            gsap.fromTo(
              self.chars,
              { opacity: 0.3 },
              {
                opacity: 1,
                stagger: 0.05,
                ease: "none",
                scrollTrigger: { trigger: target, start: "top 85%", end: "bottom 45%", scrub: 1 },
              },
            ),
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <div ref={ref}>{children}</div>;
}
