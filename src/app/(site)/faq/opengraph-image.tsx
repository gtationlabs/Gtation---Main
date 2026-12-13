import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Answers to common questions";

export default function Image() {
  return renderOgImage({ title: "Answers to common questions", eyebrow: "FAQ" });
}
