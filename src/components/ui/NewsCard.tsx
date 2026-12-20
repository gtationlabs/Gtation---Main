import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Tag } from "lucide-react";
import type { PostMeta } from "@/lib/posts";
import { formatPostDate } from "@/lib/posts";
import { Button } from "./Button";

export function NewsCard({ post }: { post: PostMeta }) {
  const href = `/blog/${post.slug}`;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm bg-surface p-2.5">
      <Link href={href} tabIndex={-1} aria-hidden className="block overflow-hidden rounded-sm">
        <Image
          src={post.cover}
          alt=""
          width={1200}
          height={800}
          sizes="(min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          <li className="flex items-center gap-1.5">
            <CalendarDays aria-hidden className="size-4 text-theme-ink" />
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </li>
          <li className="flex items-center gap-1.5">
            <Tag aria-hidden className="size-4 text-theme-ink" />
            {post.category}
          </li>
        </ul>
        <h3 className="mt-3 mb-6 text-xl leading-[1.4] normal-case sm:text-[22px]">
          <Link href={href} className="transition-colors hover:text-theme-strong">
            {post.title}
          </Link>
        </h3>
        <div className="mt-auto">
          <Button href={href} variant="link">
            Read more<span className="sr-only">: {post.title}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
