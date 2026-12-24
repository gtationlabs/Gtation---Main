import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { getSiteClients, getSitePricing, getSiteServices } from "@/server/queries/site-content";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ContactForm } from "@/components/ui/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { localBusinessJsonLd } from "@/lib/jsonld";
import { BrandSlider } from "@/components/sections/shared/BrandSlider";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Talk to ${site.name} about your website, SEO, social media or ads. Call ${site.phone} or send us a message.`,
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ plan?: string; service?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { plan, service } = await searchParams;
  const [services, plans, clients] = await Promise.all([
    getSiteServices(),
    getSitePricing(),
    getSiteClients(),
  ]);
  const chosenPlan = plans.find((p) => p.slug === plan);
  const chosenService = services.find((s) => s.slug === service);

  const boxes = [
    {
      icon: MapPin,
      title: "Our address",
      body: <address className="not-italic">{site.address}</address>,
    },
    {
      icon: Phone,
      title: "Contact us",
      body: (
        <>
          <a href={site.phoneHref} className="block hover:text-theme-strong">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="block break-all hover:text-theme-strong">
            {site.email}
          </a>
        </>
      ),
    },
    { icon: Clock, title: "Open hours", body: <p>{site.hours}</p> },
  ];

  return (
    <>
      <Breadcrumb title="Contact us" trail={[{ label: "Contact us", href: "/contact" }]} />

      <section aria-label="Contact details" className="pt-[120px] max-xl:pt-[100px] max-lg:pt-20">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-3">
            {boxes.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-md bg-surface p-8 text-center sm:p-10">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-theme text-on-theme">
                  <Icon aria-hidden className="size-7" />
                </span>
                <h2 className="mt-6 text-xl">{title}</h2>
                <div className="mt-3">{body}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="contact-form-title" className="section-padding">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <div className="min-h-[360px] overflow-hidden rounded-md bg-surface lg:min-h-full">
            <iframe
              src={site.mapEmbedUrl}
              title={`Map showing ${site.name}, ${site.address}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-[360px] border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.6)] light:[filter:none]"
            />
          </div>
          <div className="rounded-md bg-surface p-6 sm:p-10">
            <SectionTitle
              id="contact-form-title"
              eyebrow="Get in touch"
              title="Send us a message."
              className="mb-8"
            />
            {chosenPlan && (
              <p className="mb-6 rounded-sm bg-bg px-4 py-3">
                You picked the <strong className="text-header">{chosenPlan.name}</strong>. Tell us a
                little about your business and we will be in touch.
              </p>
            )}
            <ContactForm
              services={services.map((s) => s.title)}
              defaultService={chosenService?.title}
              context={chosenPlan ? `Package: ${chosenPlan.name}` : undefined}
              idPrefix="contact-page"
            />
          </div>
        </div>
      </section>
      <JsonLd data={localBusinessJsonLd()} />
      <BrandSlider logos={clients} className="pb-[120px]" />
    </>
  );
}
