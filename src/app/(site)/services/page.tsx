import type { Metadata } from "next";
import { getSiteClients, getSiteServices } from "@/server/queries/site-content";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ServiceGrid } from "@/components/sections/shared/ServiceGrid";
import { ContactBand } from "@/components/sections/shared/ContactBand";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "Website development, digital marketing, SEO, social media, ads, design, photography and branding services from Gtation in Dhaka.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const [services, clients] = await Promise.all([getSiteServices(), getSiteClients()]);
  return (
    <>
      <Breadcrumb title="Our services" trail={[{ label: "Services", href: "/services" }]} />
      <section aria-labelledby="services-grid-title" className="section-padding">
        <div className="container-site">
          <SectionTitle
            id="services-grid-title"
            eyebrow="What we do"
            title="Everything your brand needs to"
            muted="grow online."
            align="center"
            className="mb-12 max-w-[720px]"
          />
          <ServiceGrid services={services} />
        </div>
      </section>
      <ContactBand />
      <BrandSlider logos={clients} className="py-[120px]" />
    </>
  );
}
