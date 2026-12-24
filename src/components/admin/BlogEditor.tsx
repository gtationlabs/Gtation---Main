import { FileText, ImageIcon, Send } from "lucide-react";

import { GlassCard, TextAreaField, TextField } from "@/components/admin/ui";
import { saveBlogPost } from "@/server/actions/content";

// Blog Editor — Pixso layout: title + slug line, word count,
// content area, featured image panel on the left; Publish,
// Category & tags and SEO cards on the right. Content is
// Markdown, matching the existing MDX articles.
export type BlogEditorPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  category: string | null;
  tags: unknown;
  status: "DRAFT" | "PUBLISHED";
  publishedAt: Date | null;
  metaTitle: string | null;
  metaDescription: string | null;
  authorName: string | null;
};

function readTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((tag): tag is string => typeof tag === "string");
}

export function BlogEditor({ post }: { post: BlogEditorPost | null }) {
  const words = post ? post.content.trim().split(/\s+/).filter(Boolean).length : 0;
  const readMinutes = Math.max(1, Math.round(words / 200));
  const tags = post ? readTags(post.tags) : [];
  const seoTitle = post?.metaTitle ?? "";
  const seoDescription = post?.metaDescription ?? "";

  return (
    <form
      action={saveBlogPost}
      className="mt-6 grid items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
    >
      {post ? <input type="hidden" name="id" value={post.id} /> : null}

      {/* Writing area */}
      <GlassCard>
        <label className="block">
          <span className="sr-only">Post title</span>
          <input
            name="title"
            required
            defaultValue={post?.title}
            placeholder="Post title…"
            className="w-full bg-transparent text-2xl font-extrabold text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)]"
          />
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[var(--admin-muted)]">
          <span>gtation.com/blog/</span>
          <input
            name="slug"
            defaultValue={post?.slug}
            placeholder="auto-from-title"
            aria-label="URL slug"
            className="min-w-0 flex-1 rounded-lg border border-[var(--admin-divider)] bg-[var(--admin-input)] px-2.5 py-1 text-sm text-[var(--admin-text)] outline-none focus:border-lime-500"
          />
        </div>

        <div className="mt-5 flex items-center justify-between border-y border-[var(--admin-divider)] py-2.5 text-xs text-[var(--admin-faint)]">
          <span>Markdown supported — ## heading, **bold**, - list, &gt; quote</span>
          <span>
            {post ? `${words.toLocaleString()} words · ${readMinutes} min read` : "New post"}
          </span>
        </div>

        <label className="mt-4 block">
          <span className="sr-only">Excerpt</span>
          <textarea
            name="excerpt"
            rows={2}
            defaultValue={post?.excerpt ?? ""}
            placeholder="Short excerpt shown on cards and in search results…"
            className="w-full resize-y rounded-2xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-4 py-3 text-sm text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)] focus:border-lime-500"
          />
        </label>

        <label className="mt-4 block">
          <span className="sr-only">Article content (Markdown)</span>
          <textarea
            name="content"
            required
            rows={18}
            defaultValue={post?.content}
            placeholder={"Write the article here…\n\n## First heading\n\nYour text…"}
            className="w-full resize-y rounded-2xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-4 py-3 font-mono text-sm leading-relaxed text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)] focus:border-lime-500"
          />
        </label>

        <div className="mt-4 rounded-2xl border-2 border-dashed border-[var(--admin-divider)] px-5 py-6 text-center">
          <ImageIcon className="mx-auto h-6 w-6 text-teal-700" />
          <p className="mt-2 text-sm font-semibold text-[var(--admin-text)]">
            Featured image
          </p>
          <p className="mt-0.5 text-xs text-[var(--admin-muted)]">
            {post?.coverImage
              ? `${post.coverImage} · change the path below to replace`
              : "Paste an image path or URL below"}
          </p>
          <input
            name="coverImage"
            defaultValue={post?.coverImage ?? ""}
            placeholder="/images/news/post-1.jpg"
            aria-label="Featured image path or URL"
            className="mx-auto mt-3 w-full max-w-md rounded-lg border border-[var(--admin-divider)] bg-[var(--admin-input)] px-3 py-2 text-center text-sm text-[var(--admin-text)] outline-none focus:border-lime-500"
          />
        </div>
      </GlassCard>

      {/* Side panels */}
      <div className="flex flex-col gap-4">
        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">Publish</h2>
          <dl className="mt-4 divide-y divide-[var(--admin-divider)] text-sm">
            <div className="flex items-center justify-between py-3">
              <dt className="text-[var(--admin-muted)]">Status</dt>
              <dd>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    post?.status === "PUBLISHED"
                      ? "bg-lime-100 text-lime-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {post?.status === "PUBLISHED" ? "Published" : "Draft"}
                </span>
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[var(--admin-muted)]">Publish date</dt>
              <dd className="font-medium text-[var(--admin-text)]">
                {post?.publishedAt
                  ? post.publishedAt.toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "On publish"}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[var(--admin-muted)]">Author</dt>
              <dd className="font-medium text-[var(--admin-text)]">
                {post?.authorName ?? "GTATION Team"}
              </dd>
            </div>
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="submit"
              name="intent"
              value="publish"
              className="flex items-center gap-1.5 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
            >
              <Send className="h-4 w-4" /> Publish
            </button>
            <button
              type="submit"
              name="intent"
              value="draft"
              className="flex items-center gap-1.5 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-5 py-2.5 text-sm font-medium text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)]"
            >
              <FileText className="h-4 w-4" /> Save draft
            </button>
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">
            Category &amp; tags
          </h2>
          <div className="mt-4 flex flex-col gap-4">
            <TextField
              label="Category"
              name="category"
              defaultValue={post?.category}
              placeholder="Website"
            />
            <TextField
              label="Tags (comma separated)"
              name="tags"
              defaultValue={tags.join(", ")}
              placeholder="website speed, mobile, small business"
            />
            {tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-teal-100 px-2.5 py-1 text-[11px] font-semibold text-teal-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--admin-text)]">SEO</h2>
            <span className="text-xs text-[var(--admin-faint)]">
              title {seoTitle.length}/60 · description {seoDescription.length}/160
            </span>
          </div>
          <div className="mt-4 flex flex-col gap-4">
            <TextField
              label="SEO title"
              name="metaTitle"
              defaultValue={post?.metaTitle}
              placeholder="Fast, Mobile-Friendly Website | Gtation"
            />
            <TextAreaField
              label="Meta description"
              name="metaDescription"
              rows={3}
              defaultValue={post?.metaDescription}
              placeholder="A fast, mobile-friendly website brings more customers…"
            />
          </div>
          <div className="mt-4 rounded-2xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-3">
            <p className="text-xs text-[var(--admin-faint)]">gtation.com › blog</p>
            <p className="mt-0.5 truncate text-sm font-medium text-blue-700 dark:text-blue-300">
              {seoTitle || post?.title || "SEO title preview"}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs text-[var(--admin-muted)]">
              {seoDescription || post?.excerpt || "Meta description preview…"}
            </p>
          </div>
        </GlassCard>
      </div>
    </form>
  );
}
