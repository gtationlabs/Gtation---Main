import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Numbered pagination. `href(n)` builds the URL for page n. */
export function Pagination({
  page,
  total,
  href,
}: {
  page: number;
  total: number;
  href: (n: number) => string;
}) {
  if (total <= 1) return null;
  const item =
    "grid size-12 place-items-center rounded-full font-heading font-semibold transition-colors";
  return (
    <nav aria-label="Pagination" className="mt-14">
      <ul className="flex flex-wrap items-center justify-center gap-3">
        {page > 1 && (
          <li>
            <Link
              href={href(page - 1)}
              aria-label="Previous page"
              className={cn(item, "bg-surface text-header hover:bg-theme hover:text-on-theme")}
            >
              <ChevronLeft aria-hidden className="size-5" />
            </Link>
          </li>
        )}
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <Link
              href={href(n)}
              aria-current={n === page ? "page" : undefined}
              aria-label={`Page ${n}`}
              className={cn(
                item,
                n === page
                  ? "bg-theme text-on-theme"
                  : "bg-surface text-header hover:bg-theme hover:text-on-theme",
              )}
            >
              {String(n).padStart(2, "0")}
            </Link>
          </li>
        ))}
        {page < total && (
          <li>
            <Link
              href={href(page + 1)}
              aria-label="Next page"
              className={cn(item, "bg-surface text-header hover:bg-theme hover:text-on-theme")}
            >
              <ChevronRight aria-hidden className="size-5" />
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
