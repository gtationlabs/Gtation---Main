import type { Metadata } from "next";
import { getSiteClients, getSiteFaqs, getSiteTestimonials } from "@/server/queries/site-content";
import { faqPageJsonLd } from "@/lib/jsonld";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FaqTabs } from "@/components/sections/shared/FaqTabs";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Gtation's websites, digital marketing services and packages.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const [faqs, testimonials, clients] = await Promise.all([
    getSiteFaqs(),
    getSiteTestimonials(),
    getSiteClients(),
  ]);
  const faqCategories = Array.from(new Set(faqs.map((f) => f.category ?? "General")));
  return (
    <>
      <Breadcrumb title="FAQ" trail={[{ label: "FAQ", href: "/faq" }]} />
      <section aria-labelledby="faq-page-title" className="section-padding">
        <div className="container-site">
          <SectionTitle
            id="faq-page-title"
            eyebrow="Frequently asked questions"
            title="Everything you need to know."
            align="center"
            className="mb-10 max-w-[640px]"
          />
          <FaqTabs categories={faqCategories} faqs={faqs} />
        </div>
      </section>
      <section aria-labelledby="faq-cta-title" className="container-site pb-[120px]">
        <div className="flex flex-col items-start justify-between gap-6 rounded-md bg-dark-glow p-8 sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 id="faq-cta-title" className="text-3xl text-white sm:text-4xl">
              Still have questions?
            </h2>
            <p className="mt-2 text-white/80">
              Our team is happy to help. We usually reply within one business day.
            </p>
          </div>
          <Button href="/contact">Contact us</Button>
        </div>
      </section>
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Testimonials items={testimonials} {...home.testimonials} />
      <BrandSlider logos={clients} className="pb-[120px]" />
    </>
  );
}
