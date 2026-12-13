"use client";

import { useRef } from "react";
import Image from "next/image";
import { Asterisk } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Orange band of large words scrolling left forever, with an image that follows the cursor
 *  (desktop mouse users only). */
export function TextMarquee({
  words,
  image,
}: {
  words: string[];
  image?: { src: string; alt: string };
}) {
  const band = useRef<HTMLDivElement>(null);
  const follower = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = band.current;
      const img = follower.current;
      if (!el || !img) return;
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1200px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(img, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
          const x = gsap.quickTo(img, "x", { duration: 0.4, ease: "power3" });
          const y = gsap.quickTo(img, "y", { duration: 0.4, ease: "power3" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            x(e.clientX - r.left);
            y(e.clientY - r.top);
          };
          const enter = () => gsap.to(img, { scale: 1, autoAlpha: 1, duration: 0.3 });
          const leave = () => gsap.to(img, { scale: 0, autoAlpha: 0, duration: 0.3 });
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerenter", enter);
          el.addEventListener("pointerleave", leave);
          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerenter", enter);
            el.removeEventListener("pointerleave", leave);
          };
        },
      );
      return () => mm.revert();
    },
    { scope: band },
  );

  const group = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-[30px] pr-[30px]"
    >
      {words.map((w) => (
        <li
          key={w}
          className="flex items-center gap-[30px] font-heading text-[32px] leading-none font-semibold text-on-theme capitalize sm:text-[40px] xl:gap-[50px]"
        >
          <Asterisk aria-hidden className="size-9 text-on-theme" strokeWidth={3} />
          {w}
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={band} className="marquee-hover relative overflow-hidden bg-theme py-[30px]">
      <div className="marquee-track flex w-max animate-[marquee-left_30s_linear_infinite]">
        {group(false)}
        {group(true)}
      </div>
      {image && (
        <div
          ref={follower}
          className="pointer-events-none absolute top-0 left-0 z-10 hidden w-[220px] xl:block"
          style={{ opacity: 0 }}
        >
          <Image src={image.src} alt="" width={440} height={300} className="rounded-sm" />
        </div>
      )}
    </div>
  );
}
