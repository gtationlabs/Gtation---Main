"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Project } from "@/lib/content-schema";
import { cn } from "@/lib/cn";
import { ProjectCard } from "@/components/ui/ProjectCard";

/** Category chips + grid. The active category lives in the URL (?category=). */
export function PortfolioGrid({
  projects,
  categories,
}: {
  projects: Project[];
  categories: string[];
}) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = params.get("category");
  const current = active && categories.includes(active) ? active : null;
  const visible = current ? projects.filter((p) => p.category === current) : projects;

  const select = (category: string | null) => {
    const next = new URLSearchParams(params);
    if (category) next.set("category", category);
    else next.delete("category");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-12 flex flex-wrap justify-center gap-3"
      >
        {[null, ...categories].map((c) => {
          const isActive = c === current;
          return (
            <button
              key={c ?? "all"}
              type="button"
              aria-pressed={isActive}
              onClick={() => select(c)}
              className={cn(
                "rounded-pill px-6 py-2.5 font-heading text-[15px] font-semibold transition-colors",
                isActive
                  ? "bg-theme text-on-theme"
                  : "bg-surface text-header hover:bg-theme hover:text-on-theme",
              )}
            >
              {c ?? "All"}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        {current ? ` in ${current}` : ""}.
      </p>
      <ul className="grid gap-6 md:grid-cols-2">
        {visible.map((p, i) => (
          <li key={p.slug}>
            <ProjectCard project={p} priority={i === 0} />
          </li>
        ))}
      </ul>
    </>
  );
}
