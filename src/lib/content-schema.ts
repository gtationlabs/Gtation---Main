import { z } from "zod";

/* Zod schemas for everything in src/content. Content is validated at build time
   (see src/lib/validate-content.ts, imported by the root layout). */

export const imageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
});

export const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  category: z.string().optional(),
});

export const serviceIconSchema = z.enum([
  "cloud",
  "code",
  "presentation",
  "shield",
  "cpu",
  "headset",
  "layers",
  "chart",
  "globe",
  "megaphone",
  "palette",
  "search",
  "share",
  "camera",
  "briefcase",
  "target",
  "play",
]);

export const serviceSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  icon: serviceIconSchema,
  excerpt: z.string().min(1),
  heroImage: imageSchema,
  intro: z.array(z.string()).min(1),
  checklist: z.array(z.string()),
  sections: z.array(z.object({ title: z.string(), body: z.string() })),
  steps: z.array(z.object({ number: z.string(), title: z.string(), text: z.string() })),
  gallery: z.array(imageSchema),
  faqs: z.array(faqSchema),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  client: z.string(),
  category: z.string(),
  date: z.string(),
  location: z.string(),
  website: z.string(),
  tags: z.array(z.string()),
  cover: imageSchema,
  excerpt: z.string(),
  body: z.array(z.object({ title: z.string().optional(), paragraphs: z.array(z.string()) })),
  checklist: z.array(z.string()),
  gallery: z.array(imageSchema),
  results: z.array(z.object({ value: z.number(), suffix: z.string(), label: z.string() })),
  featured: z.boolean(),
});

export const socialLinkSchema = z.object({
  network: z.enum(["facebook", "linkedin", "x", "instagram", "youtube", "pinterest"]),
  href: z.string().url(),
});

export const teamMemberSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  role: z.string(),
  photo: imageSchema,
  bio: z.string(),
  about: z.array(z.string()),
  email: z.string(),
  phone: z.string(),
  socials: z.array(socialLinkSchema),
  skills: z.array(z.object({ label: z.string(), value: z.number().min(0).max(100) })),
  career: z.array(z.object({ year: z.string(), title: z.string(), text: z.string() })),
});

export const testimonialSchema = z.object({
  quote: z.string(),
  name: z.string(),
  role: z.string(),
  company: z.string(),
  avatar: imageSchema,
  rating: z.number().min(1).max(5),
});

export const pricingPlanSchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  monthly: z.number(),
  /** Leave out when a plan has no yearly price; the billing toggle hides if no plan has one. */
  yearly: z.number().optional(),
  highlighted: z.boolean(),
  features: z.array(z.object({ label: z.string(), included: z.boolean() })),
});

export const clientLogoSchema = z.object({ name: z.string(), logo: z.string() });

export const integrationSchema = z.object({
  name: z.string(),
  icon: z.string(),
});

export const postFrontmatterSchema = z.object({
  title: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.string(),
  tags: z.array(z.string()),
  cover: z.string(),
  coverAlt: z.string(),
  excerpt: z.string(),
  author: z.string(),
});

export type Image = z.infer<typeof imageSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type ServiceIconName = z.infer<typeof serviceIconSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Project = z.infer<typeof projectSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type PricingPlan = z.infer<typeof pricingPlanSchema>;
export type ClientLogo = z.infer<typeof clientLogoSchema>;
export type Integration = z.infer<typeof integrationSchema>;
export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;
