import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Tag, UserRound } from "lucide-react";
import { formatPostDate } from "@/lib/posts";
import { getSiteBlogPosts } from "@/server/queries/site-content";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/jsonld";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ContactForm } from "@/components/ui/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { ShareLinks } from "@/components/ui/ShareLinks";
import { BlogSidebar } from "@/components/sections/blog/BlogSidebar";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getSiteBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const posts = await getSiteBlogPosts();
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const posts = await getSiteBlogPosts();
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const href = `/blog/${post.slug}`;
  const index = posts.findIndex((p) => p.slug === post.slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <>
      <Breadcrumb
        title="Blog details"
        trail={[
          { label: "Blog", href: "/blog" },
          { label: post.title, href },
        ]}
      />
      <section className="section-padding">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <article className="min-w-0 lg:col-span-8 lg:pr-6">
            <Image
              src={post.cover}
              alt={post.coverAlt}
              width={1200}
              height={800}
              priority
              sizes="(min-width: 992px) 60vw, 100vw"
              className="h-auto w-full rounded-md object-cover"
            />
            <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <li className="flex items-center gap-1.5">
                <CalendarDays aria-hidden className="size-4 text-theme-ink" />
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </li>
              <li className="flex items-center gap-1.5">
                <UserRound aria-hidden className="size-4 text-theme-ink" />
                {post.author}
              </li>
              <li className="flex items-center gap-1.5">
                <Tag aria-hidden className="size-4 text-theme-ink" />
                <Link
                  href={`/blog?category=${encodeURIComponent(post.category)}`}
                  className="hover:text-theme-strong"
                >
                  {post.category}
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <Clock aria-hidden className="size-4 text-theme-ink" />
                {post.readingMinutes} min read
              </li>
            </ul>
            <h2 className="mt-4 text-[32px] sm:text-[40px]">{post.title}</h2>
            <div className="prose-gt mt-6">
              {/* blockJS: admin-written posts are markdown, never executable JS expressions. */}
              <MDXRemote source={post.content} options={{ blockJS: true }} />
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-y border-line-light py-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-heading font-semibold text-header">Tags:</span>
                {post.tags.map((t) => (
                  <Link
                    key={t}
                    href={`/blog?tag=${encodeURIComponent(t)}`}
                    className="rounded-pill bg-surface px-4 py-1.5 text-sm font-semibold text-header hover:bg-theme hover:text-on-theme"
                  >
                    {t}
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-heading font-semibold text-header">Share:</span>
                <ShareLinks path={href} title={post.title} />
              </div>
            </div>

            <aside
              aria-label="About the author"
              className="mt-10 flex items-start gap-5 rounded-md bg-surface p-6 sm:p-8"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-theme font-heading text-xl font-bold text-on-theme">
                {post.author.charAt(0)}
              </span>
              <div>
                <p className="font-heading text-lg font-semibold text-header">{post.author}</p>
                <p className="mt-1">
                  Insights from the {site.name} team on websites, marketing and growth.
                </p>
              </div>
            </aside>

            <nav aria-label="More articles" className="mt-10 grid gap-4 sm:grid-cols-2">
              {older ? (
                <Link href={`/blog/${older.slug}`} className="group rounded-md bg-surface p-6">
                  <span className="flex items-center gap-2 text-sm">
                    <ArrowLeft aria-hidden className="size-4 text-theme-ink" /> Previous post
                  </span>
                  <span className="mt-2 block font-heading font-semibold text-header group-hover:text-theme-strong">
                    {older.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {newer && (
                <Link
                  href={`/blog/${newer.slug}`}
                  className="group rounded-md bg-surface p-6 sm:text-right"
                >
                  <span className="flex items-center gap-2 text-sm sm:justify-end">
                    Next post <ArrowRight aria-hidden className="size-4 text-theme-ink" />
                  </span>
                  <span className="mt-2 block font-heading font-semibold text-header group-hover:text-theme-strong">
                    {newer.title}
                  </span>
                </Link>
              )}
            </nav>

            {site.features.blogComments && (
              <section
                aria-labelledby="comment-title"
                className="mt-12 rounded-md bg-surface p-6 sm:p-10"
              >
                <h3 id="comment-title" className="mb-2 text-[28px] normal-case">
                  Leave a comment
                </h3>
                <p className="mb-8">
                  Comments are sent to our team and are not published automatically.
                </p>
                <ContactForm
                  type="comment"
                  context={post.title}
                  showPhone={false}
                  showService={false}
                  messageLabel="Comment"
                  submitLabel="Post comment"
                  idPrefix="comment"
                />
              </section>
            )}
          </article>
          <BlogSidebar />
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: absoluteUrl(post.cover),
          url: absoluteUrl(href),
          author: { "@type": "Person", name: post.author },
          publisher: { "@type": "Organization", name: site.name, logo: absoluteUrl("/icon.svg") },
          mainEntityOfPage: absoluteUrl(href),
        }}
      />
    </>
  );
}
