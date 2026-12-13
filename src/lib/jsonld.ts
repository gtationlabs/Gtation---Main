import { site } from "@/content/site";

export const absoluteUrl = (path = "/") => new URL(path, site.domain).toString();

export type Crumb = { label: string; href: string };

export function breadcrumbJsonLd(trail: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.domain,
    logo: absoluteUrl("/icon.svg"),
    email: site.email,
    telephone: site.phone,
    address: site.address,
    sameAs: site.socials.map((s) => s.href),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: site.email,
        telephone: site.phone,
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.domain,
    potentialAction: {
      "@type": "SearchAction",
      target: `${absoluteUrl("/search")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

/** Local business details for the Contact page (Gtation is a marketing agency in Dhaka). */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.domain,
    image: absoluteUrl("/opengraph-image"),
    logo: absoluteUrl("/icon.svg"),
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "House 01, Road 20D, Sector 4",
      addressLocality: "Uttara, Dhaka",
      postalCode: "1230",
      addressCountry: "BD",
    },
    sameAs: site.socials.map((s) => s.href),
  };
}

export function personJsonLd(person: {
  name: string;
  role: string;
  slug: string;
  photo: string;
  socials: { href: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    url: absoluteUrl(`/team/${person.slug}`),
    image: absoluteUrl(person.photo),
    worksFor: { "@type": "Organization", name: site.name, url: site.domain },
    sameAs: person.socials.map((s) => s.href),
  };
}
