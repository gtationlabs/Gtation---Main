# GTATION Website — Backend Integration Plan
## একই repo-তে Next.js Full-Stack (gtationlabs/Gtation---Main)

**তারিখ:** 24 December 2026
**বর্তমান অবস্থা:** Next.js 15 + TypeScript frontend-only। Content hardcoded `src/content/*.ts` ফাইলে, blog MDX-এ। Database/auth/admin কিছুই নেই। শুধু contact + newsletter Server Action আছে।
**লক্ষ্য:** Pixso admin dashboard design (19 screen, light glass) অনুযায়ী পুরো website database-driven করা, যাতে office নিজে content বদলাতে পারে।

---

## 1. Architecture সিদ্ধান্ত

| বিষয় | সিদ্ধান্ত | কারণ |
|---|---|---|
| Repo | একই repo, আলাদা branch `feature/admin-backend` | এক deploy, type safety, CORS ঝামেলা নেই |
| Backend | Next.js Server Actions + Route Handlers | আলাদা server-এর খরচ/ঝামেলা অকারণ |
| Database | PostgreSQL (Supabase) | Office-এর সিদ্ধান্ত 24 Dec 2026; free tier যথেষ্ট |
| ORM | Prisma | Toufikul-এর পরিচিত, migration নিরাপদ |
| Auth | Session cookie (httpOnly) + bcrypt, role-based | Public signup নেই, শুধু admin/editor |
| Media | Cloudinary (free tier) | ছবি optimization + CDN ফ্রি |
| Email | Resend | Lead notification-এর জন্য |
| Hosting | Hostinger (Node.js) | Office-এর সিদ্ধান্ত 24 Dec 2026; এক deploy-এ site + admin + API |

**আলাদা backend কখন লাগবে:** mobile app, public API, বা ভারী background job এলে — তখন আলাদা করা যাবে। এখন না।

---

## 2. Database Schema (Prisma models)

### Auth
- **User** — id, name, email (unique), passwordHash, role (ADMIN/EDITOR), isActive, lastLoginAt, timestamps
- **Session** — id, userId, tokenHash, expiresAt, ip, userAgent
- **AuditLog** — id, userId, action, entity, entityId, details (JSON), ip, createdAt

### Content
- **Page** — id, slug (unique), title, metaTitle, metaDescription, isPublished
- **Section** — id, pageId, key (hero/services/...), title, subtitle, content (JSON), sortOrder, isVisible
- **Service** — id, slug, title, shortDescription, description, icon, image, features (JSON), sortOrder, isPublished
- **PortfolioProject** — id, slug, title, clientName, category, description, coverImage, gallery (JSON), liveUrl, results (JSON), sortOrder, isPublished
- **Package** — id, name, price, currency, period, features (JSON), isPopular, sortOrder, isPublished
- **BlogPost** — id, slug, title, excerpt, content (MDX/HTML), coverImage, authorId, category, tags (JSON), status (DRAFT/PUBLISHED), publishedAt, metaTitle, metaDescription
- **TeamMember** — id, name, role, photo, bio, socials (JSON), sortOrder, isVisible
- **Client** — id, name, logo, website, sortOrder, isVisible
- **Testimonial** — id, clientName, company, role, photo, quote, rating, sortOrder, isPublished
- **Faq** — id, question, answer, category, sortOrder, isPublished
- **JobPost** — id, slug, title, department, location, type, description, requirements, deadline, isPublished

### Leads & Media
- **Lead** — id, name, email, phone, company, service, budget, message, source (contact/package/career), status (NEW/CONTACTED/QUALIFIED/CLOSED), note, createdAt
- **NewsletterSubscriber** — id, email (unique), isActive, createdAt
- **Media** — id, url, publicId, altText, folder, size, width, height, uploadedById, createdAt

### Settings
- **SiteSetting** — id, key (unique), value (JSON) — site name, logo, phone, email, address, socials, office hours, SEO defaults

---

## 3. Folder Structure (নতুন যা যোগ হবে)

```
src/
  app/
    (site)/            # বর্তমান public website — অপরিবর্তিত layout
    admin/             # নতুন: admin panel (Pixso design অনুযায়ী)
      login/
      (dashboard)/
        page.tsx       # Overview
        leads/
        media/
        pages/
        services/
        portfolio/
        packages/
        blog/
        team/
        clients/
        testimonials/
        faq/
        career/
        seo/
        users/
        settings/
    api/               # দরকার হলে Route Handler (upload webhook ইত্যাদি)
  lib/
    db.ts              # Prisma client singleton
    auth.ts            # session তৈরি/যাচাই, password hash
    permissions.ts     # role check helper
    cloudinary.ts
    email.ts           # Resend
    validations/       # Zod schema (প্রতি form-এর)
  server/
    queries/           # database থেকে পড়া (public site + admin)
    actions/           # Server Actions (create/update/delete)
prisma/
  schema.prisma
  seed.ts              # src/content থেকে data তোলা + প্রথম admin
```

**নিয়ম:** Public site কখনো সরাসরি Prisma ডাকবে না — `server/queries` দিয়ে যাবে। Admin-এর প্রতিটা action-এ আগে session + role check, তারপর Zod validation, শেষে AuditLog।

---

## 4. ধাপে ধাপে কাজ (Phase)

### Phase 0 — প্রস্তুতি
- [x] Hosting সিদ্ধান্ত: Hostinger-এ frontend+backend, database Supabase (24 Dec 2026)
- [ ] Supabase project তৈরি (office account-এ হলে ভালো)
- [ ] Hostinger plan যাচাই: Node.js app support আছে কিনা (shared হলে চলবে না, VPS/Cloud লাগবে)
- [ ] Cloudinary + Resend account
- [ ] Branch তৈরি: `feature/admin-backend`
- [ ] `.env.example` update, আসল secret শুধু Vercel env-এ

### Phase 1 — Foundation
- [ ] Prisma install + schema + প্রথম migration
- [ ] Seed: `src/content/*.ts` থেকে সব content database-এ + প্রথম ADMIN user
- [ ] Auth: login page, session cookie, logout, middleware দিয়ে `/admin` রক্ষা
- [ ] Admin layout: Pixso অনুযায়ী light glass sidebar + topbar, আসল logo

### Phase 2 — Admin CRUD (Pixso screen অনুযায়ী)
- [ ] Overview (KPI, chart, recent leads)
- [ ] Leads & Messages (list, detail, status, note)
- [ ] Services, Portfolio, Packages
- [ ] Blog list + editor
- [ ] Team, Clients, Testimonials, FAQ, Career
- [ ] Media Library (Cloudinary upload, alt text)
- [ ] Pages & Sections, SEO & Analytics
- [ ] Users & Roles, Settings, Audit Log

### Phase 3 — Public site database-driven
- [ ] একে একে page বদলানো: home → services → portfolio → packages → blog → team → career
- [ ] প্রতিটা page-এ fallback: database খালি থাকলে পুরনো content file
- [ ] Contact/newsletter form → Lead/Subscriber table + email notification
- [ ] Cache: `revalidatePath` দিয়ে admin save-এর পর site update

### Phase 4 — Launch
- [ ] সব placeholder content আসল content দিয়ে বদলানো (office দেবে)
- [ ] Hero video ঠিক করা, office hours-এর অমিল মেটানো
- [ ] SEO: sitemap database থেকে, meta প্রতি page-এ
- [ ] Security check: rate limit login/form-এ, input validation, security header
- [ ] PR → review → merge → Vercel deploy → live যাচাই

---

## 5. খরচ (মাসিক, আনুমানিক)

| Service | Free tier | কখন paid লাগবে |
|---|---|---|
| Supabase PostgreSQL | 500 MB, যথেষ্ট | data বড় হলে Pro ~$25/মাস |
| Cloudinary | 25 credit/মাস | ছবি অনেক হলে |
| Resend | 3,000 email/মাস | lead বেশি হলে |
| Hostinger | বিদ্যমান plan | Node.js support-সহ plan লাগবে |

শুরুতে **মোট খরচ প্রায় শূন্য**।

---

## 6. ঝুঁকি ও সতর্কতা

1. **Repo office-এর সম্পত্তি** — branch + PR ছাড়া `main`-এ সরাসরি push নয়।
2. **Secret কখনো code/chat-এ নয়** — শুধু Vercel/Neon env-এ।
3. **Placeholder claim** (SEO #1, +124% traffic ইত্যাদি) database-এ তোলার আগে office-কে দিয়ে যাচাই — ভুয়া সংখ্যা live করা যাবে না।
4. **Admin password** seed-এর পর সঙ্গে সঙ্গে বদলানো, শক্ত password।
5. **Backup:** Supabase-এর daily backup; free tier-এ সীমিত, গুরুত্বপূর্ণ হলে Pro।
6. Public site ভাঙা যাবে না — Phase 3-তে page ধরে ধরে বদল, প্রতিবার deploy যাচাই।

---

## 7. প্রথম সপ্তাহের কাজ (approval পেলে)

1. দিন ১: Supabase + Prisma + schema + migration
2. দিন ২: Seed script (content migration) + admin user
3. দিন ৩: Auth + login + admin layout (Pixso style)
4. দিন ৪: Overview + Leads screen
5. দিন ৫: Services + Portfolio CRUD
6. দিন ৬–৭: Blog + Media, office-কে demo

---

*তৈরি: 24 December 2026 — repo যাচাইয়ের ভিত্তিতে (Next.js 15, hardcoded content, backend নেই)। Pixso admin design: https://pixso.net/app/design/RvPgokXh01Q0KkUQMVZIAQ*


---

## 8. Deploy সিদ্ধান্ত (24 December 2026)

- **Frontend + Backend:** Hostinger-এ একসাথে (Next.js Node.js server)
- **Database:** Supabase PostgreSQL
- **শর্ত:** Hostinger plan-এ Node.js app চালানোর সুবিধা থাকতে হবে। Shared hosting-এ Next.js server চলবে না — VPS/Cloud plan লাগবে। Deploy-এর আগে plan যাচাই বাধ্যতামূলক।
- **Supabase connection:** Prisma-র জন্য দুটো URL লাগবে — `DATABASE_URL` (pooler, port 6543, `?pgbouncer=true`) runtime-এর জন্য, আর `DIRECT_URL` (port 5432) migration-এর জন্য।
- **Env variable** Hostinger panel-এ বসবে, code-এ কখনো নয়।
