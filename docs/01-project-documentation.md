# Gtation Official Website: Project Documentation

**Reference template:** Neotix – IT Service & Solution HTML Template (Gramentheme, v1.0.0, Dec 2025, ThemeForest)
**Goal:** Build Gtation's official company website with the same look, structure and motion as the Neotix template, using Gtation's own brand, content and imagery.
**Prepared:** 25 Nov 2026

> **Licensing note.** Reusing Neotix's HTML, CSS, JS, SVG icons or images requires a valid Envato license held by Gtation (a Regular License covers one end product such as a single company site). The bundled icon font is **Font Awesome 6 Pro**, which is licensed separately from Envato; check that your purchase covers it or swap to Font Awesome Free / Lucide. All sample text, team photos, client logos, testimonials and stock imagery in the template are placeholders and must be replaced with Gtation's own.

---

## 1. What is in the ZIP

```
buyer-file/neotix/
├── index.html … index-4.html      4 home variants
├── about, service, service-details, project, project-details,
│   team, team-details, pricing, faq, news (blog standard),
│   news-grid, news-details, contact, 404 .html   (14 inner pages)
└── assets/
    ├── css/   bootstrap, all.min (FA6 Pro), animate, magnific-popup,
    │          meanmenu, nice-select, swiper-bundle, main.css (compiled)
    ├── scss/  24 partials (_variables, _typography, _buttons, _header, _hero, …)
    ├── js/    jQuery 3.7.1, Bootstrap bundle, GSAP + ScrollTrigger, ScrollSmoother,
    │          ScrollToPlugin, SplitText, TextPlugin, Swiper, WOW, CounterUp +
    │          Waypoints, MeanMenu, Nice-Select, Magnific Popup, Parallaxie,
    │          split-type, chroma, ajax-mail.js, main.js (~1,100 lines)
    ├── img/   home-1…home-4, inner-page, logo (black/white SVG), header thumbs
    └── webfonts/ Font Awesome 6 Pro
documentation/  Vendor's HTML help file
```

Notable facts from the source:
- It is a **static Bootstrap 5 + jQuery** template, no build step besides SCSS.
- Contact forms post to `contact.php`, **which is not included**. You need your own form backend.
- The four home variants target different niches: **Home 01 IT Solution**, **Home 02 IT Consulting**, **Home 03 Cyber Security**, **Home 04 AI**.
- The header preview thumbnails (`img/header/home-*.jpg`) are grey 240×300 placeholders.

---

## 2. Recommended sitemap for Gtation

The template's demo pages (Home 02–04, "Pages" dropdown, mega-menu of home demos) are for selling the theme. A real company site should flatten them.

| Route | Based on template page | Notes |
|---|---|---|
| `/` | `index.html` (Home 01) | Primary home. Optional sections borrowed from Home 02–04 listed in §4. |
| `/about` | `about.html` | |
| `/services` | `service.html` | Grid of all services |
| `/services/[slug]` | `service-details.html` | One page per Gtation service |
| `/portfolio` | `project.html` | Case-study grid |
| `/portfolio/[slug]` | `project-details.html` | |
| `/team` | `team.html` | Optional if team is small; can live on About |
| `/team/[slug]` | `team-details.html` | Optional |
| `/pricing` | `pricing.html` | Only if Gtation publishes prices |
| `/faq` | `faq.html` | |
| `/blog` | `news-grid.html` | Use Grid as main listing |
| `/blog/[slug]` | `news-details.html` | Sidebar: search, categories, recent, tags |
| `/contact` | `contact.html` | Info boxes + map + form |
| `/privacy`, `/terms` | (new) | Template links these to contact.html |
| `404` | `404.html` | |

**Main navigation:** Home · About · Services ▾ · Portfolio · Blog · Contact, plus phone and a "Get In Touch" CTA. Put Team, Pricing, FAQ in a "Company" dropdown or the footer.

---

## 3. Global layout (on every page)

1. **Preloader.** Full-screen panel with the brand name spelled out letter-by-letter (`data-text-preloader="N" "E" …`) animating in, then four column panels slide away (`.preloader.loaded`, fade after 600 ms). For Gtation spell **G-T-A-T-I-O-N**. Keep it short (< 1 s) or show only on first visit.
2. **Custom mouse cursor.** Small inner dot plus a lagging outer ring (`.cursor-inner/.cursor-outer`), both enlarge on `a, button, .cursor-pointer` hover. Desktop only.
3. **Back-to-top button.** Appears after scroll, smooth scrolls up.
4. **Header-top bar** (Home 01 only): address · email on the left, opening hours and social icons on the right. Dark background, small text.
5. **Header** (`.header-1`): logo left, centered menu with dropdowns, right side has search icon, phone number (`h6`) and orange pill "Get In Touch" button. Transparent over the dark hero with a white logo; becomes **sticky** with a solid background and the black logo after scrolling (`.sticky` class). Below 1200 px the menu collapses to a hamburger.
6. **Offcanvas sidebar** (mobile and hamburger): logo, close button, MeanMenu mobile nav, "Contact Info" list (address, email, hours, phone), "Get In Touch" button, social icons, dark overlay.
7. **Search popup:** full-width overlay dropping from the top with a single input "Type here to search…".
8. **Smooth scrolling:** GSAP ScrollSmoother wraps the page (`#smooth-wrapper > #smooth-content`, `smooth: 2`, `effects: true`).
9. **Breadcrumb banner** (inner pages): dark image background (`breadcrumb.jpg`), large H1 page title, "Home › Page" trail.
10. **Footer** (`.footer-section`): dark background image. Four columns: (a) white logo, short blurb, "Get started now" button; (b) "Company" links; (c) "Resources" links (the template misspells it "Recourse"); (d) "Subscribe Newsletter" email field, full-width subscribe button, social icons. Bottom bar: copyright and Privacy · Terms links.

---

## 4. Page-by-page section breakdown

Every section header uses the same **section title pattern**: a small uppercase pill (`.sub-title`, gear icon + label such as "ABOUT OUR COMPANY") above a large H2, often with a right-aligned paragraph and/or button in a `.section-title-area` flex row. Default vertical rhythm is `section-padding` (120 px desktop / 100 px ≤1199 / 80 px ≤991).

### 4.1 Home (index.html, Home 01)

| # | Section | Layout and content | Interactions |
|---|---|---|---|
| 1 | **Hero** `.hero-1` | Dark background image with orange glow. Left (col-6): eyebrow "NO.1 IT SOLUTION COMPANY" with gear icon, H1 "Best intelligent in transforms business." (80 px), one-line paragraph, two pill buttons (solid orange "Get started now", outline/dark "Let's talk"), rating badge image. Right (col-6): rounded hero photo with a floating white card ("Our clients ambitious businesses." with 3 stacked avatars + "+" icon) and a play button inside a rotating circular text badge. | Hero text char animation (`.text-anims`), floating card bob (`float-bob-y`), rotating text circle, video lightbox (Magnific Popup). |
| 2 | **Brand strip** | Row of 6 client logos. | Swiper autoplay loop (6 / 5.5 / 4.5 / 3.3 / 2 per view by breakpoint, speed 1300). |
| 3 | **About** | Section title spanning full width (long H2 statement). Below: col-4 image, col-8 with big counter "30+" + caption "Personalization at seems ultimate scale.", two paragraphs and "Know more us" button. | CounterUp, scale-on-scroll image. |
| 4 | **Services slider** | Title area: "EXPLORE OUR SERVICES" / H2 "Transforming Ideas Into Scalable Solutions." + paragraph + prev/next round arrow buttons. Full-bleed Swiper of 5 service cards: SVG icon, H3 title, paragraph, "Learn more" button. | Swiper with custom arrows; hover-active card (the hovered card gets `.active` and turns highlighted). |
| 5 | **Projects (stacked panels)** | Centered title "Showcase Of Our Recognized Work". 3 large cards: number "01.", H3, paragraph, button, tag pills (Mobile · App · Cloud · Network), project image on the right. | ≥1199 px: each `.project-panel` **pins and stacks** on scroll (ScrollTrigger pin, scrub). Image scale-in. |
| 6 | **Counter + integrations** | 2×2 grid of stat boxes (99% Client satisfaction, 1M+ Lines of code, 800+ Global clients, 247+ Support provided) beside a title block with rotating text circle. Then "Business Growth" title area "Innovate, Integrate, And Scale Your Business" + button, and two rows of integration/tool logos scrolling continuously in **opposite directions**. | CounterUp; Swiper `slidesPerView:auto`, `speed:6000`, `autoplay.delay:1` (marquee effect). |
| 7 | **Testimonials** | Centered title "Client Experiences Inspire Business Trust." Cards: 5 stars, quote, avatar + name + role, client logo on the right. | Swiper with arrows. |
| 8 | **Team** | Dark/bg-image section. Col-3 intro (title "Meet Expert Team.", paragraph, "More members" button) + 3 team cards (photo, social icons revealed on hover, name, role). | `tp_fade_anim` fade-from-left with staggered delays. |
| 9 | **FAQ / Process** | Title "Our Stream Process For Success." + 5-item accordion ("1. What services…"). | Custom accordion (one open at a time), WOW fadeInUp. |
| 10 | **Marquee** | Large outlined/solid text ticker separated by star SVGs, infinite horizontal scroll. Optional hover image that follows the cursor. | CSS keyframe marquee + mousemove image. |
| 11 | **News** | Title "Our Insight Latest News" + "More blogs". 3 cards: image (hover swap with duplicate image), date/category meta, H3 title, read-more. | `tp_fade_anim` stagger. |
| 12 | **Footer** | See §3. | |

**Optional sections from other home variants** you can drop into Gtation's home or inner pages:
- Home 02: big-number hero ("3k+"), 3-up feature boxes (Business / Digital / 24/7 Support), service list with background image, project slider, **video background band**, monthly/yearly **pricing toggle** with 3 plans, footer with "Join Our Community" newsletter.
- Home 03: 4 service cards with images, **feature list** (Threat detection, Data encryption, Vulnerability management, Access control), pricing (Starter / Essential / Professional), 4-up news list, **contact section with full form** (first/last name, email, phone, company email, message).
- Home 04: service list with icons, about with "20+" counter, video-play section ("Watch the magic happen behind scenes."), **stacking project cards that scale to 0.6 on scroll**, newsletter band.

### 4.2 About (`about.html`)
Breadcrumb "About us" → About (same as home §3) → Team (home §8) → Testimonials (home §7) → FAQ (home §9) → Brand strip.

### 4.3 Services (`service.html`)
Breadcrumb → white section with a **3-column grid of 6 service cards** (same card as home slider) → Contact band (`contact-section-3`): bg image, title "Secure Your Business—Reach Out To Our Team Member.", two office addresses (New York, Los Angeles) and the 6-field form → Brand strip.

### 4.4 Service details (`service-details.html`)
Breadcrumb → full-width top image → 8/4 grid.
- **Main (col-8):** H2, long paragraphs, two-column checklist (7 bullet items), H3 "Our range of corporate business" + paragraph, 3 numbered step boxes ("01. Assessment and planning", "02. Implementation and optimization", "03. …"), image pair, then a 5-item FAQ accordion.
- **Sidebar (col-4):** "More services" link list (active item highlighted), CTA card "Let's Bring Digital Ideas to Life." with phone and "Get in touch" button.

### 4.5 Portfolio (`project.html`)
Breadcrumb → grid of project cards (image, category, H3 title, arrow link). 5+ items.

### 4.6 Portfolio details (`project-details.html`)
Breadcrumb → top image → col-8 content (H2, paragraphs, H3 sub-head, checklist, **"Project gallery"** image grid with popups) + col-4 sidebar (**Project info** table: client, category, date, location/website, plus share icons; CTA card).

### 4.7 Team (`team.html`) and Team details (`team-details.html`)
Team: grid of team cards (photo, hover socials, name, role).
Team details: photo + bio (name, role, contact rows, socials), "More about me" text, **Skills** progress bars, **Career** timeline (2020 → 2024), and a "Contact me" form (name, email, phone, select, message).

### 4.8 Pricing (`pricing.html`)
Breadcrumb → Monthly/Yearly toggle tabs → 3 plan cards ($29 / $799 / $2,800 placeholders) with feature list and "Get started today" button. Middle plan highlighted.

### 4.9 FAQ (`faq.html`)
Breadcrumb → accordion list (5+ items), can be grouped by category.

### 4.10 Blog grid (`news-grid.html`), Blog standard (`news.html`), Blog details (`news-details.html`)
- Grid: 3-column cards (6 shown) + pagination.
- Standard: large post cards (image, meta, H3, excerpt, "Read More") + sidebar.
- Details: hero image, meta, article body (paragraphs, blockquote, image pair, list), tags + share row, comments list ("02 Comments"), "Leave a Comment" form (name, email, message), sidebar.
- **Sidebar widgets:** Search, All Categories (with counts), Recent Post (thumb + date + title), Popular Tags.

### 4.11 Contact (`contact.html`)
Breadcrumb → 3 info boxes (Our address · Contact Us (phone + email) · Open hour) → 6/6 split: Google Map embed | "Send Us A Message." form (full name, email, phone, service select via Nice-Select, message, "Send now").

### 4.12 404
Breadcrumb "Error 404" → big 404 illustration, H2 "Link broken or outdated", paragraph, "Back to home" button.

---

## 5. Design system

### 5.1 Color tokens (from `_variables.scss`)

| Token | Value | Use |
|---|---|---|
| `--theme` | `#F94D00` | Primary orange: buttons, accents, highlights, active states |
| `--header` | `#0B0D17` | Heading text, dark button hover fill, dark sections |
| `--text` | `#534F5A` | Body copy |
| `--bg` | `#EFEDE5` | Page background (warm off-white) and `.sub-title.style-3` |
| `--bg2` | `#0F172A` | Secondary dark (slate) |
| `--border` | `#02060A` | Borders, used at 8–10% opacity (`rgba(2,6,10,.08)`) |
| `--white` / `--black` | `#FFF` / `#000` | |
| Muted heading span | `rgba(15,23,42,.30)` | Second half of two-tone H2s |
| Glass on dark | `rgba(255,255,255,.08)` + `backdrop-filter: blur(16px)` | Pills / cards on dark backgrounds |
| White lines on dark | `rgba(255,255,255,.1)` | Dividers in dark sections/footer |
| Orange tints | `rgba(249,77,0,.3)` / `.5` | Glows, ripples |
| Shadow | `0 1px 14px rgba(0,0,0,.13)` | Cards |

**For Gtation:** swap `--theme` (and if needed `--header`, `--bg`) for Gtation's brand colors. Everything else derives from these tokens, so one change rebrands the whole site. Keep contrast ≥ 4.5:1 for text on the primary color (white on `#F94D00` is about 3.4:1, so prefer bold 18 px+ button labels or darken the orange to about `#CC3F00` (≈4.9:1) for small text).

### 5.2 Typography

| Role | Font | Size (desktop → mobile) | Weight / line height |
|---|---|---|---|
| Headings | **Plus Jakarta Sans** (200–800) | | |
| H1 | | 80 → 60 (≤1399) → 55 (≤1199) → 60 (≤991) → 55 (≤767) → 44 (≤575) → 34 (≤470) | 600 / 95% (130% ≤991), capitalize |
| H2 | | 48 → 44 → 40 → 36 → 40 → 30 | 600 / 117% |
| H3 | | 24 → 20 (≤575) | 600 / 133% |
| H4 / H5 / H6 | | 20 / 18 / 16 | 600 |
| Body | **Inter** (100–900) | 16 px (14 px ≤575) | 400 / 28 px |
| Eyebrow `.sub-title` | Plus Jakarta Sans | 14 px uppercase | 700, pill with 6×9 padding |
| Buttons | | 16 px | 700 |

Both fonts are free on Google Fonts (self-host with `next/font`).

### 5.3 Spacing, radius, layout
- Container: Bootstrap `container` (1320 px at ≥1400); `.custom-container` max 1323 px; `.brand-container` max 1660 px; header uses `container-fluid`.
- Section padding: 120 / 100 / 80 px.
- Grid gutter: Bootstrap `g-4` (24 px).
- Radii used: **8 px** (most cards), **10–12 px** (images, boxes), **16–20 px** (large panels), **100 px** (pills/buttons), **50%** (icons, avatars).
- Breakpoints (Bootstrap + custom): 450, 470, 500, 576, 768, 992, 1200, 1400, 1600, 1899.

### 5.4 Buttons
- **`.theme-btn`**: orange pill, white 16 px/700 label, padding `16px 40px 14px`, `fa-arrow-up-right` icon. Hover: a dark `#0B0D17` circle expands from the center via `clip-path: circle(0%→100%)` with `cubic-bezier(0,.96,.58,1.1)`.
- **`.theme-btn.style-2`**: outlined/dark variant used as the secondary hero CTA.
- **`.link-btn`**: orange text link, 16 px/600 heading font.
- **Round arrow buttons** (`.array-prev/.array-next`) for sliders.
- **Video button**: orange circle with play icon and ripple rings, inside a rotating circular text image.

### 5.5 Iconography and imagery
- Font Awesome 6 Pro (solid/regular/light/brands). Replace with FA Free or Lucide to avoid licensing issues.
- Service icons: custom SVGs (`home-1/icon/01–05.svg`). Gtation needs its own icon set in the same line style.
- Photo style: dark, warm-toned tech/office imagery with orange highlights; rounded corners; portrait team photos on neutral backgrounds.

---

## 6. Component inventory

| Component | Variants / props | Used on |
|---|---|---|
| `Preloader` | brand letters | global |
| `CustomCursor` | | global (desktop) |
| `BackToTop` | | global |
| `HeaderTopBar` | address, email, hours, socials | home |
| `Header` | transparent / sticky, light or dark logo, nav items, phone, CTA | global |
| `MegaMenu/Dropdown` | | header |
| `OffcanvasMenu` | nav, contact info, socials | global (≤1199) |
| `SearchOverlay` | | global |
| `Breadcrumb` | title, trail, bg image | inner pages |
| `SectionTitle` | eyebrow, title (with muted span), align left/center, light/dark | everywhere |
| `SectionTitleArea` | title + paragraph + button or slider arrows | everywhere |
| `Button` | primary, secondary/outline, link, with icon | everywhere |
| `VideoPlayButton` + `RotatingTextBadge` | video URL | hero, counter, video band |
| `Hero` | Home 01 layout | home |
| `BrandSlider` | logos[] | home, about, services |
| `AboutBlock` | image, counter, text | home, about |
| `ServiceCard` | icon, title, excerpt, href | home slider, services grid |
| `ServiceSlider` | services[] | home |
| `ProjectPanel` (stacking) | number, title, text, tags, image | home |
| `ProjectCard` | image, category, title | portfolio grid |
| `CounterStat` | value, suffix, label | home, about |
| `LogoMarqueeRows` | two logo rows, opposite directions | home |
| `TestimonialCard` + slider | rating, quote, avatar, name, role, company logo | home, about |
| `TeamCard` | photo, name, role, socials | home, about, team |
| `Accordion/FAQ` | items[], single-open | home, about, faq, service details |
| `TextMarquee` | words[], separator icon | home |
| `NewsCard` | image, date, category, title, href | home, blog |
| `BlogSidebar` | search, categories, recent posts, tags | blog |
| `PricingToggle` + `PricingCard` | monthly/yearly, plan, price, features, highlighted | pricing |
| `ContactInfoBox` | icon, title, lines | contact |
| `ContactForm` | fields config, service select | contact, services, team details |
| `NewsletterForm` | | footer |
| `SidebarCTA` | title, phone, button | service & project details |
| `ChecklistGrid` | items[] (2 columns) | details pages |
| `StepBoxes` | numbered steps | service details |
| `SkillBars`, `CareerTimeline` | | team details |
| `Gallery` | images[] with lightbox | project details |
| `Footer` | 4 columns, newsletter, bottom bar | global |

---

## 7. Animations and interactions (what to reproduce)

| Effect | Template implementation | Modern equivalent |
|---|---|---|
| Smooth page scroll | GSAP ScrollSmoother `smooth:2` | GSAP ScrollSmoother (free since GSAP 3.13) or Lenis |
| Heading character reveal | SplitText chars, `x:20, autoAlpha:0, stagger:.03`, triggers at `top 85%` (`.text-anim`, `.text-anims`) | GSAP SplitText in a `useGSAP` hook |
| Scrubbed heading fade-in | `.tz-itm-title` chars from opacity .3, scrub | same |
| Fade-in from direction | `.tp_fade_anim` with `data-fade-from`, `data-delay`, offset 40 px | reusable `<Reveal from="left" delay={.3}>` |
| Entrance animations | WOW.js + Animate.css `fadeInUp` with `data-wow-delay` | GSAP/ScrollTrigger batch, or IntersectionObserver + CSS |
| Image reveal | `.reveal` container slides in, image counter-slides and scales 1.3→1 | GSAP timeline |
| Image scale on scroll | `.scale img` 1.3→1; `.scale-animation` 0.8→1 (≥1024 px) | GSAP |
| 9-tile image mask reveal | `.tp-clip-anim` builds 9 mask divs | GSAP or CSS clip-path |
| Stacked project panels | ScrollTrigger pin per `.project-panel` (≥1199 px only) | GSAP `matchMedia` |
| Scaling stacked cards (Home 04) | scale to .6 + fade while pinned | GSAP |
| Counters | CounterUp + Waypoints | small `useCountUp` hook with IntersectionObserver |
| Sliders | Swiper (brand, services, testimonials, news, projects, logo marquee rows) | Swiper React |
| Infinite logo rows | Swiper `speed:6000, delay:1` | CSS keyframes (cheaper) |
| Text marquee | CSS keyframes, cursor-following image | CSS + small mousemove handler |
| Floating card | `float-bob-y` keyframes | CSS |
| Rotating text badge | CSS rotate keyframes | CSS |
| Button hover | clip-path circle expand | CSS |
| Hover-active cards | jQuery adds `.active` to hovered item | CSS `:hover` / state |
| Lightbox | Magnific Popup (video + images) | `yet-another-react-lightbox` or a dialog |
| Custom select | Nice-Select | native `<select>` styled, or Radix Select |
| Mobile menu | MeanMenu | custom accordion menu |
| Custom cursor | dot + ring follow mouse | small client component, disabled on touch |
| Preloader | letter animation + panels | CSS/GSAP, ≤1 s |

All of these must respect `prefers-reduced-motion: reduce` (skip SplitText, pinning, smooth scroll, marquees).

---

## 8. Recommended tech stack

**Recommended: rebuild in Next.js.** It keeps the exact look but gives Gtation proper SEO, fast pages, reusable components and an easy path to a CMS.

| Layer | Choice |
|---|---|
| Framework | **Next.js 15+ (App Router) + TypeScript**, static generation for all pages |
| Styling | **Tailwind CSS v4** with the tokens in §5 as CSS variables (or SCSS modules if the team prefers to port the template SCSS) |
| Animation | **GSAP 3.13+** (`gsap`, `@gsap/react`) with ScrollTrigger, ScrollSmoother, SplitText (all free now) |
| Sliders | **Swiper 11** (`swiper/react`) |
| Icons | **Lucide React** or Font Awesome Free (`@fortawesome/react-fontawesome`) |
| Fonts | `next/font/google`: Plus Jakarta Sans + Inter |
| Content | Phase 1: typed TS/MDX files in `/content`. Phase 2: headless CMS (Sanity, Payload or Strapi) for blog, services, portfolio, team |
| Forms | React Hook Form + Zod, Server Action or Route Handler sending via **Resend**/SMTP; Cloudflare Turnstile or hCaptcha for spam |
| Maps | Google Maps embed (lazy loaded) |
| Hosting | Vercel (or Netlify / Cloudflare Pages) |
| Analytics | Vercel Analytics or GA4 / Plausible |
| Quality | ESLint, Prettier, Lighthouse CI, Playwright smoke tests |

**Alternative (fastest):** keep the licensed static HTML, swap content/colors/images, wire a form backend, and host as a static site. Quicker, but harder to maintain and weaker for a blog/CMS.

Suggested folder structure:
```
src/
  app/(site)/layout.tsx           header, footer, preloader, cursor, smoother
  app/(site)/page.tsx             home
  app/(site)/about/page.tsx
  app/(site)/services/page.tsx  + [slug]/page.tsx
  app/(site)/portfolio/page.tsx + [slug]/page.tsx
  app/(site)/team/page.tsx      + [slug]/page.tsx
  app/(site)/pricing/page.tsx
  app/(site)/faq/page.tsx
  app/(site)/blog/page.tsx      + [slug]/page.tsx
  app/(site)/contact/page.tsx
  app/not-found.tsx
  app/api/contact/route.ts  (or server action)
  components/layout/  components/ui/  components/sections/  components/motion/
  content/  (site.ts, services.ts, projects.ts, team.ts, testimonials.ts, faqs.ts, posts/*.mdx)
  lib/  styles/globals.css
public/images/…
```

---

## 9. Content to replace with Gtation branding

| Template placeholder | Replace with |
|---|---|
| "Neotix" name, logo (`white-logo.svg`, `black-logo.svg`), favicon, preloader letters | Gtation logo (light + dark SVG), favicon set, "GTATION" letters |
| `hello@neotix.com`, `info@example.com` | Gtation email(s) |
| `+(528) 456-7592`, `+8 666 123-3562` | Gtation phone |
| "Riverside Park EU-1001", "374 William S Canning Blvd…", New York / Los Angeles offices | Gtation office address(es) |
| "Mon–Fri 09:00 AM – 06:00 PM", "Mon - Sat: 9:00 - 6:00" | Gtation hours and time zone |
| Social links (`#`) | Gtation Facebook, LinkedIn, X, Instagram, YouTube |
| Hero eyebrow "NO.1 IT SOLUTION COMPANY", H1, intro | Gtation tagline and value proposition |
| Services (Future AI innovations, Smart tech solutions, NextGen IT consulting, Digital cyber security, Modern software solution, Smart Brand Growth) | Gtation's actual service lines, each with slug, icon, summary, full page content |
| Projects (Smart connect, Digital desk, Modern route…) | Real Gtation case studies (client, industry, challenge, solution, results, gallery) |
| Stats (30+, 99%, 1M+, 800+, 247+) | Verified Gtation numbers only |
| Testimonials (Dianne Russell, Darlene Robertson) and client logos | Real clients with permission |
| Team (Ronald Richards, Esther Howard, Theresa Webb, Robert Allison) | Real Gtation team, photos, roles, LinkedIn |
| Integration logos (feature/01–17.png) | Tools/partners Gtation actually uses (check each brand's logo rules) |
| FAQs (5 generic IT questions) | Gtation FAQs |
| Pricing ($29 / $799 / $2,800) | Gtation plans, or remove the page |
| Blog posts | Gtation articles |
| Footer copy, newsletter, "Recourse" typo | Gtation copy, "Resources" |
| Map embed | Gtation office location |
| Contact form service options (Digital Marketing, Software & IT Service, Finance & Investment) | Gtation service list |
| All photography | Gtation's own photos or properly licensed stock |

Prepare a **content sheet** (one row per page section) before development so prompts can be run with real copy.

---

## 10. SEO

- One H1 per page (the template uses H2 for accordion questions and stats; use buttons/`dt` or styled `p` in those spots to keep the heading outline clean).
- Unique `<title>` and meta description per page via Next.js `generateMetadata`; pattern `"{Page} | Gtation"`.
- Open Graph and Twitter cards with a 1200×630 branded image per page.
- JSON-LD: `Organization` (logo, sameAs socials, contactPoint) and `WebSite` site-wide; `Service` on service pages; `BlogPosting` + `BreadcrumbList` on posts; `FAQPage` on FAQ.
- `sitemap.xml` and `robots.txt` via App Router conventions; canonical URLs; clean slugs.
- Descriptive `alt` text (template uses `alt="img"` everywhere; fix this).
- Real anchor links in menus (no `href="#"`).

## 11. Performance

- Next/Image for all images (AVIF/WebP, responsive `sizes`, `priority` only for the hero image). Target hero image < 200 KB.
- Self-host fonts with `next/font`, `display: swap`, only the weights used (400, 500, 600, 700, 800).
- Drop jQuery and the 10+ jQuery plugins; ship GSAP plugins only on pages that need them (dynamic import).
- Keep the preloader short or remove it; it delays LCP.
- Lazy load the map, video embeds (click-to-load YouTube) and below-the-fold sliders.
- Replace Swiper-driven infinite logo rows with CSS keyframes.
- Disable ScrollSmoother on touch devices (template already uses `smoothTouch: 0.1`) and pinning below 1199 px.
- Budgets: LCP < 2.5 s, CLS < 0.1, INP < 200 ms, JS < 200 KB gzipped on home.

## 12. Accessibility

- Text contrast ≥ 4.5:1 (check orange buttons, muted 30% heading spans, `opacity: .8` sub-titles).
- Visible focus styles on links, buttons, slider arrows, accordion headers.
- Accordion: `button` with `aria-expanded` / `aria-controls`; Offcanvas and search: focus trap, `Esc` to close, return focus.
- Sliders: pause on hover/focus, arrow buttons with `aria-label`, autoplay pause control for the logo marquee (WCAG 2.2.2).
- Custom cursor hidden for touch and when reduced motion is on; never hide the real cursor.
- `prefers-reduced-motion`: disable SplitText, pinning, smooth scroll, marquees, preloader.
- Form labels (not only placeholders), error messages tied with `aria-describedby`, success state announced with `aria-live`.
- Skip-to-content link; `lang="en"`; meaningful `alt` text.

## 13. Delivery checklist

- [ ] Envato license confirmed for Gtation (and icon font license, or icons swapped)
- [ ] Brand kit: logo (light/dark SVG), colors, favicon
- [ ] Content sheet filled for every page
- [ ] Photography and client-logo permissions
- [ ] Form email destination and spam protection
- [ ] Domain, DNS, hosting account
- [ ] Analytics + Search Console
- [ ] Privacy policy and terms pages
- [ ] Lighthouse ≥ 90 on Performance, Accessibility, Best Practices, SEO
