import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { team } from "@/content/team";
import { getAllPosts, pageCount } from "@/lib/posts";
import { absoluteUrl } from "@/lib/jsonld";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const posts = getAllPosts();
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
    lastModified: Date = now,
  ) => ({ url: absoluteUrl(path), lastModified, changeFrequency, priority });

  const staticRoutes = [
    page("/", 1, "weekly"),
    page("/about", 0.8),
    page("/services", 0.9),
    page("/portfolio", 0.8),
    page("/team", 0.6),
    ...(site.features.pricing ? [page("/pricing", 0.8)] : []),
    page("/faq", 0.6),
    page("/career", 0.5),
    page("/blog", 0.7, "weekly"),
    page("/contact", 0.8),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];

  const blogPages = Array.from({ length: pageCount(posts.length) - 1 }, (_, i) =>
    page(`/blog/page/${i + 2}`, 0.4, "weekly"),
  );

  return [
    ...staticRoutes,
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    ...projects.map((p) => page(`/portfolio/${p.slug}`, 0.6)),
    ...(site.features.teamProfiles ? team.map((m) => page(`/team/${m.slug}`, 0.4)) : []),
    ...posts.map((p) => page(`/blog/${p.slug}`, 0.6, "yearly", new Date(p.date))),
    ...blogPages,
  ];
}
