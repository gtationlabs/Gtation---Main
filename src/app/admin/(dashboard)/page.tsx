import Link from "next/link";

import { db } from "@/lib/db";
import { requireUser } from "@/lib/permissions";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

// Overview — Pixso layout with real database counts. Traffic chart and
// analytics arrive in Phase 2; nothing here shows invented numbers.
export default async function AdminOverviewPage() {
  const user = await requireUser();
  const [
    totalLeads,
    newLeads,
    services,
    projects,
    posts,
    team,
    clients,
    packages,
    recentLeads,
  ] = await Promise.all([
    db.lead.count(),
    db.lead.count({ where: { status: "NEW" } }),
    db.service.count(),
    db.portfolioProject.count(),
    db.blogPost.count({ where: { status: "PUBLISHED" } }),
    db.teamMember.count(),
    db.client.count(),
    db.package.count(),
    db.lead.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
  ]);

  const contentRows = [
    { label: "Services", detail: `${services} items`, href: "/admin/services" },
    { label: "Portfolio", detail: `${projects} projects`, href: "/admin/portfolio" },
    { label: "Blog", detail: `${posts} posts`, href: "/admin/blog" },
    { label: "Team", detail: `${team} members`, href: "/admin/team" },
    { label: "Clients", detail: `${clients} brands`, href: "/admin/clients" },
    { label: "Packages", detail: `${packages} plans`, href: "/admin/packages" },
  ];

  const kpis = [
    { label: "Total leads", value: totalLeads, note: "All enquiries received" },
    { label: "New leads", value: newLeads, note: "Waiting for a reply" },
    {
      label: "Content published",
      value: services + projects + posts,
      note: "Services, portfolio & blog",
    },
    { label: "Team members", value: team, note: "Shown on the website" },
  ];

  return (
    <div>
      <AdminTopbar
        title="Overview"
        subtitle={`Welcome back, ${user.name.split(" ")[0]} · GTATION website admin`}
      />

      {/* KPI cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-[24px] border border-white/70 bg-white/65 p-5 shadow-sm backdrop-blur-2xl"
          >
            <p className="text-sm text-emerald-950/60">{kpi.label}</p>
            <p className="mt-2 text-4xl font-extrabold text-emerald-950">{kpi.value}</p>
            <p className="mt-1 text-xs text-emerald-950/50">{kpi.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* Website content */}
        <section className="rounded-[24px] border border-white/70 bg-white/65 p-6 shadow-sm backdrop-blur-2xl">
          <h2 className="text-lg font-bold text-emerald-950">Website content</h2>
          <p className="text-sm text-emerald-950/50">
            What is live in the database right now.
          </p>
          <ul className="mt-4 divide-y divide-emerald-950/5">
            {contentRows.map((row) => (
              <li key={row.label}>
                <Link
                  href={row.href}
                  className="flex items-center justify-between py-3 text-sm transition hover:text-teal-700"
                >
                  <span className="font-semibold text-emerald-950">{row.label}</span>
                  <span className="text-emerald-950/50">{row.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Recent enquiries */}
        <section className="rounded-[24px] border border-white/70 bg-white/65 p-6 shadow-sm backdrop-blur-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-emerald-950">Recent enquiries</h2>
            <Link href="/admin/leads" className="text-sm font-medium text-teal-700">
              View all
            </Link>
          </div>
          {recentLeads.length === 0 ? (
            <p className="mt-4 text-sm text-emerald-950/50">
              No enquiries yet. New contact-form messages will appear here.
            </p>
          ) : (
            <ul className="mt-4 flex flex-col gap-4">
              {recentLeads.map((lead) => (
                <li key={lead.id} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">
                    {lead.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-emerald-950">
                      {lead.name}
                    </span>
                    <span className="block truncate text-xs text-emerald-950/50">
                      {lead.service ?? lead.source}
                    </span>
                  </span>
                  <span className="rounded-full bg-lime-100 px-2.5 py-1 text-[11px] font-semibold capitalize text-lime-800">
                    {lead.status.toLowerCase()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
