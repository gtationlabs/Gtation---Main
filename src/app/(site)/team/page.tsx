import type { Metadata } from "next";
import { getSiteClients, getSiteTeam, getSiteTestimonials } from "@/server/queries/site-content";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TeamCard } from "@/components/ui/TeamCard";
import { Reveal } from "@/components/motion/Reveal";
import { TextMarquee } from "@/components/sections/home/TextMarquee";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: "Our team",
  description: "Meet the strategists, designers and marketers behind Gtation.",
  alternates: { canonical: "/team" },
};

export default async function TeamPage() {
  const [team, testimonials, clients] = await Promise.all([
    getSiteTeam(),
    getSiteTestimonials(),
    getSiteClients(),
  ]);
  return (
    <>
      <Breadcrumb title="Our team" trail={[{ label: "Our team", href: "/team" }]} />
      <section aria-labelledby="team-grid-title" className="section-padding">
        <div className="container-site">
          <SectionTitle
            id="team-grid-title"
            eyebrow="Our expert team"
            title="Meet the people behind Gtation."
            align="center"
            className="mb-12 max-w-[640px]"
          />
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {team.map((m, i) => (
              <Reveal as="li" key={m.slug} delay={(i % 4) * 0.15}>
                <TeamCard member={m} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <TextMarquee words={home.marquee} image={home.about.image} />
      <Testimonials items={testimonials} {...home.testimonials} />
      <BrandSlider logos={clients} className="pb-[120px]" />
    </>
  );
}
