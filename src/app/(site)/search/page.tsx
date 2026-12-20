import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { searchSite } from "@/lib/search";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export default async function SearchPage({ searchParams }: Props) {
  const raw = (await searchParams).q;
  const query = (Array.isArray(raw) ? raw[0] : raw)?.slice(0, 100).trim() ?? "";
  const groups = searchSite(query);
  const total = groups.reduce((n, g) => n + g.hits.length, 0);

  return (
    <>
      <Breadcrumb title="Search" trail={[{ label: "Search", href: "/search" }]} />
      <section aria-labelledby="search-title" className="section-padding">
        <div className="container-site max-w-[960px]">
          <form action="/search" method="get" role="search" className="relative">
            <label htmlFor="search-page-input" className="sr-only">
              Search the site
            </label>
            <input
              id="search-page-input"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Search services, projects and articles"
              className="h-16 w-full rounded-pill border border-transparent bg-surface pr-20 pl-7 text-header placeholder:text-text focus:border-theme focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute top-2 right-2 grid size-12 place-items-center rounded-full bg-theme text-on-theme transition-colors hover:bg-ink hover:text-white"
            >
              <Search aria-hidden className="size-5" />
            </button>
          </form>

          <h2 id="search-title" className="mt-12 text-2xl" aria-live="polite">
            {query
              ? total > 0
                ? `${total} result${total === 1 ? "" : "s"} for “${query}”`
                : `No results for “${query}”`
              : "What are you looking for?"}
          </h2>

          {query && total === 0 && (
            <div className="mt-6 rounded-md bg-surface p-8">
              <p>
                Try a shorter or different word, such as “SEO”, “website” or “ads”, or browse our
                pages directly.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Button href="/services">Our services</Button>
                <Button href="/contact" variant="secondary">
                  Contact us
                </Button>
              </div>
            </div>
          )}

          {groups.map((group) => (
            <section key={group.label} aria-labelledby={`results-${group.label}`} className="mt-10">
              <h3 id={`results-${group.label}`} className="flex items-center gap-3">
                {group.label}
                <span className="rounded-pill bg-surface px-2.5 py-0.5 text-sm text-text tabular">
                  {group.hits.length}
                </span>
              </h3>
              <ul className="mt-5 grid gap-4">
                {group.hits.map((hit) => (
                  <li key={hit.href}>
                    <Link
                      href={hit.href}
                      className="group flex items-start justify-between gap-6 rounded-md bg-surface p-6 transition-colors hover:bg-white/70 light:hover:bg-bg"
                    >
                      <span>
                        {hit.meta && (
                          <span className="text-sm font-semibold text-theme-strong uppercase">
                            {hit.meta}
                          </span>
                        )}
                        <span className="mt-1 block font-heading text-xl font-semibold text-header">
                          {hit.title}
                        </span>
                        <span className="mt-2 line-clamp-2 block">{hit.excerpt}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 size-5 shrink-0 text-header transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
