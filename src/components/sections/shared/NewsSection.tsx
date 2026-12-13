import type { PostMeta } from "@/lib/posts";
import { Button } from "@/components/ui/Button";
import { NewsCard } from "@/components/ui/NewsCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionTitleArea } from "@/components/ui/SectionTitleArea";
import { Reveal } from "@/components/motion/Reveal";

export function NewsSection({
  posts,
  eyebrow,
  title,
  cta,
}: {
  posts: PostMeta[];
  eyebrow: string;
  title: string;
  cta: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="news-title" className="section-padding">
      <div className="container-site">
        <SectionTitleArea
          title={<SectionTitle id="news-title" eyebrow={eyebrow} title={title} />}
          aside={<Button href={cta.href}>{cta.label}</Button>}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={0.2 + i * 0.2}>
              <NewsCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
