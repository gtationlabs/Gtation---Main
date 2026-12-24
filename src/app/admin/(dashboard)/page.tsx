import { db } from "@/lib/db";

// Overview — real counts from the database. Charts and recent activity
// arrive in Phase 2 with the rest of the dashboard screens.
export default async function AdminOverviewPage() {
  const [leads, newLeads, services, projects, posts, team] = await Promise.all([
    db.lead.count(),
    db.lead.count({ where: { status: "NEW" } }),
    db.service.count(),
    db.portfolioProject.count(),
    db.blogPost.count(),
    db.teamMember.count(),
  ]);

  const cards = [
    { label: "Total leads", value: leads },
    { label: "New leads", value: newLeads },
    { label: "Services", value: services },
    { label: "Portfolio projects", value: projects },
    { label: "Blog posts", value: posts },
    { label: "Team members", value: team },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-emerald-950">Overview</h1>
      <p className="mt-1 text-sm text-emerald-950/60">
        GTATION website admin — live counts from the database.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl"
          >
            <p className="text-sm text-emerald-950/60">{card.label}</p>
            <p className="mt-2 text-3xl font-bold text-emerald-950">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
