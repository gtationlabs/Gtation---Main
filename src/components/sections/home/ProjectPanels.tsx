import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content-schema";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PinStack } from "@/components/motion/PinStack";

export function ProjectPanels({
  projects,
  eyebrow,
  title,
}: {
  projects: Project[];
  eyebrow: string;
  title: string;
}) {
  return (
    <section aria-labelledby="projects-title" className="section-padding">
      <div className="container-site">
        <SectionTitle
          id="projects-title"
          eyebrow={eyebrow}
          title={title}
          align="center"
          className="max-w-[640px]"
        />
        <PinStack className="mt-12">
          {projects.map((project, i) => {
            const href = `/portfolio/${project.slug}`;
            return (
              <article
                key={project.slug}
                data-pin-panel
                className="relative mb-[25px] flex flex-wrap items-stretch justify-between gap-[30px] rounded-[10px] bg-surface p-[30px] shadow-[0_-10px_40px_rgba(0,0,0,0.04)] 2xl:flex-nowrap 2xl:py-2.5 2xl:pr-2.5 2xl:pl-[100px]"
              >
                <p
                  aria-hidden
                  className="absolute top-[55px] left-[55px] hidden font-heading text-xl font-semibold text-header 2xl:block"
                >
                  {String(i + 1).padStart(2, "0")}.
                </p>
                <div className="flex flex-col 2xl:py-[45px]">
                  <h3 className="text-[30px] leading-[1.1] font-semibold md:text-[50px] lg:text-[60px] 2xl:text-[80px]">
                    <Link
                      href={href}
                      className="bg-[linear-gradient(var(--theme),var(--theme))] bg-[length:0%_2px] bg-[position:0_95%] bg-no-repeat transition-[background-size,color] duration-500 hover:bg-[length:100%_2px] hover:text-theme-ink"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-4 mb-[25px] max-w-[601px]">{project.excerpt}</p>
                  <div>
                    <Button href={href} aria-label={`View ${project.title} case study`}>
                      View project
                    </Button>
                  </div>
                  <ul
                    className="mt-[30px] flex flex-wrap gap-1 2xl:mt-auto 2xl:pt-10"
                    aria-label="Tags"
                  >
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[35px] border border-line-light px-2 py-1 text-[15px] font-semibold text-header"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="basis-full overflow-hidden rounded-[10px] 2xl:shrink-0 2xl:basis-[517px]">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={1040}
                    height={1000}
                    sizes="(min-width: 1400px) 517px, 100vw"
                    className="h-full max-h-[496px] w-full rounded-[10px] object-cover"
                  />
                </div>
              </article>
            );
          })}
        </PinStack>
      </div>
    </section>
  );
}
