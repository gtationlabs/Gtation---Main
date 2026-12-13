import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Ideas and insights on digital marketing";

export default function Image() {
  return renderOgImage({ title: "Ideas and insights on digital marketing", eyebrow: "Blog" });
}
