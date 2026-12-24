import Link from "next/link";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { FilterTabs, GlassCard } from "@/components/admin/ui";
import { deleteBlogPost } from "@/server/actions/content";

// Blog list — Pixso layout: KPI cards, status tabs, post table.
// View counts are not tracked yet, so that column shows a dash
// instead of the Pixso sample numbers.
export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const params = await searchParams;
  const filter =
    params.filter === "PUBLISHED" || params.filter === "DRAFT"
      ? params.filter
      : "ALL";

  const [posts, publishedCount, draftCount, categoryRows] = await Promise.all([
    db.blogPost.findMany({
      where: filter === "ALL" ? undefined : { status: filter },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    }),
    db.blogPost.count({ where: { status: "PUBLISHED" } }),
    db.blogPost.count({ where: { status: "DRAFT" } }),
    db.blogPost.findMany({
      where: { category: { not: null } },
      select: { category: true },
      distinct: ["category"],
    }),
  ]);
  const categories = categoryRows
    .map((row) => row.category)
    .filter((category): category is string => Boolean(category));

  return (
    <div>
      <AdminTopbar
        title="Blog"
        subtitle="Articles that bring search traffic and trust"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <GlassCard>
          <p className="text-sm text-[var(--admin-muted)]">Published posts</p>
          <p className="mt-1 text-3xl font-extrabold text-[var(--admin-text)]">
            {publishedCount}
          </p>
          <p className="mt-1 text-xs text-[var(--admin-faint)]">live on the blog</p>
        </GlassCard>
        <GlassCard>
          <p className="text-sm text-[var(--admin-muted)]">Drafts</p>
          <p className="mt-1 text-3xl font-extrabold text-[var(--admin-text)]">
            {draftCount}
          </p>
          <p className="mt-1 text-xs text-[var(--admin-faint)]">not published yet</p>
        </GlassCard>
        <GlassCard>
          <p className="text-sm text-[var(--admin-muted)]">Categories</p>
          <p className="mt-1 text-3xl font-extrabold text-[var(--admin-text)]">
            {categories.length}
          </p>
          <p className="mt-1 truncate text-xs text-[var(--admin-faint)]">
            {categories.length > 0 ? categories.join(", ") : "—"}
          </p>
        </GlassCard>
        <GlassCard>
          <p className="text-sm text-[var(--admin-muted)]">Total views</p>
          <p className="mt-1 text-3xl font-extrabold text-[var(--admin-text)]">—</p>
          <p className="mt-1 text-xs text-[var(--admin-faint)]">
            view tracking not connected yet
          </p>
        </GlassCard>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <FilterTabs
          tabs={[
            { label: "All posts", href: "/admin/blog", active: filter === "ALL" },
            {
              label: "Published",
              href: "/admin/blog?filter=PUBLISHED",
              active: filter === "PUBLISHED",
            },
            {
              label: "Draft",
              href: "/admin/blog?filter=DRAFT",
              active: filter === "DRAFT",
            },
          ]}
        />
        <Link
          href="/admin/blog/new"
          className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
        >
          <Plus className="h-4 w-4" /> New post
        </Link>
      </div>

      <GlassCard className="mt-4 !p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--admin-divider)] text-[11px] font-semibold tracking-wider text-[var(--admin-faint)] uppercase">
                <th className="px-6 py-4">Post</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--admin-divider)]">
              {posts.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-[var(--admin-muted)]"
                  >
                    {filter === "ALL"
                      ? "No posts in the database yet. Run the seed to import the MDX articles, or write a new post."
                      : "No posts with this status."}
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id} className="transition hover:bg-[var(--admin-hover)]">
                    <td className="max-w-[420px] px-6 py-4">
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="block truncate font-semibold text-[var(--admin-text)]"
                      >
                        {post.title}
                      </Link>
                      <span className="block truncate text-xs text-[var(--admin-faint)]">
                        /blog/{post.slug}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {post.category ? (
                        <span className="rounded-full bg-teal-100 px-2.5 py-1 text-[11px] font-semibold text-teal-800">
                          {post.category}
                        </span>
                      ) : (
                        <span className="text-[var(--admin-faint)]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-[var(--admin-muted)]">
                      {(post.publishedAt ?? post.createdAt).toLocaleDateString(
                        "en-GB",
                        { day: "numeric", month: "short", year: "numeric" },
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          post.status === "PUBLISHED"
                            ? "bg-lime-100 text-lime-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {post.status === "PUBLISHED" ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          aria-label={`View ${post.title}`}
                          className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-1.5 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={`/admin/blog/${post.id}`}
                          aria-label={`Edit ${post.title}`}
                          className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-1.5 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <form action={deleteBlogPost}>
                          <input type="hidden" name="id" value={post.id} />
                          <button
                            type="submit"
                            aria-label={`Delete ${post.title}`}
                            className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-1.5 text-red-500 transition hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="border-t border-[var(--admin-divider)] px-6 py-4 text-xs text-[var(--admin-faint)]">
          View counts appear after analytics is connected · Click a post to open the
          editor
        </p>
      </GlassCard>
    </div>
  );
}
