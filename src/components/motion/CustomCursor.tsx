"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const HOVER_SELECTOR = "a, button, [role='button'], input, select, textarea, label, [data-cursor]";

/** Dot + lagging ring that follow the mouse. Mouse users only; the native cursor stays visible. */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const d = dot.current;
      const r = ring.current;
      if (!d || !r) return;
      gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
      const dx = gsap.quickTo(d, "x", { duration: 0.1 });
      const dy = gsap.quickTo(d, "y", { duration: 0.1 });
      const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
      const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });

      const onMove = (e: PointerEvent) => {
        gsap.to([d, r], { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);
      };
      const onOver = (e: Event) => {
        const hovering = (e.target as Element | null)?.closest?.(HOVER_SELECTOR);
        gsap.to(r, { scale: hovering ? 1.6 : 1, duration: 0.3 });
        gsap.to(d, { scale: hovering ? 0 : 1, duration: 0.3 });
      };
      const onLeave = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.2 });

      window.addEventListener("pointermove", onMove);
      document.addEventListener("pointerover", onOver);
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerover", onOver);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => mm.revert();
  });

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998] hidden size-9 rounded-full border border-theme opacity-0 [@media(pointer:fine)]:block"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden size-2 rounded-full bg-theme opacity-0 [@media(pointer:fine)]:block"
      />
    </>
  );
}
