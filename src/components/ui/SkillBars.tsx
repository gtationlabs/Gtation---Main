"use client";

import { useEffect, useRef, useState } from "react";

/** Progress bars that fill to their value when scrolled into view. */
export function SkillBars({ skills }: { skills: { label: string; value: number }[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ul ref={ref} className="space-y-6">
      {skills.map((s) => (
        <li key={s.label}>
          <div className="mb-2 flex justify-between font-heading font-semibold text-header">
            <span id={`skill-${s.label}`}>{s.label}</span>
            <span className="tabular">{s.value}%</span>
          </div>
          <div
            role="progressbar"
            aria-labelledby={`skill-${s.label}`}
            aria-valuenow={s.value}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2 overflow-hidden rounded-pill bg-surface"
          >
            <div
              className="h-full rounded-pill bg-theme transition-[width] duration-[1500ms] ease-out"
              style={{ width: visible ? `${s.value}%` : "0%" }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
