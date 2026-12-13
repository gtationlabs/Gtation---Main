/**
 * Company details used across the site.
 * Values wrapped in [brackets] are placeholders: replace them with Gtation's real details.
 */

export type SocialNetwork =
  "facebook" | "threads" | "linkedin" | "x" | "instagram" | "youtube" | "pinterest";

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const site = {
  name: "Gtation",
  legalName: "Gtation",
  tagline: "Creating Digital Gravity",
  shortDescription:
    "Gtation is a digital marketing agency in Dhaka combining strategy, creative and technology to drive measurable, lasting growth.",
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? "https://gtation.com",
  email: "contact@gtation.com",
  phone: "+880 1901401749",
  phoneHref: "tel:+8801901401749",
  phone2: "+880 1901401748",
  phone2Href: "tel:+8801901401748",
  address: "House 01, Road 20D, Sector 4, Uttara, Dhaka 1230",
  hours: "[Mon–Fri 09:00 AM – 06:00 PM]",
  /** Offices shown on the Services contact band and the Contact page. */
  offices: [
    {
      city: "Dhaka office",
      address: "House 01, Road 20D, Sector 4, Uttara, Dhaka 1230",
      phone: "+880 1901401749",
    },
    { city: "Second line", address: "Call or WhatsApp us any time", phone: "+880 1901401748" },
  ],
  mapEmbedUrl:
    "https://maps.google.com/maps?q=House%2001%2C%20Road%2020D%2C%20Sector%204%2C%20Uttara%2C%20Dhaka%201230&t=m&z=14&output=embed&iwloc=near",
  heroVideoUrl: "https://www.youtube.com/embed/VhBl3dHT5SY",

  /** Same order as the footer of the current gtation.com */
  socials: [
    { network: "facebook", label: "Facebook", href: "https://www.facebook.com/gtation" },
    { network: "threads", label: "Threads", href: "https://www.threads.net/@gtation.official" },
    {
      network: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/gtation.official",
    },
    { network: "x", label: "X (Twitter)", href: "https://x.com/GtationBD" },
    { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/gtation/" },
    { network: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/gtationbd/" },
  ] satisfies { network: SocialNetwork; label: string; href: string }[],

  /** Feature flags */
  features: {
    pricing: true,
    teamProfiles: true,
    blogComments: true,
    preloader: true,
    customCursor: true,
  },

  /** Header menu, matching the current gtation.com menu */
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" /* children filled from services.ts */ },
    { label: "Projects", href: "/portfolio" },
    { label: "Packages", href: "/pricing" },
    { label: "Team", href: "/team" },
    {
      label: "More",
      href: "/blog",
      children: [
        { label: "Blogs", href: "/blog" },
        { label: "Career", href: "/career" },
      ],
    },
  ] satisfies NavItem[],

  footer: {
    blurb:
      "At Gtation, we combine strategic editorial precision with high-performance digital marketing. Our cross-functional experts drive measurable, scalable, and lasting growth for market leaders worldwide",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Projects", href: "/portfolio" },
      { label: "Packages", href: "/pricing" },
    ] satisfies NavLink[],
    support: [
      { label: "Career", href: "/career" },
      { label: "Our Team", href: "/team" },
      { label: "Blogs", href: "/blog" },
      { label: "FAQ'S", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ] satisfies NavLink[],
    legal: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms & conditions", href: "/terms" },
    ] satisfies NavLink[],
  },
};

export type Site = typeof site;
