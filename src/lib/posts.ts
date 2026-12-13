import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { postFrontmatterSchema, type PostFrontmatter } from "./content-schema";

const POSTS_DIR = path.join(process.cwd(), "src/content/posts");

export type PostMeta = PostFrontmatter & { slug: string; readingMinutes: number };
export type Post = PostMeta & { content: string };

function readPost(file: string): Post {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const parsed = postFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in posts/${file}: ${parsed.error.message}`);
  }
  const words = content.split(/\s+/).filter(Boolean).length;
  return { ...parsed.data, slug, content, readingMinutes: Math.max(1, Math.round(words / 200)) };
}

let cache: Post[] | null = null;

/** All posts, newest first. Frontmatter is validated with zod (build fails on bad content). */
export function getAllPosts(): Post[] {
  if (!cache) {
    cache = fs
      .readdirSync(POSTS_DIR)
      .filter((f) => f.endsWith(".mdx"))
      .map(readPost)
      .sort((a, b) => b.date.localeCompare(a.date));
  }
  return cache;
}

export const getPost = (slug: string) => getAllPosts().find((p) => p.slug === slug);

export const getRecentPosts = (count = 3) => getAllPosts().slice(0, count);

export function getCategories() {
  const counts = new Map<string, number>();
  for (const p of getAllPosts()) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  return Array.from(counts, ([name, count]) => ({ name, count }));
}

export function getTags() {
  return Array.from(new Set(getAllPosts().flatMap((p) => p.tags)));
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const POSTS_PER_PAGE = 9;

export function filterPosts({ q, category, tag }: { q?: string; category?: string; tag?: string }) {
  const needle = q?.trim().toLowerCase();
  return getAllPosts().filter(
    (p) =>
      (!category || p.category === category) &&
      (!tag || p.tags.includes(tag)) &&
      (!needle ||
        [p.title, p.excerpt, p.category, ...p.tags, p.content].some((f) =>
          f.toLowerCase().includes(needle),
        )),
  );
}

export const pageCount = (total: number) => Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
