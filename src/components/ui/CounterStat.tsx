"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** Counts from 0 to `value` once it is half visible. */
export function CounterStat({
  value,
  suffix = "",
  label,
  className,
  valueClassName,
  labelClassName,
  duration = 1600,
}: {
  value: number;
  suffix?: string;
  label?: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <div ref={ref} className={className}>
      <p
        className={cn(
          "font-heading text-[64px] leading-none font-semibold tracking-[-0.03em] text-header",
          valueClassName,
        )}
      >
        <span aria-hidden>
          {display}
          {suffix}
        </span>
        <span className="sr-only">
          {value}
          {suffix}
        </span>
      </p>
      {label && <p className={cn("mt-3", labelClassName)}>{label}</p>}
    </div>
  );
}
