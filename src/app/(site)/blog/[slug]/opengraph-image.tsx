import { getPost } from "@/lib/posts";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Blog";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getPost(slug);
  return renderOgImage({ title: item ? item.title : "Gtation", eyebrow: "Blog" });
}
