# Gtation---Main

# Gtation website

The official website of **Gtation**, a digital marketing agency in Dhaka. Built with
Next.js 15 (App Router), TypeScript, Tailwind CSS v4, GSAP and Swiper. The design follows
the Neotix template's style; no template images or icon-font files are included.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # optional in development, see below
npm run dev                  # http://localhost:3000
```

| Script                                   | What it does                                          |
| ---------------------------------------- | ----------------------------------------------------- |
| `npm run dev`                            | Development server with hot reload                    |
| `npm run build`                          | Production build (also validates every content file)  |
| `npm start`                              | Serve the production build                            |
| `npm run lint`                           | ESLint                                                |
| `npm run typecheck`                      | TypeScript, no output                                 |
| `npm run format`                         | Prettier (sorts Tailwind classes too)                 |
| `npm run test:e2e`                       | Playwright smoke tests (run `npm run build` first)    |
| `node scripts/generate-placeholders.mjs` | Regenerates the placeholder images in `public/images` |

### Environment variables

All are optional in development. See [`.env.example`](.env.example).

| Variable                         | Used for                                                                 |
| -------------------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`           | Canonical URLs, sitemap, share images. Defaults to `https://gtation.com` |
| `RESEND_API_KEY`                 | Sends contact form emails through [Resend](https://resend.com)           |
| `CONTACT_TO_EMAIL`               | Inbox that receives contact form messages                                |
| `CONTACT_FROM_EMAIL`             | Verified sender address, e.g. `Gtation website <hello@gtation.com>`      |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile spam check (public key)                             |
| `TURNSTILE_SECRET_KEY`           | Cloudflare Turnstile (secret key)                                        |

Without the Resend keys, form submissions are printed to the server console in development
and rejected with a friendly error in production. Without the Turnstile keys the spam check is
skipped (the honeypot field and rate limit still apply).

## Editing content

All text lives in `src/content/`. Nothing in the components needs to change to update copy.
Every file is checked against a schema at build time (`src/lib/content-schema.ts`), so a typo
such as a missing image fails the build with a clear message instead of breaking a page.

Values in `[square brackets]` are placeholders still waiting for real information.

| What                                                                                      | Where                                               |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Company name, phone, email, address, hours, socials, menu, footer links, feature switches | `src/content/site.ts`                               |
| Home page sections (hero, about, counters, marquee words)                                 | `src/content/home.ts`                               |
| About page (mission, vision, values)                                                      | `src/content/about.ts`                              |
| Services and their detail pages                                                           | `src/content/services.ts`                           |
| Portfolio projects                                                                        | `src/content/projects.ts`                           |
| Team members                                                                              | `src/content/team.ts`                               |
| Testimonials                                                                              | `src/content/testimonials.ts`                       |
| Client logos                                                                              | `src/content/clients.ts` + `public/images/clients/` |
| Packages and prices                                                                       | `src/content/pricing.ts`                            |
| FAQs                                                                                      | `src/content/faqs.ts`                               |
| Tools/platforms strip                                                                     | `src/content/integrations.ts`                       |
| Blog posts                                                                                | `src/content/posts/*.mdx`                           |
| Privacy policy and terms                                                                  | `src/content/legal/*.mdx`                           |
| Old-site URL redirects                                                                    | `redirects.ts`                                      |

Images live in `public/images/<section>/`. To replace a placeholder, drop in a new file with
the same name, or add a new file and update its path (and `alt` text) in the content file.
Recommended sizes: hero 1052×1204, project covers 1040×1000, service images 1600×700,
team photos 600×700, blog covers 1200×800.

Features can be switched off in `site.features` (packages page, team profile pages, blog
comments, preloader, custom cursor).

### Add a service

1. Add an entry to `seeds` in `src/content/services.ts` with a unique `slug` (lowercase,
   hyphens), title, icon (one of the keys in `src/components/ui/ServiceIcon.tsx`), excerpt,
   intro paragraphs, checklist, sections, gallery and FAQs.
2. It appears automatically in the menu, services grid, home slider, footer, contact form
   dropdown, search and sitemap, at `/services/<slug>`.

### Add a portfolio project

The six current projects are placeholders built with the `project()` helper in
`src/content/projects.ts`. For a real case study, add a full object to the `projects` array
with the fields listed in `projectSchema` (`src/lib/content-schema.ts`): slug, title, client,
category, date, cover image, excerpt, body, checklist, gallery and results. Set
`featured: true` to show it on the home page. New categories appear as filter buttons on
`/portfolio` automatically.

### Add a team member

Add a `[slug, name, role]` row to `people` in `src/content/team.ts` and put the photo in
`public/images/team/`. Bios, skills and career entries are currently shared placeholder text
set in the mapping below that list; replace them with each person's real details. The profile
page is created at `/team/<slug>`.

### Add a blog post

Create `src/content/posts/<slug>.mdx`:

```mdx
---
title: "Your article title"
date: "2026-12-01"
category: "SEO"
tags: ["SEO", "Google"]
cover: "/images/news/my-cover.jpg"
coverAlt: "What the cover image shows"
excerpt: "One or two sentences shown on cards and in search results."
author: "Gtation Team"
---

Write the article in Markdown. Use ## for section headings.
```

The post shows up on `/blog`, in category and tag filters, search, the RSS feed
(`/blog/rss.xml`) and the sitemap. Its share image is generated automatically.

## Project structure

```
src/
  app/(site)/        pages (one folder per route) and their share images
  app/actions/       server actions: contact form, newsletter
  components/
    layout/          header, menu drawer, search, footer
    sections/        page sections (home, shared, blog)
    ui/              buttons, cards, form fields, accordion, etc.
    motion/          GSAP effects (smooth scroll, text reveals, pinning)
  content/           all site copy (see above)
  lib/               schemas, helpers, SEO (jsonld.ts, og.tsx), search
  styles/globals.css design tokens, typography, keyframes
e2e/                 Playwright smoke tests
```

Motion respects `prefers-reduced-motion`: smooth scrolling, pinning, text splitting, marquees
and the preloader all switch off. Smooth scrolling and pinning only run on screens 1200px and
wider with a mouse; per-letter text effects only from 992px.

## Deploying (Vercel)

1. Push this repository to GitHub and import it in Vercel (framework preset: Next.js).
2. Add the environment variables above for Production (and Preview if you want forms there).
3. Add the domain `gtation.com` (and `www`) in Vercel and update DNS at the registrar.
4. Enable **Web Analytics** in the Vercel project (cookie-free, no consent banner needed).
5. In Google Search Console, verify the domain and submit `https://gtation.com/sitemap.xml`.

Preview deployments are kept out of search engines by `src/app/robots.ts`. Security headers
(Content Security Policy, frame, referrer and permissions policies) are set in
`next.config.ts`; if you add a new third-party embed or script, add its domain to the CSP there.

The newsletter form is a stub (`src/app/actions/newsletter.ts`): connect it to Mailchimp,
Brevo or Resend Audiences before launch.

## Launch checklist

- [ ] Envato licence for the Neotix design confirmed for Gtation
- [ ] Real logo (light and dark SVG) in `src/components/layout/Logo.tsx`, and favicon in `src/app/icon.svg`
- [ ] All `[placeholder]` text replaced (search the repo for `[` in `src/content`)
- [ ] Real photos and client logos, with permission to use them
- [ ] Contact email decided and Resend + Turnstile keys added
- [ ] Newsletter provider connected
- [ ] Privacy policy and terms reviewed
- [ ] Domain, DNS and Vercel project set up
- [ ] Vercel Analytics on, Search Console verified, sitemap submitted
- [x] Lighthouse (mobile) ≥ 90 for accessibility, best practices and SEO on all tested pages;
      performance 87–98 (home page is the lowest because of its animation and sliders)
