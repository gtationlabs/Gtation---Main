import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Eye,
  GripVertical,
  Pencil,
} from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import {
  GlassCard,
  GhostButton,
  PrimaryButton,
  StatusPill,
  TextAreaField,
  TextField,
  ToggleField,
  SubmitButton,
} from "@/components/admin/ui";
import {
  moveSection,
  savePage,
  saveSection,
  toggleSection,
} from "@/server/actions/content";

// Pages & Sections — Pixso layout: page list with real health
// pills on the left, homepage sections with show/hide toggles and
// reorder arrows on the right. Visibility and order save to the
// database now; the public homepage reads them in Phase 10.
function pagePath(slug: string): string {
  return slug === "home" ? "/" : `/${slug}`;
}

export default async function AdminPagesPage({
  searchParams,
}: {
  searchParams: Promise<{ editPage?: string; editSection?: string }>;
}) {
  const params = await searchParams;
  const [pages, homePage, placeholderProjects, missingPricePackages, incompleteTeam, openJobs] =
    await Promise.all([
      db.page.findMany({ orderBy: { createdAt: "asc" } }),
      db.page.findUnique({
        where: { slug: "home" },
        include: { sections: { orderBy: { sortOrder: "asc" } } },
      }),
      db.portfolioProject.count({
        where: {
          OR: [
            { description: { contains: "[Placeholder]" } },
            { clientName: { contains: "[Placeholder]" } },
          ],
        },
      }),
      db.package.count({ where: { price: null } }),
      db.teamMember.count({ where: { OR: [{ photo: null }, { bio: null }] } }),
      db.jobPost.count({ where: { isPublished: true } }),
    ]);

  // Real health pills instead of Pixso sample labels.
  const health: Record<string, { label: string; tone: "green" | "amber" | "red" }> = {
    portfolio:
      placeholderProjects > 0
        ? { label: "Placeholder copy", tone: "red" }
        : { label: "Published", tone: "green" },
    pricing:
      missingPricePackages > 0
        ? { label: "Prices missing", tone: "red" }
        : { label: "Published", tone: "green" },
    team:
      incompleteTeam > 0
        ? { label: "Profiles incomplete", tone: "amber" }
        : { label: "Published", tone: "green" },
    career:
      openJobs === 0
        ? { label: "No opening", tone: "amber" }
        : { label: `${openJobs} opening${openJobs === 1 ? "" : "s"}`, tone: "green" },
    privacy: { label: "Placeholder", tone: "red" },
    terms: { label: "Placeholder", tone: "red" },
  };

  const editingPage = pages.find((page) => page.id === params.editPage) ?? null;
  const sections = homePage?.sections ?? [];
  const editingSection =
    sections.find((section) => section.id === params.editSection) ?? null;

  return (
    <div>
      <AdminTopbar
        title="Pages & Sections"
        subtitle="Control every page and homepage section without code"
      />

      <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-5 py-4 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          <strong>Hero video warning:</strong> the homepage still plays a
          template plugin video. Replace it with GTATION&apos;s own video
          before launch.
        </span>
      </p>

      {pages.length === 0 ? (
        <GlassCard className="mt-6">
          <p className="rounded-2xl bg-[var(--admin-card)] px-5 py-12 text-center text-sm text-[var(--admin-muted)]">
            No pages in the database yet. Run{" "}
            <strong className="text-[var(--admin-text)]">npm run db:seed</strong>{" "}
            once to import the website pages and homepage sections.
          </p>
        </GlassCard>
      ) : (
        <div className="mt-6 grid items-start gap-4 xl:grid-cols-2">
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[var(--admin-text)]">Pages</h2>
                <p className="text-sm text-[var(--admin-muted)]">
                  {pages.length} pages
                </p>
              </div>
            </div>
            <ul className="mt-4 divide-y divide-[var(--admin-divider)]">
              {pages.map((page) => {
                const pill = health[page.slug] ?? {
                  label: page.isPublished ? "Published" : "Draft",
                  tone: page.isPublished ? ("green" as const) : ("amber" as const),
                };
                return (
                  <li key={page.id} className="flex items-center gap-3 py-3">
                    <GripVertical className="h-4 w-4 shrink-0 text-[var(--admin-faint)]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[var(--admin-text)]">
                        {page.title}
                      </span>
                      <span className="block text-xs text-[var(--admin-faint)]">
                        {pagePath(page.slug)}
                      </span>
                    </span>
                    <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
                    <span className="hidden text-xs text-[var(--admin-faint)] sm:block">
                      {page.updatedAt.toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    <Link
                      href={pagePath(page.slug)}
                      target="_blank"
                      aria-label={`View ${page.title}`}
                      className="rounded-full p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/admin/pages?editPage=${page.id}`}
                      aria-label={`Edit ${page.title}`}
                      className="rounded-full p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {editingPage ? (
              <form
                action={savePage}
                className="mt-5 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5"
              >
                <h3 className="text-sm font-bold text-[var(--admin-text)]">
                  Edit page — {editingPage.title}
                </h3>
                <input type="hidden" name="id" value={editingPage.id} />
                <div className="mt-4 grid gap-4">
                  <TextField
                    label="Page title"
                    name="title"
                    defaultValue={editingPage.title}
                    required
                  />
                  <TextField
                    label="Meta title (SEO)"
                    name="metaTitle"
                    defaultValue={editingPage.metaTitle ?? ""}
                    placeholder="Shown in Google results"
                  />
                  <TextAreaField
                    label="Meta description (SEO)"
                    name="metaDescription"
                    defaultValue={editingPage.metaDescription ?? ""}
                    rows={3}
                    placeholder="One or two sentences for search results"
                  />
                  <ToggleField
                    label="Published"
                    name="isPublished"
                    defaultChecked={editingPage.isPublished}
                  />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <PrimaryButton>Save page</PrimaryButton>
                  <GhostButton href="/admin/pages">Cancel</GhostButton>
                </div>
              </form>
            ) : null}
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[var(--admin-text)]">
                  Homepage sections
                </h2>
                <p className="text-sm text-[var(--admin-muted)]">
                  Arrows to reorder · toggle to show or hide
                </p>
              </div>
              <GhostButton href="/">
                <Eye className="h-4 w-4" /> Preview
              </GhostButton>
            </div>
            <ul className="mt-4 divide-y divide-[var(--admin-divider)]">
              {sections.map((section, index) => (
                <li key={section.id} className="flex items-center gap-2 py-3">
                  <GripVertical className="h-4 w-4 shrink-0 text-[var(--admin-faint)]" />
                  <span
                    className={`min-w-0 flex-1 truncate text-sm font-semibold ${
                      section.isVisible
                        ? "text-[var(--admin-text)]"
                        : "text-[var(--admin-faint)] line-through"
                    }`}
                  >
                    {section.title ?? section.key}
                  </span>
                  <form action={moveSection}>
                    <input type="hidden" name="id" value={section.id} />
                    <input type="hidden" name="direction" value="up" />
                    <SubmitButton
                      disabled={index === 0}
                      ariaLabel={`Move ${section.title ?? section.key} up`}
                      className="rounded-full p-1.5 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)] disabled:opacity-30"
                      pendingMode="icon"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </SubmitButton>
                  </form>
                  <form action={moveSection}>
                    <input type="hidden" name="id" value={section.id} />
                    <input type="hidden" name="direction" value="down" />
                    <SubmitButton
                      disabled={index === sections.length - 1}
                      ariaLabel={`Move ${section.title ?? section.key} down`}
                      className="rounded-full p-1.5 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)] disabled:opacity-30"
                      pendingMode="icon"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </SubmitButton>
                  </form>
                  <form action={toggleSection}>
                    <input type="hidden" name="id" value={section.id} />
                    <SubmitButton
                      role="switch"
                      ariaChecked={section.isVisible}
                      ariaLabel={`${section.isVisible ? "Hide" : "Show"} ${section.title ?? section.key}`}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        section.isVisible ? "bg-lime-500" : "bg-[var(--admin-divider)]"
                      }`}
                      pendingMode="dim"
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                          section.isVisible ? "left-[22px]" : "left-0.5"
                        }`}
                      />
                    </SubmitButton>
                  </form>
                  <Link
                    href={`/admin/pages?editSection=${section.id}`}
                    aria-label={`Edit ${section.title ?? section.key}`}
                    className="rounded-full p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>

            {editingSection ? (
              <form
                action={saveSection}
                className="mt-5 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5"
              >
                <h3 className="text-sm font-bold text-[var(--admin-text)]">
                  Edit section — {editingSection.title ?? editingSection.key}
                </h3>
                <input type="hidden" name="id" value={editingSection.id} />
                <div className="mt-4 grid gap-4">
                  <TextField
                    label="Section heading"
                    name="title"
                    defaultValue={editingSection.title ?? ""}
                  />
                  <TextAreaField
                    label="Subtitle"
                    name="subtitle"
                    defaultValue={editingSection.subtitle ?? ""}
                    rows={2}
                  />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <PrimaryButton>Save section</PrimaryButton>
                  <GhostButton href="/admin/pages">Cancel</GhostButton>
                </div>
              </form>
            ) : null}

            <p className="mt-4 text-xs text-[var(--admin-faint)]">
              Section visibility and order save to the database now; the public
              homepage starts reading them in Phase 10.
            </p>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
