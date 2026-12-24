import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { BlogEditor } from "@/components/admin/BlogEditor";
import { getMediaPickerData } from "@/server/queries/media-picker";

export default async function AdminBlogEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await db.blogPost.findUnique({
    where: { id },
    include: { author: { select: { name: true } } },
  });
  if (!post) notFound();
  const picker = await getMediaPickerData();

  return (
    <div>
      <AdminTopbar
        title="Blog Editor"
        subtitle="Write, optimise and publish an article"
      />
      <BlogEditor
        post={{ ...post, authorName: post.author?.name ?? null }}
        media={picker.items}
        configured={picker.configured}
      />
    </div>
  );
}
