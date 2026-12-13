"use client";

import { useRef } from "react";
import { gsap, MOTION_QUERIES, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Character reveal for a heading (template `.text-anim`): chars slide in from x:20 with a
 * small stagger when the heading reaches 85% of the viewport (992px and up; smaller screens get
 * a plain fade-up, which is much cheaper). Wrap exactly one element.
 */
export function SplitReveal({ children }: { children: React.ReactNode }) {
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
            gsap.from(self.chars, {
              x: 20,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.03,
              ease: "power2.out",
              scrollTrigger: { trigger: target, start: "top 85%", once: true },
            }),
        });
        return () => split.revert();
      });
      mm.add(MOTION_QUERIES.mobileMotion, () => {
        gsap.from(target, {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: target, start: "top 90%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
