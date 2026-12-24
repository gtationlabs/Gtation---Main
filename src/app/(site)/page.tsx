import type { Metadata } from "next";
import type { ReactNode } from "react";
import { home } from "@/content/home";
import { Hero } from "@/components/sections/home/Hero";
import { About } from "@/components/sections/home/About";
import { ServiceSlider } from "@/components/sections/home/ServiceSlider";
import { ProjectPanels } from "@/components/sections/home/ProjectPanels";
import { CounterSection } from "@/components/sections/home/CounterSection";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { TeamSection } from "@/components/sections/shared/TeamSection";
import { FAQSection } from "@/components/sections/shared/FAQSection";
import { NewsSection } from "@/components/sections/shared/NewsSection";
import { TextMarquee } from "@/components/sections/home/TextMarquee";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";
import {
  getHomeSections,
  getSiteBlogPosts,
  getSiteClients,
  getSiteFaqs,
  getSiteProjects,
  getSiteServices,
  getSiteTeam,
  getSiteTestimonials,
} from "@/server/queries/site-content";

export const metadata: Metadata = {
  title: { absolute: home.meta.title },
  description: home.meta.description,
  alternates: { canonical: "/" },
  openGraph: { title: home.meta.title, description: home.meta.description, url: "/" },
};

// Homepage content comes from the admin database (Phase 10) with
// the bundled content files as fallback. Section visibility and
// order follow Admin → Pages & Sections; the hero always shows.
export default async function HomePage() {
  const [clients, services, projects, testimonials, team, faqs, posts, sections] =
    await Promise.all([
      getSiteClients(),
      getSiteServices(),
      getSiteProjects(),
      getSiteTestimonials(),
      getSiteTeam(),
      getSiteFaqs(),
      getSiteBlogPosts(),
      getHomeSections(),
    ]);
  const featured = projects.filter((project) => project.featured);
  const showcase = featured.length > 0 ? featured : projects.slice(0, 6);

  const blocks: Record<string, ReactNode> = {
    hero: <Hero key="hero" />,
    "client-logos": <BrandSlider key="client-logos" logos={clients} />,
    "about-intro": <About key="about-intro" />,
    services: <ServiceSlider key="services" services={services} {...home.services} />,
    "showcase-projects": (
      <ProjectPanels key="showcase-projects" projects={showcase} {...home.projects} />
    ),
    stats: <CounterSection key="stats" />,
    testimonials: (
      <Testimonials key="testimonials" items={testimonials} {...home.testimonials} />
    ),
    team: <TeamSection key="team" members={team} {...home.team} />,
    faq: <FAQSection key="faq" items={faqs} {...home.faq} />,
    "latest-blog": (
      <NewsSection key="latest-blog" posts={posts.slice(0, 3)} {...home.news} />
    ),
  };
  const defaultOrder = [
    "hero",
    "client-logos",
    "about-intro",
    "services",
    "showcase-projects",
    "stats",
    "testimonials",
    "team",
    "faq",
    "latest-blog",
  ];
  const ordered =
    sections.length > 0
      ? sections
          .filter((section) => section.key in blocks)
          .filter((section) => section.key === "hero" || section.isVisible)
          .map((section) => section.key)
      : defaultOrder;
  const keys = ordered.includes("hero") ? ordered : ["hero", ...ordered];

  return (
    <>
      {keys.map((key) => blocks[key])}
      <TextMarquee words={home.marquee} image={home.about.image} />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
    </>
  );
}
