import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getSiteProjects } from "@/server/queries/site-content";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/jsonld";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ChecklistGrid } from "@/components/ui/ChecklistGrid";
import { CounterStat } from "@/components/ui/CounterStat";
import { Gallery } from "@/components/ui/Gallery";
import { JsonLd } from "@/components/ui/JsonLd";
import { ShareLinks } from "@/components/ui/ShareLinks";
import { SidebarCTA } from "@/components/ui/SidebarCTA";
import { SidebarWidget } from "@/components/ui/SidebarWidget";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { StickySidebar } from "@/components/motion/StickySidebar";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getSiteProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const projects = await getSiteProjects();
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.excerpt,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: { title: project.title, description: project.excerpt },
  };
}

export default async function ProjectDetailPage({ params }: Params) {
  const projects = await getSiteProjects();
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const href = `/portfolio/${project.slug}`;
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length]!;
  const next = projects[(index + 1) % projects.length]!;
  const info: [string, string][] = [
    ["Client", project.client],
    ["Category", project.category],
    ["Date", project.date],
    ["Location", project.location],
    ["Website", project.website],
  ];

  return (
    <>
      <Breadcrumb
        title={project.title}
        trail={[
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title, href },
        ]}
      />
      <section className="section-padding">
        <div className="container-site">
          <ImageReveal className="rounded-md">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={1040}
              height={1000}
              priority
              sizes="(min-width: 1400px) 1296px, 100vw"
              className="aspect-[2/1] h-auto w-full rounded-md object-cover"
            />
          </ImageReveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-6">
            <article className="lg:col-span-8 lg:pr-6">
              <h2>{project.title}</h2>
              {project.body.map((block, i) => (
                <div key={i} className={i ? "mt-10" : "mt-5"}>
                  {block.title && <h3 className="mb-4 text-[28px] normal-case">{block.title}</h3>}
                  {block.paragraphs.map((p) => (
                    <p key={p} className="mt-4 first:mt-0">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
              <div className="mt-8">
                <ChecklistGrid items={project.checklist} />
              </div>
              <h3 className="mt-12 mb-6 text-[28px] normal-case">Project gallery</h3>
              <Gallery images={project.gallery} />
              <h3 className="mt-12 mb-6 text-[28px] normal-case">Results</h3>
              <ul className="grid gap-6 sm:grid-cols-3">
                {project.results.map((r) => (
                  <li key={r.label} className="rounded-sm bg-surface p-[30px]">
                    <CounterStat
                      value={r.value}
                      suffix={r.suffix}
                      label={r.label}
                      valueClassName="text-theme-ink text-[56px]"
                      labelClassName="font-heading font-semibold text-header"
                    />
                  </li>
                ))}
              </ul>
            </article>

            <StickySidebar className="space-y-6 lg:col-span-4">
              <SidebarWidget title="Project info">
                <dl className="divide-y divide-line-light">
                  {info.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-3">
                      <dt className="font-heading font-semibold text-header">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="font-heading font-semibold text-header">Share</span>
                  <ShareLinks path={href} title={project.title} />
                </div>
              </SidebarWidget>
              <SidebarCTA />
            </StickySidebar>
          </div>

          <nav
            aria-label="More projects"
            className="mt-16 flex flex-col justify-between gap-4 border-t border-line-light pt-8 sm:flex-row"
          >
            <Link href={`/portfolio/${prev.slug}`} className="group flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-full bg-surface transition group-hover:bg-theme group-hover:text-on-theme">
                <ArrowLeft aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block text-sm">Previous project</span>
                <span className="font-heading text-lg font-semibold text-header">{prev.title}</span>
              </span>
            </Link>
            <Link
              href={`/portfolio/${next.slug}`}
              className="group flex items-center gap-4 sm:flex-row-reverse sm:text-right"
            >
              <span className="grid size-14 place-items-center rounded-full bg-surface transition group-hover:bg-theme group-hover:text-on-theme">
                <ArrowRight aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block text-sm">Next project</span>
                <span className="font-heading text-lg font-semibold text-header">{next.title}</span>
              </span>
            </Link>
          </nav>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.excerpt,
          url: absoluteUrl(href),
          image: absoluteUrl(project.cover.src),
          genre: project.category,
          creator: { "@type": "Organization", name: site.name, url: site.domain },
        }}
      />
    </>
  );
}
