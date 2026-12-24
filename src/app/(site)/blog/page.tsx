import type { Metadata } from "next";
import { pageCount, POSTS_PER_PAGE } from "@/lib/posts";
import { getSiteBlogPosts } from "@/server/queries/site-content";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BlogGrid } from "@/components/sections/blog/BlogGrid";
import { TextMarquee } from "@/components/sections/home/TextMarquee";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: "Blog",
  description: "Digital marketing, SEO, social media and website tips from the Gtation team.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

type Props = { searchParams: Promise<{ q?: string; category?: string; tag?: string }> };

export default async function BlogPage({ searchParams }: Props) {
  const { q, category, tag } = await searchParams;
  const filtered = Boolean(q || category || tag);
  const allPosts = await getSiteBlogPosts();
  const needle = q?.trim().toLowerCase();
  const posts = allPosts.filter(
    (p) =>
      (!category || p.category === category) &&
      (!tag || p.tags.includes(tag)) &&
      (!needle ||
        [p.title, p.excerpt, p.category, ...p.tags, p.content].some((f) =>
          f.toLowerCase().includes(needle),
        )),
  );
  const heading = filtered
    ? `${posts.length} ${posts.length === 1 ? "article" : "articles"}${q ? ` for “${q}”` : ""}${category ? ` in ${category}` : ""}${tag ? ` tagged ${tag}` : ""}`
    : undefined;

  return (
    <>
      <Breadcrumb title="Blog" trail={[{ label: "Blog", href: "/blog" }]} />
      <BlogGrid
        posts={filtered ? posts : posts.slice(0, POSTS_PER_PAGE)}
        page={1}
        total={filtered ? 1 : pageCount(posts.length)}
        href={(n) => (n === 1 ? "/blog" : `/blog/page/${n}`)}
        heading={heading}
      />
      {/* Last section before the footer: keep the same gap the home page has. */}
      <div className="pb-[120px] max-xl:pb-[100px] max-lg:pb-20">
        <TextMarquee words={home.marquee} image={home.about.image} />
      </div>
    </>
  );
}
