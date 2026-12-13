import type { Faq } from "@/lib/content-schema";
import { Accordion } from "@/components/ui/Accordion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonld";

export function FAQSection({
  items,
  eyebrow,
  title,
  withJsonLd = false,
}: {
  items: Faq[];
  eyebrow: string;
  title: string;
  withJsonLd?: boolean;
}) {
  return (
    <section aria-labelledby="faq-title" className="section-padding">
      <div className="container-site">
        <SectionTitle
          id="faq-title"
          eyebrow={eyebrow}
          title={title}
          align="center"
          className="max-w-[640px]"
        />
        <Reveal className="mx-auto mt-12 max-w-[1080px]">
          <Accordion items={items.slice(0, 5)} />
        </Reveal>
      </div>
      {withJsonLd && <JsonLd data={faqPageJsonLd(items)} />}
    </section>
  );
}
