import { MDXRemote } from "next-mdx-remote/rsc";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { getLegalPage, type LegalSlug } from "@/lib/legal";

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const page = getLegalPage(slug);
  const updated = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(page.updated);
  return (
    <>
      <Breadcrumb title={page.title} trail={[{ label: page.title, href: `/${slug}` }]} />
      <section className="section-padding">
        <div className="container-site max-w-[860px]">
          <article className="rounded-md bg-surface p-6 sm:p-12">
            <p className="text-sm">
              Last updated: <time dateTime={page.updated.toISOString()}>{updated}</time>
            </p>
            <div className="prose-gt mt-6">
              <MDXRemote source={page.content} />
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
