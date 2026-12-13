import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Work we are proud of";

export default function Image() {
  return renderOgImage({ title: "Work we are proud of", eyebrow: "Portfolio" });
}
