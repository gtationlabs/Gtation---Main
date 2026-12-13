import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const LEGAL_DIR = path.join(process.cwd(), "src/content/legal");

const legalFrontmatter = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  updated: z.coerce.date(),
});

export type LegalSlug = "privacy" | "terms";

/** Reads an MDX legal page; throws (failing the build) when frontmatter is invalid. */
export function getLegalPage(slug: LegalSlug) {
  const raw = fs.readFileSync(path.join(LEGAL_DIR, `${slug}.mdx`), "utf8");
  const { data, content } = matter(raw);
  const parsed = legalFrontmatter.safeParse(data);
  if (!parsed.success) throw new Error(`Invalid frontmatter in legal/${slug}.mdx`);
  return { ...parsed.data, content };
}
