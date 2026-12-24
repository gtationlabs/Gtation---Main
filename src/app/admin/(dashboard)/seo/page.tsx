import Link from "next/link";
import { AlertTriangle, CheckCircle2, Globe, Search } from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { GlassCard, StatusPill } from "@/components/admin/ui";

// SEO & Analytics — Pixso layout, honest data. Traffic numbers
// stay empty until GA4/Search Console are connected; the health
// checks below are computed from real database content.
export default async function AdminSeoPage() {
  const [
    pages,
    publishedPosts,
    postsMissingMeta,
    mediaWithoutAlt,
    mediaTotal,
    placeholderProjects,
    missingPricePackages,
    leadsTotal,
  ] = await Promise.all([
    db.page.findMany({ orderBy: { createdAt: "asc" } }),
    db.blogPost.count({ where: { status: "PUBLISHED" } }),
    db.blogPost.count({
      where: {
        status: "PUBLISHED",
        OR: [{ metaDescription: null }, { excerpt: null }],
      },
    }),
    db.media.count({ where: { altText: null } }),
    db.media.count(),
    db.portfolioProject.count({
      where: {
        OR: [
          { description: { contains: "[Placeholder]" } },
          { clientName: { contains: "[Placeholder]" } },
        ],
      },
    }),
    db.package.count({ where: { price: null } }),
    db.lead.count(),
  ]);

  const pagesMissingMeta = pages.filter(
    (page) => !page.metaTitle || !page.metaDescription,
  ).length;

  const checks: { label: string; detail: string; ok: boolean; href: string }[] = [
    {
      label: "Page meta titles & descriptions",
      detail:
        pages.length === 0
          ? "Run npm run db:seed to import pages first"
          : pagesMissingMeta === 0
            ? `All ${pages.length} pages have meta set`
            : `${pagesMissingMeta} of ${pages.length} pages missing meta`,
      ok: pages.length > 0 && pagesMissingMeta === 0,
      href: "/admin/pages",
    },
    {
      label: "Blog SEO fields",
      detail:
        postsMissingMeta === 0
          ? `${publishedPosts} published posts look complete`
          : `${postsMissingMeta} published posts missing meta/excerpt`,
      ok: postsMissingMeta === 0,
      href: "/admin/blog",
    },
    {
      label: "Image alt text",
      detail:
        mediaTotal === 0
          ? "No uploaded media yet"
          : mediaWithoutAlt === 0
            ? `All ${mediaTotal} images have alt text`
            : `${mediaWithoutAlt} of ${mediaTotal} images missing alt text`,
      ok: mediaTotal > 0 && mediaWithoutAlt === 0,
      href: "/admin/media",
    },
    {
      label: "Placeholder content",
      detail:
        placeholderProjects === 0 && missingPricePackages === 0
          ? "No placeholder copy or missing prices found"
          : `${placeholderProjects} placeholder projects · ${missingPricePackages} packages without price`,
      ok: placeholderProjects === 0 && missingPricePackages === 0,
      href: "/admin/portfolio",
    },
  ];
  const passed = checks.filter((check) => check.ok).length;
  const score = Math.round((passed / checks.length) * 100);

  const kpis = [
    {
      label: "SEO health",
      value: `${score}`,
      suffix: "/100",
      note: `${passed} of ${checks.length} checks passing`,
    },
    { label: "Organic visits", value: "—", suffix: "", note: "Connect GA4 to see traffic" },
    {
      label: "Published pages",
      value: `${pages.filter((page) => page.isPublished).length + publishedPosts}`,
      suffix: "",
      note: `${pages.length} pages · ${publishedPosts} blog posts`,
    },
    { label: "Leads captured", value: `${leadsTotal}`, suffix: "", note: "From the contact form" },
  ];

  return (
    <div>
      <AdminTopbar
        title="SEO & Analytics"
        subtitle="Search visibility, traffic and indexing health"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <GlassCard key={kpi.label}>
            <p className="text-sm text-[var(--admin-muted)]">{kpi.label}</p>
            <p className="mt-1 text-3xl font-extrabold text-[var(--admin-text)]">
              {kpi.value}
              {kpi.suffix ? (
                <span className="text-base font-semibold text-[var(--admin-faint)]">
                  {kpi.suffix}
                </span>
              ) : null}
            </p>
            <p className="mt-1 text-xs text-[var(--admin-faint)]">{kpi.note}</p>
          </GlassCard>
        ))}
      </div>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">SEO health checks</h2>
          <p className="text-sm text-[var(--admin-muted)]">
            Computed from your real content, not sample data
          </p>
          <ul className="mt-4 divide-y divide-[var(--admin-divider)]">
            {checks.map((check) => (
              <li key={check.label} className="flex items-center gap-3 py-3.5">
                {check.ok ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-lime-600" />
                ) : (
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--admin-text)]">
                    {check.label}
                  </span>
                  <span className="block text-xs text-[var(--admin-faint)]">
                    {check.detail}
                  </span>
                </span>
                <Link
                  href={check.href}
                  className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-3.5 py-1.5 text-xs font-semibold text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)]"
                >
                  Fix
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Site is on a <strong>preview subdomain</strong> — connect{" "}
              <strong>gtation.com</strong> to start real indexing.
            </span>
          </p>
        </GlassCard>

        <div className="grid gap-4">
          <GlassCard>
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5">
                <Globe className="h-5 w-5 text-teal-700" />
                <span>
                  <span className="block text-sm font-bold text-[var(--admin-text)]">
                    Google Analytics
                  </span>
                  <span className="block text-xs text-[var(--admin-faint)]">
                    GA4 · gtation.com
                  </span>
                </span>
              </span>
              <StatusPill tone="amber">Not connected</StatusPill>
            </div>
            <p className="mt-3 text-sm text-[var(--admin-muted)]">
              Traffic, leads and conversions will sync here once the GA4
              measurement ID is added at launch.
            </p>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5">
                <Search className="h-5 w-5 text-teal-700" />
                <span>
                  <span className="block text-sm font-bold text-[var(--admin-text)]">
                    Search Console
                  </span>
                  <span className="block text-xs text-[var(--admin-faint)]">
                    Keywords &amp; indexing
                  </span>
                </span>
              </span>
              <StatusPill tone="amber">Not connected</StatusPill>
            </div>
            <p className="mt-3 text-sm text-[var(--admin-muted)]">
              Sitemap and robots.txt are generated by the site. Submit the
              sitemap in Search Console after the real domain goes live.
            </p>
          </GlassCard>

          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">Keyword positions</h2>
            <p className="mt-2 rounded-2xl bg-[var(--admin-card)] px-4 py-6 text-center text-sm text-[var(--admin-muted)]">
              Rankings appear here after Search Console is connected — no sample
              numbers.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
