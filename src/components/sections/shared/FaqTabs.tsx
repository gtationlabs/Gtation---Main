"use client";

import { useState } from "react";
import type { Faq } from "@/lib/content-schema";
import { cn } from "@/lib/cn";
import { Accordion } from "@/components/ui/Accordion";

export function FaqTabs({ categories, faqs }: { categories: string[]; faqs: Faq[] }) {
  const [active, setActive] = useState(categories[0] ?? "General");
  const move = (delta: number) => {
    const i = categories.indexOf(active);
    const next = categories[(i + delta + categories.length) % categories.length]!;
    setActive(next);
    document.getElementById(`faq-tab-${next}`)?.focus();
  };
  return (
    <>
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="flex flex-wrap justify-center gap-3"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        {categories.map((c) => {
          const selected = c === active;
          return (
            <button
              key={c}
              id={`faq-tab-${c}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`faq-panel-${c}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(c)}
              className={cn(
                "rounded-pill px-6 py-2.5 font-heading font-semibold transition-colors",
                selected
                  ? "bg-theme text-on-theme"
                  : "bg-surface text-header hover:bg-theme hover:text-on-theme",
              )}
            >
              {c}
            </button>
          );
        })}
      </div>
      {categories.map((c) => (
        <div
          key={c}
          id={`faq-panel-${c}`}
          role="tabpanel"
          aria-labelledby={`faq-tab-${c}`}
          hidden={c !== active}
          className="mx-auto mt-10 max-w-[1080px]"
        >
          <Accordion items={faqs.filter((f) => (f.category ?? "General") === c)} />
        </div>
      ))}
    </>
  );
}
