import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content-schema";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const href = `/portfolio/${project.slug}`;
  return (
    <article className="group relative overflow-hidden rounded-md bg-surface p-2.5">
      <div className="overflow-hidden rounded-sm">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={1040}
          height={1000}
          sizes="(min-width: 768px) 50vw, 100vw"
          priority={priority}
          className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="text-sm font-semibold tracking-wide text-theme-strong uppercase">
            {project.category}
          </p>
          <h3 className="mt-1.5 text-2xl sm:text-[28px]">
            <Link href={href} className="after:absolute after:inset-0 hover:text-theme-strong">
              {project.title}
            </Link>
          </h3>
        </div>
        <span
          aria-hidden
          className="grid size-14 shrink-0 place-items-center rounded-full bg-bg text-header transition-colors duration-300 group-hover:bg-theme group-hover:text-on-theme"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </article>
  );
}
