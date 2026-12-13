"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function SliderArrows({
  onPrev,
  onNext,
  label = "slides",
  tone = "light",
  className,
}: {
  onPrev: () => void;
  onNext: () => void;
  label?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const btn =
    "grid size-14 place-items-center rounded-full transition-colors duration-300 focus-visible:outline-offset-2";
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <button
        type="button"
        onClick={onPrev}
        aria-label={`Previous ${label}`}
        className={cn(
          btn,
          tone === "light"
            ? "border border-line-light bg-surface text-header hover:bg-theme hover:text-on-theme"
            : "border border-line-dark bg-glass text-white hover:bg-theme hover:text-on-theme",
        )}
      >
        <ChevronLeft aria-hidden className="size-5" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={`Next ${label}`}
        className={cn(btn, "bg-theme text-on-theme hover:bg-ink hover:text-white")}
      >
        <ChevronRight aria-hidden className="size-5" />
      </button>
    </div>
  );
}
