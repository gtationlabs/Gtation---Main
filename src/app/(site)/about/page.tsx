import type { Metadata } from "next";
import { about } from "@/content/about";
import { home } from "@/content/home";
import { getSiteClients, getSiteFaqs, getSiteTeam, getSiteTestimonials } from "@/server/queries/site-content";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { About } from "@/components/sections/home/About";
import { TeamSection } from "@/components/sections/shared/TeamSection";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { FAQSection } from "@/components/sections/shared/FAQSection";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";
import { CounterSection } from "@/components/sections/home/CounterSection";
import { TextMarquee } from "@/components/sections/home/TextMarquee";

export const metadata: Metadata = {
  title: about.meta.title,
  description: about.meta.description,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [team, testimonials, faqs, clients] = await Promise.all([
    getSiteTeam(),
    getSiteTestimonials(),
    getSiteFaqs(),
    getSiteClients(),
  ]);
  return (
    <>
      <Breadcrumb title="About us" trail={[{ label: "About us", href: "/about" }]} />
      <About />
      <section aria-labelledby="values-title" className="rounded-2xl bg-surface section-padding">
        <div className="container-site">
          <SectionTitle
            id="values-title"
            eyebrow={about.values.eyebrow}
            eyebrowTone="bg"
            title={about.values.title}
            align="center"
            className="max-w-[640px]"
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {about.values.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.15}>
                <div className="group h-full rounded-sm bg-bg p-[30px] transition-colors duration-500 hover:bg-ink">
                  <span className="grid size-[60px] place-items-center rounded-full bg-theme text-on-theme">
                    <ServiceIcon name={item.icon} className="size-7" />
                  </span>
                  <h3 className="mt-[30px] mb-4 transition-colors group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="transition-colors group-hover:text-white/80">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <div className="mt-[120px]">
        <TeamSection members={team} {...home.team} />
      </div>
      <Testimonials items={testimonials} {...home.testimonials} />
      <CounterSection />
      <FAQSection items={faqs} {...home.faq} />
      <TextMarquee words={home.marquee} image={home.about.image} />
      <BrandSlider logos={clients} className="pb-[120px]" />
    </>
  );
}
