import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Let's talk about your project";

export default function Image() {
  return renderOgImage({ title: "Let's talk about your project", eyebrow: "Contact us" });
}
