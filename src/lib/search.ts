import "server-only";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { getAllPosts } from "./posts";

export type SearchHit = { title: string; href: string; excerpt: string; meta?: string };
export type SearchGroup = { label: string; hits: SearchHit[] };

const normalize = (s: string) => s.toLocaleLowerCase("en").normalize("NFKD");

/** Every word of the query must appear somewhere in the item's text. */
function matches(query: string, fields: (string | undefined)[]) {
  const haystack = normalize(fields.filter(Boolean).join(" "));
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function searchSite(query: string): SearchGroup[] {
  const q = query.trim();
  if (!q) return [];
  const groups: SearchGroup[] = [
    {
      label: "Services",
      hits: services
        .filter((s) => matches(q, [s.title, s.excerpt, ...s.intro, ...s.checklist]))
        .map((s) => ({ title: s.title, href: `/services/${s.slug}`, excerpt: s.excerpt })),
    },
    {
      label: "Portfolio",
      hits: projects
        .filter((p) => matches(q, [p.title, p.client, p.category, p.excerpt, ...p.tags]))
        .map((p) => ({
          title: p.title,
          href: `/portfolio/${p.slug}`,
          excerpt: p.excerpt,
          meta: p.category,
        })),
    },
    {
      label: "Blog",
      hits: getAllPosts()
        .filter((p) => matches(q, [p.title, p.excerpt, p.category, ...p.tags, p.content]))
        .map((p) => ({
          title: p.title,
          href: `/blog/${p.slug}`,
          excerpt: p.excerpt,
          meta: p.category,
        })),
    },
  ];
  return groups.filter((g) => g.hits.length > 0);
}
