# Gtation Website: Development Prompts for an AI Coding Agent

Run these prompts **in order**, one per session or task. Each prompt is self-contained, but every one assumes the agent can read `docs/01-project-documentation.md` in the repo (copy the documentation file there first). After each prompt: run the app, check the page at 1440 px, 1024 px, 768 px and 390 px, then commit.

**How to use**
1. Create an empty repo and add `docs/01-project-documentation.md`.
2. If you hold the Envato license, also add the template under `reference/neotix/` (do not deploy this folder; add it to `.gitignore` if the repo is public). The prompts point the agent at the matching template file so it can copy exact spacing and styles.
3. Fill `{{…}}` placeholders with Gtation's real details, or leave them and the agent will keep them as obvious placeholders in `src/content`.

**Gtation details to fill in once** (paste into `src/content/site.ts` in Prompt 2):
```
{{COMPANY_NAME}} = Gtation
{{TAGLINE}}, {{SHORT_DESCRIPTION}}
{{PRIMARY_COLOR}} (default #F94D00), {{DARK_COLOR}} (default #0B0D17), {{BG_COLOR}} (default #EFEDE5)
{{EMAIL}}, {{PHONE}}, {{ADDRESS}}, {{HOURS}}, {{MAP_EMBED_URL}}
{{SOCIAL_LINKS}} (facebook, linkedin, x, instagram, youtube)
{{SERVICES}} (title, slug, icon, summary, body)
{{DOMAIN}} e.g. https://gtation.com
```

---

## Prompt 0: Shared rules (paste at the top of every session)

```
You are building the official website for Gtation, a company site whose look, layout and
motion closely match the Neotix IT template described in docs/01-project-documentation.md.
Read that file before you start.

Rules:
- Stack: Next.js (App Router) + TypeScript (strict) + Tailwind CSS v4, GSAP 3.13+ with
  @gsap/react (ScrollTrigger, ScrollSmoother, SplitText), Swiper 11, lucide-react icons,
  next/font (Plus Jakarta Sans for headings, Inter for body). No jQuery.
- All copy, links and images come from typed files in src/content/. No hard-coded text in
  components except UI labels.
- Use the design tokens in docs §5 as CSS variables; never hard-code hex values in components.
- Every animation lives in a client component under src/components/motion/ and must be
  disabled when prefers-reduced-motion is reduce. Pinning and smooth scroll only ≥1200px
  and on non-touch devices.
- Use next/image with width/height or fill+sizes. Meaningful alt text.
- Semantic HTML, one H1 per page, keyboard accessible, visible focus rings.
- Server components by default; add "use client" only where needed.
- If reference/neotix/ exists, open the matching HTML and SCSS partial and match spacing,
  sizes, radii and hover states. Do not copy template images or the template's
  Font Awesome Pro files into public/.
- When done: run `npm run lint` and `npm run build`, fix errors, and summarize what you built.
```

---

## Prompt 1: Project setup

```
Set up the project.
1. Create a Next.js app with TypeScript, Tailwind v4, ESLint, src/ dir, App Router,
   import alias @/*. Add Prettier.
2. Install: gsap @gsap/react swiper lucide-react clsx tailwind-merge
   react-hook-form zod @hookform/resolvers.
3. Create the folder structure from docs §8 (app/(site)/..., components/{layout,ui,sections,motion},
   content/, lib/).
4. In src/app/layout.tsx load Plus Jakarta Sans (400–800) and Inter (400–700) with next/font,
   expose them as --font-heading and --font-body, set lang="en".
5. Add src/lib/cn.ts (clsx + tailwind-merge).
6. Add a placeholder home page that renders "Gtation" so the build passes.
Output the final tree.
```

## Prompt 2: Design tokens, typography and base styles

```
Implement the design system from docs §5 in src/styles/globals.css (imported by layout).
- CSS variables: --theme {{PRIMARY_COLOR}}, --theme-strong (accessible darker shade for small
  text on white, about #CC3F00 if theme is #F94D00), --header #0B0D17, --text #534F5A,
  --bg #EFEDE5, --bg2 #0F172A, --border #02060A, --white, --black, --shadow
  0 1px 14px rgba(0,0,0,.13). Map them to Tailwind v4 theme colors (bg-theme, text-header…).
- body: Inter 16px/28px, color --text, background --bg, overflow-x hidden; 14px under 576px.
- h1–h6: Plus Jakarta Sans, weight 600, color --header, with the exact responsive sizes and
  line heights in the typography table (H1 80→34px, H2 48→30px, H3 24→20px, H4 20, H5 18, H6 16).
  Implement with clamp() or breakpoint utilities so values match at 1400/1200/992/768/576/470.
- Container utilities: .container (max 1320px, 12px padding), .custom-container (1323px),
  .brand-container (1660px).
- .section-padding: 120px / 100px (≤1199) / 80px (≤991) vertical.
- Radii tokens: sm 8px, md 12px, lg 20px, pill 100px.
- Keyframes: float-bob-y, rotate (rotating text badge), marquee-left, marquee-right, ripple.
- A global reduced-motion rule that disables these keyframes.
Also create src/content/site.ts holding all company details (name, tagline, email, phone,
address, hours, socials, nav, footer links) using the {{…}} values or clear placeholders.
Create a /styleguide page (noindex) showing colors, headings, buttons and section titles.
```

## Prompt 3: UI primitives

```
Build reusable UI components in src/components/ui/ and show them on /styleguide.
1. Button: variants primary (orange pill, white 16px/700 label, padding 16px 40px 14px,
   arrow-up-right icon), secondary (dark/outline, used as "Let's talk"), link (theme color text).
   Hover effect from the template: a dark #0B0D17 circle grows from the center using
   ::before with clip-path circle(0%→100% at 50% 50%), transition cubic-bezier(0,.96,.58,1.1).
   Renders as next/link when href is given.
2. SectionTitle: props eyebrow, title (supports a muted <span> part at rgba(15,23,42,.3)),
   align left|center, tone light|dark, as h1|h2. Eyebrow is a 14px uppercase 700 pill
   (6px 9px padding, radius 100px) with a small gear/brand icon; variants white bg, glass
   (rgba(255,255,255,.08) + blur 16px) for dark sections, and --bg colored.
3. SectionTitleArea: flex row with SectionTitle on the left and a slot on the right
   (paragraph, button or slider arrows); wraps with 30px gap under 992px.
4. SliderArrows: two 56px round buttons with chevrons, aria-labels.
5. VideoButton: orange circle with play icon, two ripple rings, opens a lightbox dialog
   (accessible, Esc to close, YouTube iframe loaded only on open). RotatingTextBadge: a
   circular SVG text path ("{{COMPANY_NAME}} • IT SOLUTIONS •") rotating slowly around it.
6. Accordion: single-open, button headers with aria-expanded/controls, numbered titles
   ("1. Question"), plus/minus icon, smooth height animation.
7. CounterStat: animates from 0 to value when 50% visible (IntersectionObserver), supports
   suffix (+, %, M+), tabular numbers.
8. Breadcrumb: dark banner with bg image + overlay, H1 title, "Home › Page" trail with
   BreadcrumbList JSON-LD.
```

## Prompt 4: Global layout (header, offcanvas, search, footer)

```
Build the site shell in src/app/(site)/layout.tsx. Reference: reference/neotix/index.html
header + footer, scss/_header.scss, _footer.scss, _meanmenu.scss.
1. HeaderTopBar (home only, hidden <1200px): dark strip; left address · email; right clock
   icon + hours and social icons.
2. Header: container-fluid; logo left (white logo when transparent, dark when sticky),
   desktop nav center with hover dropdowns (Services list from content, Company: Team,
   Pricing, FAQ), right side: search icon button, phone number with icon, primary
   "Get In Touch" button. Transparent and absolute over the hero on home; after 200px
   scroll becomes fixed with solid background, shadow and slide-down animation.
   Inner pages start in the same transparent style over the breadcrumb.
   Below 1200px show a hamburger.
3. Offcanvas: right-side drawer with logo, close button, collapsible mobile nav, "Contact Info"
   (address, email, hours, phone with icons), Get In Touch button, socials, dark overlay.
   Focus trap, Esc closes, body scroll lock.
4. SearchOverlay: full-width panel sliding from top with one input, submits to /blog?q=.
5. Footer: dark bg image with overlay. Columns: (logo, blurb, "Get started now"),
   Company links, Resources links (services), Subscribe Newsletter (email input,
   full-width button, socials). Bottom bar: "© {year} Gtation. All rights reserved." and
   Privacy policy · Terms links. Columns stack on mobile.
6. BackToTop button (appears after 400px).
7. Skip-to-content link.
All data from src/content/site.ts.
```

## Prompt 5: Global motion layer

```
Create src/components/motion/ (all client components, all disabled for reduced motion):
1. SmoothScroll: wraps the page in #smooth-wrapper/#smooth-content and creates
   ScrollSmoother {smooth: 1.5–2, effects: true, smoothTouch: 0.1} only ≥1200px and
   non-touch. Clean up on route change.
2. SplitReveal: SplitText chars+words, from {x:20, autoAlpha:0, stagger:.03, duration:1,
   ease:'power2.out'} when the element hits top 85%. Use on H1/H2 via a prop on SectionTitle.
3. Reveal: wrapper with props from ('bottom'|'left'|'right'|'top'), offset (40), delay,
   duration (.75); fades in once at top 85%. Replaces WOW fadeInUp and tp_fade_anim.
4. ImageScale: image starts at scale 1.3 and settles to 1 while scrolling into view.
5. ImageReveal: container slides in from xPercent -100 while the image counter-slides
   and scales 1.3→1 (template .reveal).
6. Preloader: full-screen dark panel, letters of "GTATION" fade/rise in one by one, then
   4 vertical panels slide away. Total ≤ 1s, only on first visit per session
   (sessionStorage), skipped for reduced motion.
7. CustomCursor: 8px theme-colored dot + 36px ring that follows with lag; both grow on
   hover over a, button, [data-cursor]. Only for (pointer: fine). Never hide the native cursor.
Use useGSAP for scoping and cleanup, register plugins once in src/lib/gsap.ts.
```

## Prompt 6: Home page, part 1 (hero, brands, about, services)

```
Build src/app/(site)/page.tsx sections 1–4 from docs §4.1, each as a component in
components/sections/home/. Content from src/content/home.ts.
Reference: reference/neotix/index.html, scss/_hero.scss, _brand.scss, _about.scss, _service.scss.
1. Hero: dark background image with orange glow (use a CSS radial-gradient fallback until
   Gtation's image is ready), padding 175px top / 100px bottom. Left col: eyebrow
   "{{HERO_EYEBROW}}", H1 {{TAGLINE}} with SplitReveal, intro paragraph, Primary
   "Get started now" + Secondary "Let's talk" buttons, rating badge (stars + "4.9/5 from
   clients" as real text, not an image). Right col: rounded hero image (priority), a
   floating white card with 3 overlapping avatars + plus icon + "Our clients ambitious
   businesses." (float-bob-y), and VideoButton inside RotatingTextBadge at the image corner.
   Stack on <992px.
2. BrandSlider: client logos in Swiper autoplay loop (6 / 5.5 / 4.5 / 3.3 / 2 per view at
   1400/1200/992/768/0), grayscale → color on hover.
3. About: full-width SectionTitle with a long statement H2; below a 4/8 grid: image (ImageScale)
   | big CounterStat "30+" with caption, two paragraphs, "Know more us" button → /about.
4. ServiceSlider: SectionTitleArea (eyebrow "EXPLORE OUR SERVICES", H2, paragraph,
   SliderArrows). Full-bleed Swiper of ServiceCard (icon, H3 link, excerpt, "Learn more"
   button) with 4/3/2/1 per view. The hovered card becomes active (dark background,
   white text, orange icon bg); first card active by default.
```

## Prompt 7: Home page, part 2 (projects, counters, integrations, testimonials)

```
Add home sections 5–7. Reference: scss/_project.scss, _cta.scss/_feature.scss, _testimonial.scss.
1. ProjectPanels: centered title "Showcase Of Our Recognized Work". Three large rounded
   cards (number "01.", H3 link, paragraph, Primary button, tag pills, image right).
   ≥1200px: each card pins at top 10% and the next card scrolls over it (ScrollTrigger
   pin, pinSpacing false, endTrigger = wrapper). Below 1200px: normal stacked cards.
   Projects come from src/content/projects.ts (featured: true).
2. CounterSection: 2×2 CounterStat boxes (99% Client satisfaction, 1M+ Lines of code,
   800+ Global clients, 247+ Support provided, all editable) next to a SectionTitle block
   with RotatingTextBadge. Then a SectionTitleArea "Innovate, Integrate, And Scale Your
   Business" + button, followed by two rows of tool/partner logos in rounded white tiles
   scrolling infinitely in opposite directions (pure CSS marquee, pause on hover, a
   visible pause button for accessibility).
3. Testimonials: centered SectionTitle; Swiper of cards (5 stars, quote, avatar, name,
   role, company logo), 2 per view desktop / 1 mobile, SliderArrows, autoplay pauses on
   hover/focus.
```

## Prompt 8: Home page, part 3 (team, FAQ, marquee, news) and home SEO

```
Add home sections 8–11. Reference: scss/_team.scss, _faq.scss, _news.scss.
1. TeamSection: bg-image section; 3/3/3/3 grid: intro column (SectionTitle "Meet Expert Team.",
   paragraph, "More members" → /team) + 3 TeamCards (portrait image radius 12px, social
   icons slide in on hover/focus, name, role). Reveal from left with delays .3/.5/.7.
2. FAQSection: SectionTitle "Our Stream Process For Success." + Accordion (5 items from
   src/content/faqs.ts, first open).
3. TextMarquee: big heading-font words ("Cloud", "Software", "AI", "Security", … from
   content) separated by star icons, scrolling left forever; optional floating image that
   follows the cursor inside the band (desktop only).
4. NewsSection: SectionTitleArea "Our Insight Latest News" + "More blogs" → /blog; 3 NewsCards
   (image with zoom on hover, date + category, H3 link) from the 3 latest posts.
5. Home metadata: title "Gtation | {{TAGLINE}}", description, Open Graph image, and
   Organization + WebSite JSON-LD.
Check the whole home page at all breakpoints and with reduced motion on.
```

## Prompt 9: Content model

```
Create typed content in src/content/ with zod schemas in src/lib/content-schema.ts:
- services.ts: slug, title, icon, excerpt, heroImage, intro, checklist[], sections[],
  steps[] (number, title, text), gallery[], faqs[].
- projects.ts: slug, title, client, category, date, location, website, tags[], cover,
  excerpt, body sections, checklist[], gallery[], featured.
- team.ts: slug, name, role, photo, bio, email, phone, socials, skills[{label, value}],
  career[{year, title, text}].
- testimonials.ts, faqs.ts (with category), pricing.ts (monthly/yearly plans, features,
  highlighted), clients.ts (logos), integrations.ts.
- Blog posts as MDX in src/content/posts/*.mdx with frontmatter (title, slug, date,
  category, tags, cover, excerpt, author). Add helpers getAllPosts, getPost,
  getCategories, getTags, getRecentPosts.
Seed every file with clearly marked placeholder entries ("[Placeholder] …") so pages
render.
Validate content at build time.
```

## Prompt 10: About page

```
Build /about from docs §4.2: Breadcrumb "About us" → About section (reuse home About) →
optional "Mission / Vision / Values" 3-card row (new, same card style as services) →
TeamSection → Testimonials → FAQSection → BrandSlider. Add metadata and BreadcrumbList.
Reuse components only; no new styling unless needed.
```

## Prompt 11: Services list and service detail

```
1. /services: Breadcrumb "Our services" → white section with a 3-column grid of ServiceCard
   (all services, same hover-active behavior) → ContactBand (bg image, SectionTitle
   "Let's talk about your project", office address cards, ContactForm compact variant)
   → BrandSlider.
2. /services/[slug] with generateStaticParams + generateMetadata + Service JSON-LD.
   Reference: reference/neotix/service-details.html.
   Layout: Breadcrumb → full-width rounded top image → 8/4 grid.
   Main: H2, paragraphs, two-column ChecklistGrid (check icons), H3 sub-heading + paragraph,
   StepBoxes (3 numbered boxes), two-image row, Accordion of service FAQs.
   Sidebar (sticky on desktop): "More services" list with active state and arrow icons,
   SidebarCTA dark card "Let's Bring Digital Ideas to Life." with phone + "Get in touch".
   Sidebar moves below content under 992px.
```

## Prompt 12: Portfolio list and detail

```
1. /portfolio: Breadcrumb "Our Portfolio" → category filter chips (All + categories,
   client-side filter with URL ?category=) → grid of ProjectCards (image with scale hover,
   category, H3, arrow button), 2 columns desktop, 1 mobile.
2. /portfolio/[slug]: Breadcrumb → top image → 8/4 grid. Main: H2, paragraphs,
   H3 "Our approach", ChecklistGrid, "Project gallery" 2×2 grid opening an accessible
   lightbox, results section with 3 CounterStats. Sidebar: "Project info" table (Client,
   Category, Date, Location, Website) + share icons, SidebarCTA. Prev/next project links
   at the bottom. Metadata + JSON-LD (CreativeWork).
```

## Prompt 13: Team pages

```
1. /team: Breadcrumb "Our team" → grid of TeamCards (4/3/2/1 columns).
2. /team/[slug]: Breadcrumb → 5/7 grid: portrait | name H2, role, bio, contact rows
   (phone, email), socials. Then "More about me" text, Skills progress bars (animate width
   on view, aria-valuenow), Career timeline (year, title, text), and "Contact me" form
   (reuse ContactForm with a hidden field for the team member).
If Gtation does not want public team profiles, set a flag in site.ts that hides /team/[slug]
links and returns notFound().
```

## Prompt 14: Pricing and FAQ pages

```
1. /pricing: Breadcrumb "Pricing" → centered SectionTitle → Monthly/Yearly toggle (role="tablist",
   shows "Save 20%" badge on yearly) → 3 PricingCards (plan name, price + /month,
   description, feature list with check/cross icons, Primary "Get started today" → /contact
   ?plan=slug). Middle card highlighted (dark background, orange accents, slightly raised).
   → FAQSection filtered to category "pricing".
   Hide the page from nav and sitemap if site.ts pricing.enabled is false.
2. /faq: Breadcrumb "FAQ" → category tabs → Accordion per category → small CTA band.
   Add FAQPage JSON-LD.
```

## Prompt 15: Blog

```
Reference: news-grid.html, news.html, news-details.html, scss/_news.scss.
1. /blog: Breadcrumb "Blog" → 3-column NewsCard grid (9 per page) with numbered pagination
   (/blog/page/2) and ?q= search, ?category=, ?tag= filters.
2. /blog/[slug]: Breadcrumb "Blog details" → 8/4 grid. Article: cover image, meta row (date,
   author, category, read time), MDX body styled with a prose class matching the template
   (blockquote with orange left bar and quote icon, image pairs, lists), tags + share row,
   author box, prev/next posts.
   Comments: skip real comments for now; render a "Leave a comment" form that posts to the
   contact endpoint with type "comment", or hide it via site.ts flag.
3. BlogSidebar (sticky on desktop): Search, All Categories with counts, Recent Posts
   (thumb, date, title), Popular Tags pills.
4. Add BlogPosting + BreadcrumbList JSON-LD and an RSS feed at /blog/rss.xml.
```

## Prompt 16: Contact page and form backend

```
1. /contact: Breadcrumb "Contact us" → 3 ContactInfoBoxes (Our address, Contact us: phone +
   email links, Open hours) → 6/6 grid: lazy Google Map iframe ({{MAP_EMBED_URL}}, title
   attribute) | "Send Us A Message." form.
2. ContactForm (shared): full name, email, phone, service select (from services.ts),
   message, consent checkbox, honeypot field, Cloudflare Turnstile (env keys optional in dev).
   react-hook-form + zod; labels visible (or sr-only with placeholders); inline errors with
   aria-describedby; aria-live success/error message; submit button loading state.
3. Server Action (or /api/contact route) validates with the same zod schema, verifies
   Turnstile, rate-limits by IP (simple in-memory or Upstash), and sends an email via Resend
   to CONTACT_TO_EMAIL with reply-to set to the sender. Env vars: RESEND_API_KEY,
   CONTACT_TO_EMAIL, TURNSTILE_SECRET_KEY, NEXT_PUBLIC_TURNSTILE_SITE_KEY. Document them in
   .env.example.
4. Footer newsletter form posts to a separate action (stub that logs + TODO for the chosen
   provider: Mailchimp, Brevo or Resend Audiences).
```

## Prompt 17: 404, legal pages, search

```
1. app/not-found.tsx: Breadcrumb "Error 404" → large "404" graphic (SVG/text, theme colors),
   H2 "Page not found", paragraph, "Back to home" button, plus links to Services and Contact.
2. /privacy and /terms: simple prose pages with Breadcrumb, content from MDX placeholders.
3. Make the SearchOverlay search blog posts, services and projects: a small /search page
   that reads ?q= and lists matches grouped by type.
```

## Prompt 18: SEO, sitemap and metadata

```
1. Root metadata: metadataBase {{DOMAIN}}, title template "%s | Gtation", default description,
   Open Graph/Twitter defaults, icons (favicon.ico, icon.svg, apple-touch-icon), theme color.
2. app/sitemap.ts covering all static routes and all dynamic slugs; app/robots.ts.
3. Dynamic OG images with next/og: dark background, Gtation logo, page title, orange accent.
4. JSON-LD helper in src/lib/jsonld.ts (Organization, WebSite, Service, BlogPosting,
   BreadcrumbList, FAQPage) and check every page has the right one.
5. Audit the heading outline on every page: one H1, no headings used just for styling
   (accordion questions and stat numbers should not be H2).
```

## Prompt 19: Performance and accessibility pass

```
Audit and fix:
- Run Lighthouse (mobile) on /, /services, /services/[first], /blog/[first], /contact.
  Targets ≥ 90 in all four categories; LCP < 2.5s, CLS < 0.1.
- Dynamic-import GSAP plugins and Swiper only where used; confirm home JS < 200 KB gzip.
- Hero image priority + correct sizes; all other images lazy; fonts limited to used weights.
- Check contrast of every text/background pair (especially white on theme orange,
  30%-opacity heading spans, 80%-opacity eyebrows). Use --theme-strong where needed.
- Keyboard-only run through header, dropdowns, offcanvas, search, sliders, accordion, forms.
- Reduced-motion run: no smooth scroll, no pinning, no SplitText, marquees paused, no preloader.
- Add Playwright smoke tests: every route returns 200, contact form validation, offcanvas
  opens/closes with keyboard.
Report findings and fixes.
```

## Prompt 20: Deployment

```
Prepare for production on Vercel:
- .env.example complete; README with setup, scripts, content editing guide (where each
  piece of text and image lives), and how to add a service, project, team member, or post.
- Security headers in next.config (CSP allowing YouTube, Google Maps, Turnstile;
  X-Frame-Options, Referrer-Policy, Permissions-Policy).
- Redirects for any old Gtation URLs (list in redirects.ts).
- Vercel Analytics (or GA4/Plausible behind a consent banner if required).
- Final checklist from docs §13.
```

---

## Optional prompts

**O1: Headless CMS migration.** "Move services, projects, team, testimonials, FAQs and posts from src/content to Sanity (or Payload). Keep the same zod-validated types, add ISR with on-demand revalidation from a CMS webhook, and keep a local fallback for development."

**O2: Extra sections from other home variants.** "Add a VideoBand section (Home 02/04 'Watch the magic happen behind scenes.'), a FeatureList with 4 icon items (Home 03), and stacking scale-down cards (Home 04: cards scale to 0.6 and fade while pinned). Make each available to any page through the content files."

**O3: Dark sections polish.** "Match the template's glass pills (rgba(255,255,255,.08) + blur 16px), 10% white dividers and orange glows on all dark sections."

**O4: Multilingual.** "Add i18n routing (en + {{SECOND_LANGUAGE}}) with next-intl; translate content files; hreflang tags in metadata."
