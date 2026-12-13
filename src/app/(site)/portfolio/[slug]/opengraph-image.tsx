import { getProject } from "@/content/projects";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Case study";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getProject(slug);
  return renderOgImage({ title: item ? item.title : "Gtation", eyebrow: "Case study" });
}
