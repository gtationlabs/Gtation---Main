import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pricing } from "@/content/pricing";
import { getSiteClients, getSiteFaqs, getSitePricing, getSiteTestimonials } from "@/server/queries/site-content";
import { site } from "@/content/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PricingPlans } from "@/components/sections/shared/PricingPlans";
import { FAQSection } from "@/components/sections/shared/FAQSection";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: "Packages",
  description: "Monthly digital marketing packages from Gtation: Elite, Privilege and Platinum.",
  alternates: { canonical: "/pricing" },
};

export default async function PricingPage() {
  if (!site.features.pricing) notFound();
  const [plans, allFaqs, testimonials, clients] = await Promise.all([
    getSitePricing(),
    getSiteFaqs(),
    getSiteTestimonials(),
    getSiteClients(),
  ]);
  const pricingFaqs = allFaqs.filter((f) => f.category === "Pricing");
  return (
    <>
      <Breadcrumb title="Our packages" trail={[{ label: "Packages", href: "/pricing" }]} />
      <section aria-labelledby="pricing-title" className="section-padding">
        <div className="container-site">
          <SectionTitle
            id="pricing-title"
            eyebrow="Packages"
            title="Marketing packages for every stage of growth."
            align="center"
            className="mb-10 max-w-[640px]"
          />
          <PricingPlans
            plans={plans}
            savingLabel={pricing.yearlySavingLabel}
            currency={pricing.currency}
            locale={pricing.locale}
          />
          <p className="mt-10 text-center">{pricing.note}</p>
        </div>
      </section>
      <div className="-mt-[60px]">
        <FAQSection
          items={pricingFaqs}
          eyebrow="Package questions"
          title="Questions about our packages."
        />
      </div>
      <Testimonials items={testimonials} {...home.testimonials} />
      <BrandSlider logos={clients} className="pb-[120px]" />
    </>
  );
}
