import { Suspense } from "react";
import type { Metadata } from "next";
import { projectCategories, projects } from "@/content/projects";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { PortfolioGrid } from "@/components/sections/shared/PortfolioGrid";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { testimonials } from "@/content/testimonials";
import { TextMarquee } from "@/components/sections/home/TextMarquee";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: "Our portfolio",
  description: "Websites, campaigns and brands Gtation has delivered for clients.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumb title="Our portfolio" trail={[{ label: "Portfolio", href: "/portfolio" }]} />
      <section aria-labelledby="projects-title" className="section-padding">
        <div className="container-site">
          <h2 id="projects-title" className="sr-only">
            Projects
          </h2>
          <Suspense
            fallback={
              <ul className="mt-[86px] grid gap-6 md:grid-cols-2">
                {projects.map((p, i) => (
                  <li key={p.slug}>
                    <ProjectCard project={p} priority={i === 0} />
                  </li>
                ))}
              </ul>
            }
          >
            <PortfolioGrid projects={projects} categories={projectCategories} />
          </Suspense>
        </div>
      </section>
      <Testimonials items={testimonials} {...home.testimonials} />
      {/* Last section before the footer: keep the same gap the home page has. */}
      <div className="pb-[120px] max-xl:pb-[100px] max-lg:pb-20">
        <TextMarquee words={home.marquee} image={home.about.image} />
      </div>
    </>
  );
}
