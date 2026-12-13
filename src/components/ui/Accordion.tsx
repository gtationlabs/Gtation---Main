"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export type AccordionItem = { question: string; answer: string };

/** Single-open accordion with numbered questions. Questions are buttons, not headings. */
export function Accordion({
  items,
  defaultOpen = 0,
  numbered = true,
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
  numbered?: boolean;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const buttonId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.question} className="overflow-hidden rounded-sm bg-surface">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className={cn(
                "flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-lg font-semibold transition-colors duration-300 sm:px-6 sm:text-xl",
                isOpen ? "bg-theme text-on-theme" : "text-header hover:text-theme-strong",
              )}
            >
              <span>
                {numbered && `${i + 1}. `}
                {item.question}
              </span>
              <span
                aria-hidden
                className={cn(
                  "grid size-[30px] shrink-0 place-items-center rounded-full",
                  isOpen ? "bg-surface text-theme-strong" : "bg-theme text-on-theme",
                )}
              >
                {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
              inert={!isOpen}
            >
              <div className="overflow-hidden">
                <p className="px-5 py-5 text-[15px] leading-7 sm:px-6">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
