import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getAllPosts, pageCount, POSTS_PER_PAGE } from "@/lib/posts";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BlogGrid } from "@/components/sections/blog/BlogGrid";

type Props = { params: Promise<{ page: string }> };

export function generateStaticParams() {
  const total = pageCount(getAllPosts().length);
  return Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return { title: `Blog, page ${page}`, alternates: { canonical: `/blog/page/${page}` } };
}

export default async function BlogPagedPage({ params }: Props) {
  const page = Number((await params).page);
  const posts = getAllPosts();
  const total = pageCount(posts.length);
  if (page === 1) redirect("/blog");
  if (!Number.isInteger(page) || page < 1 || page > total) notFound();
  const start = (page - 1) * POSTS_PER_PAGE;
  return (
    <>
      <Breadcrumb
        title="Blog"
        trail={[
          { label: "Blog", href: "/blog" },
          { label: `Page ${page}`, href: `/blog/page/${page}` },
        ]}
      />
      <BlogGrid
        posts={posts.slice(start, start + POSTS_PER_PAGE)}
        page={page}
        total={total}
        href={(n) => (n === 1 ? "/blog" : `/blog/page/${n}`)}
      />
    </>
  );
}
