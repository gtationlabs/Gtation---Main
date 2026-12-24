// Seed script — run with: npx prisma db seed
//
// 1. Creates the first ADMIN user from ADMIN_EMAIL / ADMIN_PASSWORD env vars.
// 2. Imports the existing hardcoded content from src/content/*.ts into the
//    database so the admin panel starts with the real site content.
//
// Safe to re-run: every insert is an upsert keyed on slug/email/name.
// Never hardcode real credentials here — read them from the environment.

import "dotenv/config";
import { config as loadEnv } from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

loadEnv({ path: ".env.local" });

import { services } from "../src/content/services";
import { projects } from "../src/content/projects";
import { pricing } from "../src/content/pricing";
import { team } from "../src/content/team";
import { clients } from "../src/content/clients";
import { testimonials } from "../src/content/testimonials";
import { faqs } from "../src/content/faqs";
import { career } from "../src/content/career";
import { site } from "../src/content/site";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const adapter = new PrismaPg({
  connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
});
const db = new PrismaClient({ adapter });

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.log("ADMIN_EMAIL/ADMIN_PASSWORD not set — skipping admin user.");
    return;
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await db.user.upsert({
    where: { email },
    update: { role: "ADMIN", isActive: true },
    create: { name: "Admin", email, passwordHash, role: "ADMIN" },
  });
  console.log(`Admin user ready: ${email}`);
}

async function seedContent() {
  for (const [i, s] of services.entries()) {
    const data = {
      title: s.title,
      shortDescription: s.excerpt,
      description: s.intro.join("\n\n"),
      icon: s.icon,
      image: s.heroImage.src,
      features: {
        checklist: s.checklist,
        sections: s.sections,
        steps: s.steps,
        gallery: s.gallery,
        faqs: s.faqs,
      },
      sortOrder: i,
      isPublished: true,
    };
    await db.service.upsert({ where: { slug: s.slug }, update: data, create: { slug: s.slug, ...data } });
  }
  console.log(`Services: ${services.length}`);

  for (const [i, p] of projects.entries()) {
    const data = {
      title: p.title,
      clientName: p.client,
      category: p.category,
      description: p.excerpt,
      coverImage: p.cover.src,
      gallery: p.gallery,
      liveUrl: p.website || null,
      results: { body: p.body, checklist: p.checklist, results: p.results, tags: p.tags, date: p.date, location: p.location, featured: p.featured },
      sortOrder: i,
      isPublished: true,
    };
    await db.portfolioProject.upsert({ where: { slug: p.slug }, update: data, create: { slug: p.slug, ...data } });
  }
  console.log(`Portfolio projects: ${projects.length}`);

  for (const [i, pkg] of pricing.plans.entries()) {
    const existing = await db.package.findFirst({ where: { name: pkg.name } });
    const data = {
      name: pkg.name,
      price: pkg.monthly,
      period: "month",
      features: { description: pkg.description, yearly: pkg.yearly ?? null, items: pkg.features },
      isPopular: pkg.highlighted,
      sortOrder: i,
      isPublished: true,
    };
    if (existing) await db.package.update({ where: { id: existing.id }, data });
    else await db.package.create({ data });
  }
  console.log(`Packages: ${pricing.plans.length}`);

  for (const [i, m] of team.entries()) {
    const existing = await db.teamMember.findFirst({ where: { name: m.name } });
    const data = {
      name: m.name,
      role: m.role,
      photo: m.photo.src,
      bio: m.bio,
      socials: { slug: m.slug, about: m.about, socials: m.socials ?? [] },
      sortOrder: i,
      isVisible: true,
    };
    if (existing) await db.teamMember.update({ where: { id: existing.id }, data });
    else await db.teamMember.create({ data });
  }
  console.log(`Team members: ${team.length}`);

  for (const [i, c] of clients.entries()) {
    const existing = await db.client.findFirst({ where: { name: c.name } });
    const data = { name: c.name, logo: c.logo ?? null, sortOrder: i, isVisible: true };
    if (existing) await db.client.update({ where: { id: existing.id }, data });
    else await db.client.create({ data });
  }
  console.log(`Clients: ${clients.length}`);

  for (const [i, t] of testimonials.entries()) {
    const existing = await db.testimonial.findFirst({ where: { clientName: t.name, quote: t.quote } });
    const data = {
      clientName: t.name,
      company: t.company ?? null,
      role: t.role ?? null,
      photo: t.avatar.src,
      quote: t.quote,
      rating: t.rating ?? null,
      sortOrder: i,
      isPublished: true,
    };
    if (existing) await db.testimonial.update({ where: { id: existing.id }, data });
    else await db.testimonial.create({ data });
  }
  console.log(`Testimonials: ${testimonials.length}`);

  for (const [i, f] of faqs.entries()) {
    const existing = await db.faq.findFirst({ where: { question: f.question } });
    const data = { question: f.question, answer: f.answer, category: f.category ?? null, sortOrder: i, isPublished: true };
    if (existing) await db.faq.update({ where: { id: existing.id }, data });
    else await db.faq.create({ data });
  }
  console.log(`FAQs: ${faqs.length}`);

  for (const job of career.openings ?? []) {
    const slug = job.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const data = {
      title: job.title,
      department: null,
      location: job.location,
      type: job.type,
      description: job.summary,
      requirements: null,
      isPublished: true,
    };
    await db.jobPost.upsert({ where: { slug }, update: data, create: { slug, ...data } });
  }
  console.log(`Job posts: ${career.openings?.length ?? 0}`);

  // Blog posts live as MDX files with YAML frontmatter.
  const postsDir = path.join(process.cwd(), "src/content/posts");
  const postFiles = (await readdir(postsDir)).filter((f) => f.endsWith(".mdx"));
  for (const file of postFiles) {
    const raw = await readFile(path.join(postsDir, file), "utf8");
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match) {
      console.log(`Blog post skipped (no frontmatter): ${file}`);
      continue;
    }
    const frontmatter = match[1];
    const content = match[2].trim();
    const field = (name: string) =>
      frontmatter.match(new RegExp(`^${name}:\\s*"?([^"\n]*)"?\\s*$`, "m"))?.[1]?.trim();
    const tagsRaw = frontmatter.match(/^tags:\\s*\[(.*)\]\s*$/m)?.[1] ?? "";
    const tags = tagsRaw
      .split(",")
      .map((tag) => tag.trim().replace(/^"|"$/g, ""))
      .filter(Boolean);
    const slug = file.replace(/\.mdx$/, "");
    const date = field("date");
    const data = {
      title: field("title") ?? slug,
      excerpt: field("excerpt") ?? null,
      content,
      coverImage: field("cover") ?? null,
      category: field("category") ?? null,
      tags,
      status: "PUBLISHED" as const,
      publishedAt: date ? new Date(date) : null,
    };
    await db.blogPost.upsert({
      where: { slug },
      update: data,
      create: { slug, ...data },
    });
  }
  console.log(`Blog posts in database: ${await db.blogPost.count()}`);

  await db.siteSetting.upsert({
    where: { key: "site" },
    update: { value: site as object },
    create: { key: "site", value: site as object },
  });
  console.log("Site settings saved.");

  // Pages & homepage sections for the admin Pages screen.
  const pages: { slug: string; title: string }[] = [
    { slug: "home", title: "Home" },
    { slug: "about", title: "About" },
    { slug: "services", title: "Services" },
    { slug: "portfolio", title: "Portfolio" },
    { slug: "pricing", title: "Packages" },
    { slug: "blog", title: "Blog" },
    { slug: "team", title: "Team" },
    { slug: "career", title: "Career" },
    { slug: "contact", title: "Contact" },
    { slug: "privacy", title: "Privacy" },
    { slug: "terms", title: "Terms" },
  ];
  for (const page of pages) {
    await db.page.upsert({
      where: { slug: page.slug },
      update: {},
      create: page,
    });
  }
  const homePage = await db.page.findUniqueOrThrow({ where: { slug: "home" } });
  const sections: { key: string; title: string }[] = [
    { key: "hero", title: "Hero" },
    { key: "client-logos", title: "Client logos" },
    { key: "about-intro", title: "About intro" },
    { key: "services", title: "Services" },
    { key: "showcase-projects", title: "Showcase projects" },
    { key: "stats", title: "Stats" },
    { key: "tools", title: "Tools we use" },
    { key: "testimonials", title: "Testimonials" },
    { key: "team", title: "Team" },
    { key: "faq", title: "FAQ" },
    { key: "latest-blog", title: "Latest blog" },
    { key: "footer", title: "Footer" },
  ];
  for (const [index, section] of sections.entries()) {
    await db.section.upsert({
      where: { pageId_key: { pageId: homePage.id, key: section.key } },
      update: {},
      create: { pageId: homePage.id, ...section, sortOrder: index },
    });
  }
  console.log(`Pages in database: ${await db.page.count()}`);
}

async function main() {
  await seedAdmin();
  await seedContent();
  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
