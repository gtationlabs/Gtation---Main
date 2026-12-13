import { getService } from "@/content/services";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Our services";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getService(slug);
  return renderOgImage({ title: item ? item.title : "Gtation", eyebrow: "Our services" });
}
