import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { NewsCard } from "@/components/ui/NewsCard";
import { Pagination } from "@/components/ui/Pagination";
import { Reveal } from "@/components/motion/Reveal";

export function BlogGrid({
  posts,
  page,
  total,
  href,
  heading,
}: {
  posts: PostMeta[];
  page: number;
  total: number;
  href: (n: number) => string;
  heading?: string;
}) {
  return (
    <section aria-labelledby="articles-title" className="section-padding">
      <div className="container-site">
        <h2 id="articles-title" className="sr-only">
          Articles
        </h2>
        {heading && (
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-heading text-xl font-semibold text-header" aria-live="polite">
              {heading}
            </p>
            <Link
              href="/blog"
              className="font-semibold text-theme-strong underline underline-offset-4"
            >
              Clear filters
            </Link>
          </div>
        )}
        {posts.length === 0 ? (
          <p className="rounded-md bg-surface p-10 text-center">
            No articles found. Try another search or{" "}
            <Link href="/blog" className="text-theme-strong underline">
              browse all posts
            </Link>
            .
          </p>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.15}>
                <NewsCard post={p} />
              </Reveal>
            ))}
          </ul>
        )}
        <Pagination page={page} total={total} href={href} />
      </div>
    </section>
  );
}
