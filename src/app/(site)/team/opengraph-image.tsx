import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Meet the people behind Gtation";

export default function Image() {
  return renderOgImage({ title: "Meet the people behind Gtation", eyebrow: "Our team" });
}
