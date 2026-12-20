import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { formatPostDate, getCategories, getRecentPosts, getTags } from "@/lib/posts";
import { SidebarWidget } from "@/components/ui/SidebarWidget";
import { StickySidebar } from "@/components/motion/StickySidebar";

export function BlogSidebar({ query }: { query?: string }) {
  return (
    <StickySidebar className="space-y-6 lg:col-span-4">
      <SidebarWidget title="Search">
        <form action="/blog" method="get" role="search" className="relative">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-search"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search…"
            className="h-[56px] w-full rounded-sm bg-bg pr-14 pl-5 text-header focus:outline-2 focus:outline-theme"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 place-items-center rounded-sm bg-theme text-on-theme hover:bg-ink hover:text-white"
          >
            <Search aria-hidden className="size-4" />
          </button>
        </form>
      </SidebarWidget>

      <SidebarWidget title="All categories">
        <ul className="space-y-3">
          {getCategories().map((c) => (
            <li key={c.name}>
              <Link
                href={`/blog?category=${encodeURIComponent(c.name)}`}
                className="flex items-center justify-between rounded-sm bg-bg px-5 py-3.5 font-heading font-semibold text-header transition-colors hover:bg-ink hover:text-white"
              >
                <span className="flex items-center gap-2">
                  <ChevronRight aria-hidden className="size-4 text-theme-ink" />
                  {c.name}
                </span>
                <span className="tabular">({String(c.count).padStart(2, "0")})</span>
              </Link>
            </li>
          ))}
        </ul>
      </SidebarWidget>

      <SidebarWidget title="Recent posts">
        <ul className="space-y-5">
          {getRecentPosts(3).map((p) => (
            <li key={p.slug} className="flex items-center gap-4">
              <Image
                src={p.cover}
                alt=""
                width={160}
                height={160}
                className="size-20 shrink-0 rounded-sm object-cover"
              />
              <div>
                <time dateTime={p.date} className="text-sm">
                  {formatPostDate(p.date)}
                </time>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-1 block font-heading leading-snug font-semibold text-header hover:text-theme-strong"
                >
                  {p.title}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </SidebarWidget>

      <SidebarWidget title="Popular tags">
        <ul className="flex flex-wrap gap-2.5">
          {getTags().map((t) => (
            <li key={t}>
              <Link
                href={`/blog?tag=${encodeURIComponent(t)}`}
                className="block rounded-pill bg-bg px-4 py-2 text-sm font-semibold text-header transition-colors hover:bg-theme hover:text-on-theme"
              >
                {t}
              </Link>
            </li>
          ))}
        </ul>
      </SidebarWidget>
    </StickySidebar>
  );
}
