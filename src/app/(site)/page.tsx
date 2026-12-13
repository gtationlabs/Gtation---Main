import type { Metadata } from "next";
import { home } from "@/content/home";
import { clients } from "@/content/clients";
import { services } from "@/content/services";
import { Hero } from "@/components/sections/home/Hero";
import { About } from "@/components/sections/home/About";
import { ServiceSlider } from "@/components/sections/home/ServiceSlider";
import { featuredProjects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import { ProjectPanels } from "@/components/sections/home/ProjectPanels";
import { CounterSection } from "@/components/sections/home/CounterSection";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { team } from "@/content/team";
import { faqs } from "@/content/faqs";
import { getRecentPosts } from "@/lib/posts";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { TeamSection } from "@/components/sections/shared/TeamSection";
import { FAQSection } from "@/components/sections/shared/FAQSection";
import { NewsSection } from "@/components/sections/shared/NewsSection";
import { TextMarquee } from "@/components/sections/home/TextMarquee";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";

export const metadata: Metadata = {
  title: { absolute: home.meta.title },
  description: home.meta.description,
  alternates: { canonical: "/" },
  openGraph: { title: home.meta.title, description: home.meta.description, url: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandSlider logos={clients} />
      <About />
      <ServiceSlider services={services} {...home.services} />
      <ProjectPanels projects={featuredProjects} {...home.projects} />
      <CounterSection />
      <Testimonials items={testimonials} {...home.testimonials} />
      <TeamSection members={team} {...home.team} />
      <FAQSection items={faqs} {...home.faq} />
      <TextMarquee words={home.marquee} image={home.about.image} />
      <NewsSection posts={getRecentPosts(3)} {...home.news} />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
    </>
  );
}
