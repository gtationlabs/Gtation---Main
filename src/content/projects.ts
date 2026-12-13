import type { Project } from "@/lib/content-schema";

/** [Placeholder] case studies: gtation.com lists project categories but no case studies yet.
 *  Replace each with a real project (client, challenge, solution, results, images). */
const body = [
  {
    paragraphs: [
      "[Placeholder] Describe the client, their industry and the challenge they brought to Gtation. Keep it concrete: what was holding their growth back before the project?",
      "[Placeholder] Explain what Gtation planned and delivered: the website, content, campaigns or brand work, and how the team worked with the client.",
    ],
  },
  {
    title: "Our approach",
    paragraphs: [
      "[Placeholder] Summarise the approach: research, strategy, creative, launch and reporting. Mention any constraints such as budget, deadlines or seasonality.",
    ],
  },
];

const checklist = [
  "Discovery and competitor research",
  "Clear strategy and content plan",
  "Design and development",
  "Campaign launch and optimisation",
  "Monthly reporting",
  "Measured business outcomes",
];

function project(
  i: number,
  slug: string,
  title: string,
  category: string,
  client: string,
  featured: boolean,
  tags: string[],
): Project {
  return {
    slug,
    title,
    client: `[${client}]`,
    category,
    date: `[March 2026]`,
    location: "[City, Country]",
    website: "[www.client-site.com]",
    tags,
    cover: { src: `/images/projects/project-${i}.jpg`, alt: `${title} project for ${client}` },
    excerpt:
      "[Placeholder] Businesses thrive in a changing digital world. A short summary of what Gtation delivered for this client and the result it produced.",
    body,
    checklist,
    gallery: [1, 2, 3, 4].map((g) => ({
      src: `/images/gallery/gallery-${((i + g) % 6) + 1}.jpg`,
      alt: `${title} gallery image ${g}`,
    })),
    results: [
      { value: 40, suffix: "%", label: "[Placeholder] More leads" },
      { value: 2, suffix: "x", label: "[Placeholder] Organic traffic" },
      { value: 3, suffix: "x", label: "[Placeholder] Return on ad spend" },
    ],
    featured,
  };
}

export const projects: Project[] = [
  project(
    1,
    "fashion-ecommerce-website",
    "Fashion E-commerce Website",
    "Website Development",
    "Client A",
    true,
    ["Website", "E-commerce", "SEO"],
  ),
  project(2, "brand-social-growth", "Brand Social Growth", "Social Media", "Client B", true, [
    "Social",
    "Reels",
    "Content",
  ]),
  project(3, "lead-generation-ads", "Lead Generation Ads", "Paid Ads", "Client C", true, [
    "Meta Ads",
    "Google Ads",
    "Leads",
  ]),
  project(4, "organic-seo-growth", "Organic SEO Growth", "SEO", "Client D", false, [
    "SEO",
    "Content",
    "Analytics",
  ]),
  project(5, "brand-identity-refresh", "Brand Identity Refresh", "Branding", "Client E", false, [
    "Logo",
    "Identity",
    "Design",
  ]),
  project(6, "product-shoot-campaign", "Product Shoot Campaign", "Photography", "Client F", false, [
    "Photo",
    "Video",
    "Product",
  ]),
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));
