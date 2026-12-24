import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getSiteServices } from "@/server/queries/site-content";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/jsonld";
import { cn } from "@/lib/cn";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ChecklistGrid } from "@/components/ui/ChecklistGrid";
import { JsonLd } from "@/components/ui/JsonLd";
import { SidebarCTA } from "@/components/ui/SidebarCTA";
import { SidebarWidget } from "@/components/ui/SidebarWidget";
import { StepBoxes } from "@/components/ui/StepBoxes";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { StickySidebar } from "@/components/motion/StickySidebar";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getSiteServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const services = await getSiteServices();
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.excerpt,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.excerpt,
    },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const services = await getSiteServices();
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const href = `/services/${service.slug}`;

  return (
    <>
      <Breadcrumb
        title={service.title}
        trail={[
          { label: "Services", href: "/services" },
          { label: service.title, href },
        ]}
      />
      <section className="section-padding">
        <div className="container-site">
          <ImageReveal className="rounded-md">
            <Image
              src={service.heroImage.src}
              alt={service.heroImage.alt}
              width={1600}
              height={700}
              priority
              sizes="(min-width: 1400px) 1296px, 100vw"
              className="h-auto w-full rounded-md object-cover"
            />
          </ImageReveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-6">
            <article className="lg:col-span-8 lg:pr-6">
              <h2>{service.title}</h2>
              {service.intro.map((p) => (
                <p key={p} className="mt-5">
                  {p}
                </p>
              ))}
              <div className="mt-8">
                <ChecklistGrid items={service.checklist} />
              </div>
              {service.sections.map((section) => (
                <div key={section.title} className="mt-12">
                  <h3 className="text-[28px] normal-case">{section.title}</h3>
                  <p className="mt-4">{section.body}</p>
                </div>
              ))}
              <div className="mt-10">
                <StepBoxes steps={service.steps} />
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {service.gallery.map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={1000}
                    height={700}
                    sizes="(min-width: 992px) 30vw, (min-width: 576px) 50vw, 100vw"
                    className="h-auto w-full rounded-md object-cover"
                  />
                ))}
              </div>
              <h3 className="mt-12 mb-6 text-[28px] normal-case">Frequently asked questions</h3>
              <Accordion items={service.faqs} />
            </article>

            <StickySidebar className="space-y-6 lg:col-span-4">
              <SidebarWidget title="More services">
                <ul className="space-y-3">
                  {services.map((s) => {
                    const active = s.slug === service.slug;
                    return (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between rounded-sm px-5 py-4 font-heading font-semibold transition-colors",
                            active
                              ? "bg-theme text-on-theme"
                              : "bg-bg text-header hover:bg-ink hover:text-white",
                          )}
                        >
                          {s.title}
                          <ArrowRight aria-hidden className="size-4" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </SidebarWidget>
              <SidebarCTA />
            </StickySidebar>
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.excerpt,
          url: absoluteUrl(href),
          image: absoluteUrl(service.heroImage.src),
          provider: { "@type": "Organization", name: site.name, url: site.domain },
        }}
      />
    </>
  );
}
