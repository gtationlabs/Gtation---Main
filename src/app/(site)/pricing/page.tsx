import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pricing } from "@/content/pricing";
import { faqsByCategory } from "@/content/faqs";
import { site } from "@/content/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PricingPlans } from "@/components/sections/shared/PricingPlans";
import { FAQSection } from "@/components/sections/shared/FAQSection";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { testimonials } from "@/content/testimonials";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";
import { clients } from "@/content/clients";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: "Packages",
  description: "Monthly digital marketing packages from Gtation: Elite, Privilege and Platinum.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  if (!site.features.pricing) notFound();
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
            plans={pricing.plans}
            savingLabel={pricing.yearlySavingLabel}
            currency={pricing.currency}
            locale={pricing.locale}
          />
          <p className="mt-10 text-center">{pricing.note}</p>
        </div>
      </section>
      <div className="-mt-[60px]">
        <FAQSection
          items={faqsByCategory("Pricing")}
          eyebrow="Package questions"
          title="Questions about our packages."
        />
      </div>
      <Testimonials items={testimonials} {...home.testimonials} />
      <BrandSlider logos={clients} className="pb-[120px]" />
    </>
  );
}
