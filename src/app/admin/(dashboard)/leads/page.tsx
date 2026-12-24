import Link from "next/link";
import {
  ArrowUp,
  Eye,
  Globe,
  Mail,
  MessageCircle,
  Moon,
  Phone,
  Search,
  Send,
  Sun,
  Trash2,
} from "lucide-react";

import { db } from "@/lib/db";
import {
  deleteLead,
  updateLeadNote,
  updateLeadStatus,
} from "@/server/actions/leads";

// Leads & Messages — Pixso layout, real database data.
// Filters and selection live in the URL (?status=NEW&lead=<id>).
const FILTERS = [
  { key: "ALL", label: "All" },
  { key: "NEW", label: "New" },
  { key: "CONTACTED", label: "Contacted" },
  { key: "QUALIFIED", label: "Qualified" },
  { key: "CLOSED", label: "Closed" },
] as const;

const STATUS_STYLE: Record<string, string> = {
  NEW: "bg-lime-100 text-lime-800",
  CONTACTED: "bg-teal-100 text-teal-800",
  QUALIFIED: "bg-emerald-100 text-emerald-800",
  CLOSED: "bg-emerald-950/10 text-emerald-950/60",
};

function timeAgo(date: Date) {
  const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; lead?: string }>;
}) {
  const params = await searchParams;
  const filter = FILTERS.some((f) => f.key === params.status)
    ? params.status!
    : "ALL";

  const [counts, leads] = await Promise.all([
    db.lead.groupBy({ by: ["status"], _count: true }),
    db.lead.findMany({
      where: filter === "ALL" ? undefined : { status: filter as never },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
  ]);
  const countOf = (status: string) =>
    counts.find((c) => c.status === status)?._count ?? 0;
  const total = counts.reduce((sum, c) => sum + c._count, 0);

  const selected =
    leads.find((lead) => lead.id === params.lead) ?? leads[0] ?? null;

  const kpis = [
    { label: "New leads", value: countOf("NEW"), note: "Waiting for a reply" },
    { label: "Contacted", value: countOf("CONTACTED"), note: "In conversation" },
    { label: "Qualified", value: countOf("QUALIFIED"), note: "Serious enquiries" },
    { label: "Closed", value: countOf("CLOSED"), note: "Done or dropped" },
  ];

  return (
    <div>
      {/* Top bar */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-emerald-950">Leads &amp; Messages</h1>
          <p className="mt-1 text-sm text-emerald-950/60">
            Every enquiry from the website — in one inbox.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-sm text-emerald-950/50 backdrop-blur-xl md:flex">
            <Search className="h-4 w-4" />
            Search…
            <kbd className="rounded-md bg-emerald-950/5 px-1.5 py-0.5 text-[11px]">Ctrl K</kbd>
          </span>
          <span className="flex items-center gap-1 rounded-full border border-white/70 bg-white/60 p-1 backdrop-blur-xl">
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-emerald-950 shadow-sm">
              <Sun className="h-4 w-4 text-amber-500" /> Light
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-emerald-950/50">
              <Moon className="h-4 w-4" /> Dark
            </span>
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40">
            <ArrowUp className="h-4 w-4" /> Publish
          </span>
        </div>
      </div>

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

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* Enquiry list */}
        <section className="rounded-[24px] border border-white/70 bg-white/65 p-6 shadow-sm backdrop-blur-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-emerald-950">All enquiries</h2>
              <p className="text-sm text-emerald-950/50">
                {total} {total === 1 ? "enquiry" : "enquiries"} in total
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {FILTERS.map((f) => (
                <Link
                  key={f.key}
                  href={f.key === "ALL" ? "/admin/leads" : `/admin/leads?status=${f.key}`}
                  className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                    filter === f.key
                      ? "bg-[#0b2e2a] font-semibold text-white"
                      : "font-medium text-emerald-950/60 hover:bg-white"
                  }`}
                >
                  {f.label}
                </Link>
              ))}
            </div>
          </div>

          {leads.length === 0 ? (
            <p className="mt-8 rounded-2xl bg-white/70 px-5 py-8 text-center text-sm text-emerald-950/50">
              No enquiries here yet. When someone submits the website contact
              form, it will appear in this inbox.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-emerald-950/5">
              {leads.map((lead) => {
                const active = selected?.id === lead.id;
                return (
                  <li key={lead.id}>
                    <Link
                      href={`/admin/leads?${filter !== "ALL" ? `status=${filter}&` : ""}lead=${lead.id}`}
                      className={`grid grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)_auto_auto] items-center gap-3 rounded-2xl px-3 py-3 transition ${
                        active ? "bg-lime-100/70" : "hover:bg-white/70"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-emerald-950">
                          {lead.name}
                        </span>
                        <span className="block truncate text-xs text-emerald-950/50">
                          {lead.service ?? lead.company ?? "General enquiry"}
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm text-emerald-950/80">
                          {lead.phone ?? lead.email ?? "—"}
                        </span>
                        <span className="block truncate text-xs capitalize text-emerald-950/50">
                          {lead.source} · {timeAgo(lead.createdAt)}
                        </span>
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${STATUS_STYLE[lead.status]}`}
                      >
                        {lead.status.toLowerCase()}
                      </span>
                      <Eye className="h-4 w-4 text-emerald-950/40" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Detail panel */}
        {selected ? (
          <section className="rounded-[24px] border border-white/70 bg-white/65 p-6 shadow-sm backdrop-blur-2xl">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-800">
                {initials(selected.name)}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-lg font-bold text-emerald-950">
                  {selected.name}
                </h2>
                <p className="truncate text-sm text-emerald-950/50">
                  {selected.service ?? "General enquiry"} · {timeAgo(selected.createdAt)}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${STATUS_STYLE[selected.status]}`}
              >
                {selected.status.toLowerCase()}
              </span>
            </div>

            {selected.message ? (
              <blockquote className="mt-5 rounded-2xl bg-white/80 px-5 py-4 text-sm leading-relaxed text-emerald-950/80">
                “{selected.message}”
              </blockquote>
            ) : null}

            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {selected.phone ? (
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-teal-700" />
                  <span>
                    <span className="block font-semibold text-emerald-950">{selected.phone}</span>
                    <span className="block text-xs text-emerald-950/50">Phone / WhatsApp</span>
                  </span>
                </li>
              ) : null}
              {selected.email ? (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-teal-700" />
                  <span>
                    <span className="block font-semibold text-emerald-950">{selected.email}</span>
                    <span className="block text-xs text-emerald-950/50">Email</span>
                  </span>
                </li>
              ) : null}
              <li className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-teal-700" />
                <span>
                  <span className="block font-semibold capitalize text-emerald-950">
                    {selected.source}
                  </span>
                  <span className="block text-xs text-emerald-950/50">
                    {selected.createdAt.toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {selected.email ? (
                <a
                  href={`mailto:${selected.email}`}
                  className="flex items-center gap-2 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
                >
                  <Send className="h-4 w-4" /> Reply
                </a>
              ) : null}
              {selected.phone ? (
                <>
                  <a
                    href={`https://wa.me/${selected.phone.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full border border-emerald-950/10 bg-white px-4 py-2 text-sm font-medium text-emerald-950 transition hover:bg-lime-50"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                  <a
                    href={`tel:${selected.phone}`}
                    className="flex items-center gap-2 rounded-full border border-emerald-950/10 bg-white px-4 py-2 text-sm font-medium text-emerald-950 transition hover:bg-lime-50"
                  >
                    <Phone className="h-4 w-4" /> Call
                  </a>
                </>
              ) : null}
            </div>

            <form action={updateLeadNote} className="mt-6">
              <input type="hidden" name="id" value={selected.id} />
              <label className="text-sm font-semibold text-emerald-950">
                Internal note
                <textarea
                  name="note"
                  rows={2}
                  defaultValue={selected.note ?? ""}
                  placeholder="Add a note for the team…"
                  className="mt-2 w-full rounded-2xl border border-emerald-950/10 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-400/30"
                />
              </label>
              <button
                type="submit"
                className="mt-2 rounded-full border border-emerald-950/10 bg-white px-4 py-1.5 text-sm font-medium text-emerald-950 transition hover:bg-lime-50"
              >
                Save note
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-950/5 pt-5">
              <form action={updateLeadStatus} className="flex items-center gap-2">
                <input type="hidden" name="id" value={selected.id} />
                <label className="text-sm font-semibold text-emerald-950">
                  Status
                  <select
                    name="status"
                    defaultValue={selected.status}
                    className="ml-2 rounded-full border border-emerald-950/10 bg-white px-3 py-1.5 text-sm font-medium outline-none"
                  >
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="QUALIFIED">Qualified</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-[#0b2e2a] px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-emerald-900"
                >
                  Update
                </button>
              </form>
              <form action={deleteLead}>
                <input type="hidden" name="id" value={selected.id} />
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
              </form>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
