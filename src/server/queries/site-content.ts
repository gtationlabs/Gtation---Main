import "server-only";

import { unstable_cache } from "next/cache";

import { db } from "@/lib/db";
import type {
  ClientLogo,
  Faq,
  PricingPlan,
  Project,
  Service,
  ServiceIconName,
  TeamMember,
  Testimonial,
} from "@/lib/content-schema";
import { clients as fileClients } from "@/content/clients";
import { faqs as fileFaqs } from "@/content/faqs";
import { pricing as filePricing } from "@/content/pricing";
import { projects as fileProjects } from "@/content/projects";
import { services as fileServices } from "@/content/services";
import { team as fileTeam } from "@/content/team";
import { testimonials as fileTestimonials } from "@/content/testimonials";

/**
 * Public website content, database first (Phase 10).
 *
 * Every getter reads the admin-managed tables and maps rows back
 * into the exact shapes the existing components already accept.
 * If the database is unreachable or a table is empty, the bundled
 * src/content files are served instead, so the public site never
 * goes blank because of a database problem.
 *
 * Results are cached under the "site-content" tag; the admin
 * Publish button revalidates that tag.
 */

export const SITE_CONTENT_TAG = "site-content";

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

async function safe<T>(load: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await load();
  } catch {
    return fallback;
  }
}

/* ------------------------------ Services ------------------------------ */

async function loadServices(): Promise<Service[]> {
  const rows = await db.service.findMany({
    where: { isPublished: true },
    orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }],
  });
  if (rows.length === 0) return fileServices;
  return rows.map((row) => {
    const extra = asRecord(row.features);
    return {
      slug: row.slug,
      title: row.title,
      icon: (row.icon ?? "layers") as ServiceIconName,
      excerpt: row.shortDescription ?? "",
      heroImage: { src: row.image ?? "/images/placeholder.svg", alt: row.title },
      intro: (row.description ?? "").split(/\n{2,}/).filter(Boolean),
      checklist: asArray<string>(extra.checklist),
      sections: asArray<{ title: string; body: string }>(extra.sections),
      steps: asArray<{ number: string; title: string; text: string }>(extra.steps),
      gallery: asArray<{ src: string; alt: string }>(extra.gallery),
      faqs: asArray<{ question: string; answer: string }>(extra.faqs),
    };
  });
}

export const getSiteServices = unstable_cache(
  () => safe(loadServices, fileServices),
  ["site-services"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* ------------------------------ Projects ------------------------------ */

async function loadProjects(): Promise<Project[]> {
  const rows = await db.portfolioProject.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
  if (rows.length === 0) return fileProjects;
  return rows.map((row) => {
    const extra = asRecord(row.results);
    return {
      slug: row.slug,
      title: row.title,
      client: row.clientName ?? "",
      category: row.category ?? "Website",
      date: typeof extra.date === "string" ? extra.date : "",
      location: typeof extra.location === "string" ? extra.location : "",
      website: row.liveUrl ?? "",
      tags: asArray<string>(extra.tags),
      cover: { src: row.coverImage ?? "/images/placeholder.svg", alt: row.title },
      excerpt: row.description ?? "",
      body: asArray<{ title?: string; paragraphs: string[] }>(extra.body),
      checklist: asArray<string>(extra.checklist),
      gallery: asArray<{ src: string; alt: string }>(row.gallery),
      results: asArray<{ value: number; suffix: string; label: string }>(extra.results),
      featured: extra.featured === true,
    };
  });
}

export const getSiteProjects = unstable_cache(
  () => safe(loadProjects, fileProjects),
  ["site-projects"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* ------------------------------ Packages ------------------------------ */

async function loadPricing(): Promise<PricingPlan[]> {
  const rows = await db.package.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
  if (rows.length === 0) return filePricing.plans;
  return rows.map((row) => {
    const extra = asRecord(row.features);
    const items = asArray<unknown>(extra.items).map((item) =>
      typeof item === "string"
        ? { label: item, included: true }
        : (item as { label: string; included: boolean }),
    );
    return {
      slug: row.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: row.name,
      description: typeof extra.description === "string" ? extra.description : "",
      monthly: row.price ?? 0,
      yearly: typeof extra.yearly === "number" ? extra.yearly : undefined,
      highlighted: row.isPopular,
      features: items,
    };
  });
}

export const getSitePricing = unstable_cache(
  () => safe(loadPricing, filePricing.plans),
  ["site-pricing"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* -------------------------------- Team -------------------------------- */

async function loadTeam(): Promise<TeamMember[]> {
  const rows = await db.teamMember.findMany({
    where: { isVisible: true },
    orderBy: { sortOrder: "asc" },
  });
  if (rows.length === 0) return fileTeam;
  return rows.map((row) => {
    const extra = asRecord(row.socials);
    return {
      slug:
        typeof extra.slug === "string"
          ? extra.slug
          : row.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: row.name,
      role: row.role,
      photo: { src: row.photo ?? "/images/placeholder.svg", alt: row.name },
      bio: row.bio ?? "",
      about: asArray<string>(extra.about),
      email: "",
      phone: "",
      socials: asArray<TeamMember["socials"][number]>(extra.socials),
      skills: [],
      career: [],
    };
  });
}

export const getSiteTeam = unstable_cache(
  () => safe(loadTeam, fileTeam),
  ["site-team"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* ------------------------------- Clients ------------------------------- */

async function loadClients(): Promise<ClientLogo[]> {
  const rows = await db.client.findMany({
    where: { isVisible: true },
    orderBy: { sortOrder: "asc" },
  });
  if (rows.length === 0) return fileClients;
  return rows.map((row) => ({ name: row.name, logo: row.logo ?? "" }));
}

export const getSiteClients = unstable_cache(
  () => safe(loadClients, fileClients),
  ["site-clients"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* ---------------------------- Testimonials ---------------------------- */

async function loadTestimonials(): Promise<Testimonial[]> {
  const rows = await db.testimonial.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
  if (rows.length === 0) return fileTestimonials;
  return rows.map((row) => ({
    quote: row.quote,
    name: row.clientName,
    role: row.role ?? "",
    company: row.company ?? "",
    avatar: { src: row.photo ?? "/images/avatars/avatar-1.png", alt: row.clientName },
    rating: row.rating ?? 5,
  }));
}

export const getSiteTestimonials = unstable_cache(
  () => safe(loadTestimonials, fileTestimonials),
  ["site-testimonials"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* -------------------------------- FAQs -------------------------------- */

async function loadFaqs(): Promise<Faq[]> {
  const rows = await db.faq.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
  if (rows.length === 0) return fileFaqs;
  return rows.map((row) => ({
    question: row.question,
    answer: row.answer,
    category: row.category ?? undefined,
  }));
}

export const getSiteFaqs = unstable_cache(
  () => safe(loadFaqs, fileFaqs),
  ["site-faqs"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* ------------------------- Homepage sections ------------------------- */

export type HomeSectionState = { key: string; isVisible: boolean; sortOrder: number };

async function loadHomeSections(): Promise<HomeSectionState[]> {
  const page = await db.page.findUnique({
    where: { slug: "home" },
    include: { sections: { orderBy: { sortOrder: "asc" } } },
  });
  if (!page) return [];
  return page.sections.map((section) => ({
    key: section.key,
    isVisible: section.isVisible,
    sortOrder: section.sortOrder,
  }));
}

export const getHomeSections = unstable_cache(
  () => safe(loadHomeSections, [] as HomeSectionState[]),
  ["home-sections"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* -------------------------------- Blog -------------------------------- */

import { getAllPosts, type Post } from "@/lib/posts";

async function loadBlogPosts(): Promise<Post[]> {
  const rows = await db.blogPost.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    include: { author: { select: { name: true } } },
  });
  if (rows.length === 0) return getAllPosts();
  return rows.map((row) => {
    const words = row.content.split(/\s+/).filter(Boolean).length;
    return {
      slug: row.slug,
      title: row.title,
      date: (row.publishedAt ?? row.createdAt).toISOString().slice(0, 10),
      category: row.category ?? "General",
      tags: asArray<string>(row.tags),
      cover: row.coverImage ?? "/images/news/post-1.jpg",
      coverAlt: row.title,
      excerpt: row.excerpt ?? "",
      author: row.author?.name ?? "Gtation Team",
      content: row.content,
      readingMinutes: Math.max(1, Math.round(words / 200)),
    };
  });
}

export const getSiteBlogPosts = unstable_cache(
  () => safe(loadBlogPosts, getAllPosts()),
  ["site-blog-posts"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/* ------------------------------- Career ------------------------------- */

export type SiteOpening = {
  slug: string;
  title: string;
  department: string | null;
  location: string;
  type: string;
  summary: string;
  requirements: string | null;
  deadline: string | null;
};

async function loadOpenings(): Promise<SiteOpening[]> {
  const rows = await db.jobPost.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
  });
  return rows.map((row) => ({
    slug: row.slug,
    title: row.title,
    department: row.department,
    location: row.location ?? "Uttara, Dhaka",
    type: row.type ?? "Full-time",
    summary: row.description,
    requirements: row.requirements,
    deadline: row.deadline ? row.deadline.toISOString().slice(0, 10) : null,
  }));
}

export const getSiteOpenings = unstable_cache(
  () => safe(loadOpenings, [] as SiteOpening[]),
  ["site-openings"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);
