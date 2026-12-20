import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/cn";

/** Star rating (decorative); pair it with a text rating for screen readers. */
export function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex items-center gap-0.5 text-theme-ink", className)}>
      {Array.from({ length: 5 }, (_, i) =>
        value >= i + 1 ? (
          <Star key={i} className="size-4 fill-current" />
        ) : value > i ? (
          <StarHalf key={i} className="size-4 fill-current" />
        ) : (
          <Star key={i} className="size-4" />
        ),
      )}
    </span>
  );
}
