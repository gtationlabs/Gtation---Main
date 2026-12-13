import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "A growth partner for ambitious brands";

export default function Image() {
  return renderOgImage({ title: "A growth partner for ambitious brands", eyebrow: "About us" });
}
