import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Eye, Image as ImageIcon, Pencil, Plus, Trash2 } from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import {
  FilterTabs,
  GlassCard,
  PrimaryButton,
  StatusPill,
  TextAreaField,
  TextField,
  ToggleField,
} from "@/components/admin/ui";
import { deleteProject, saveProject } from "@/server/actions/content";

// Portfolio — Pixso layout: placeholder warning banner, category
// filter tabs, project cards with cover, tags and actions.
// Edit/add form opens via ?edit=<id> or ?new=1.
const CATEGORIES = ["All", "Website", "Social", "Ads", "SEO", "Branding"] as const;

const COVER_TINTS = [
  "from-lime-200/80 to-emerald-100/60",
  "from-teal-200/80 to-cyan-100/60",
  "from-amber-200/80 to-yellow-100/60",
  "from-sky-200/80 to-blue-100/60",
  "from-violet-200/80 to-purple-100/60",
  "from-rose-200/80 to-pink-100/60",
];

function isPlaceholder(clientName: string | null, description: string | null) {
  const text = `${clientName ?? ""} ${description ?? ""}`.toLowerCase();
  return /client [a-f]\b|placeholder|replace with/.test(text);
}

export default async function AdminPortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; edit?: string; new?: string }>;
}) {
  const params = await searchParams;
  const category = CATEGORIES.includes(params.category as never)
    ? params.category!
    : "All";

  const projects = await db.portfolioProject.findMany({
    where:
      category === "All"
        ? undefined
        : { category: { contains: category, mode: "insensitive" } },
    orderBy: { sortOrder: "asc" },
  });
  const all = await db.portfolioProject.findMany({
    select: { clientName: true, description: true },
  });
  const placeholderCount = all.filter((p) =>
    isPlaceholder(p.clientName, p.description),
  ).length;

  const editing = params.edit
    ? await db.portfolioProject.findUnique({ where: { id: params.edit } })
    : null;
  const showForm = Boolean(editing || params.new);

  return (
    <div>
      <AdminTopbar
        title="Portfolio"
        subtitle="Case studies that prove GTATION results to new clients"
      />

      {placeholderCount > 0 ? (
        <p className="mt-6 flex items-center gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-5 py-3.5 text-sm text-amber-900 backdrop-blur-xl dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
          <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
          <span>
            <strong>
              {placeholderCount} {placeholderCount === 1 ? "project" : "projects"} still
              use placeholder copy
            </strong>{" "}
            and sample client names. Add real clients, work and results before launch.
          </span>
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <FilterTabs
          tabs={CATEGORIES.map((c) => ({ key: c, label: c }))}
          active={category}
          hrefFor={(key) =>
            key === "All" ? "/admin/portfolio" : `/admin/portfolio?category=${key}`
          }
        />
        <Link
          href="/admin/portfolio?new=1"
          className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
        >
          <Plus className="h-4 w-4" /> Add project
        </Link>
      </div>

      {showForm ? (
        <GlassCard className="mt-4">
          <h2 className="text-lg font-bold text-emerald-950 dark:text-white">
            {editing ? `Edit — ${editing.title}` : "Add a new project"}
          </h2>
          <form action={saveProject} className="mt-5 grid gap-4 md:grid-cols-2">
            {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
            <TextField
              label="Title"
              name="title"
              required
              defaultValue={editing?.title}
              placeholder="Fashion E-commerce Website"
            />
            <TextField
              label="Slug (URL)"
              name="slug"
              defaultValue={editing?.slug}
              placeholder="fashion-ecommerce-website"
            />
            <TextField
              label="Client name"
              name="clientName"
              defaultValue={editing?.clientName}
              placeholder="Real client name"
            />
            <TextField
              label="Category"
              name="category"
              defaultValue={editing?.category}
              placeholder="Website Development"
            />
            <TextField
              label="Cover image URL"
              name="coverImage"
              defaultValue={editing?.coverImage}
              placeholder="/images/portfolio/cover.jpg"
            />
            <TextField
              label="Live URL"
              name="liveUrl"
              defaultValue={editing?.liveUrl}
              placeholder="https://client-website.com"
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="Description / results"
                name="description"
                rows={4}
                defaultValue={editing?.description}
                placeholder="What was done and what result it brought…"
              />
            </div>
            <div className="md:col-span-2">
              <ToggleField
                label="Published"
                name="isPublished"
                defaultChecked={editing?.isPublished ?? true}
              />
            </div>
            <div className="flex items-center gap-2 md:col-span-2">
              <PrimaryButton>{editing ? "Save changes" : "Add project"}</PrimaryButton>
              <Link
                href="/admin/portfolio"
                className="rounded-full px-4 py-2 text-sm font-medium text-emerald-950/60 transition hover:bg-white dark:text-white/60"
              >
                Cancel
              </Link>
            </div>
          </form>
        </GlassCard>
      ) : null}

      {projects.length === 0 ? (
        <GlassCard className="mt-4">
          <p className="py-8 text-center text-sm text-emerald-950/50 dark:text-white/50">
            No projects in this category yet.
          </p>
        </GlassCard>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const placeholder = isPlaceholder(project.clientName, project.description);
            return (
              <article
                key={project.id}
                className="overflow-hidden rounded-[24px] border border-white/70 bg-white/65 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/5"
              >
                <div
                  className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${COVER_TINTS[index % COVER_TINTS.length]}`}
                >
                  {project.coverImage ? (
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      className="object-cover"
                      unoptimized={project.coverImage.startsWith("http")}
                    />
                  ) : (
                    <ImageIcon className="h-9 w-9 text-teal-800/60" />
                  )}
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.category ? (
                      <span className="rounded-full bg-teal-100 px-2.5 py-1 text-[11px] font-semibold text-teal-800">
                        {project.category}
                      </span>
                    ) : null}
                    {placeholder ? (
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                        Placeholder copy
                      </span>
                    ) : null}
                    <StatusPill published={project.isPublished} />
                  </div>
                  <h2 className="mt-3 text-base font-bold text-emerald-950 dark:text-white">
                    {project.title}
                  </h2>
                  <p className="mt-1 truncate text-sm text-emerald-950/50 dark:text-white/50">
                    Client:{" "}
                    <span className={placeholder ? "font-semibold text-red-500" : ""}>
                      {project.clientName ?? "—"}
                    </span>
                    {placeholder ? " — replace with real client" : ""}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5">
                    <Link
                      href={`/admin/portfolio?edit=${project.id}`}
                      className="flex items-center gap-1.5 rounded-full border border-emerald-950/10 bg-white px-3.5 py-1.5 text-sm font-medium text-emerald-950 transition hover:bg-lime-50 dark:border-white/10 dark:bg-white/10 dark:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit project
                    </Link>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      target="_blank"
                      aria-label={`View ${project.title} on the website`}
                      className="rounded-full border border-emerald-950/10 bg-white p-2 text-emerald-950/60 transition hover:bg-lime-50 dark:border-white/10 dark:bg-white/10 dark:text-white/60"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <form action={deleteProject}>
                      <input type="hidden" name="id" value={project.id} />
                      <button
                        type="submit"
                        aria-label={`Delete ${project.title}`}
                        className="rounded-full border border-emerald-950/10 bg-white p-2 text-red-500 transition hover:bg-red-50 dark:border-white/10 dark:bg-white/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </form>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
