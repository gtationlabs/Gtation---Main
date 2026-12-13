import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Digital marketing services that drive growth";

export default function Image() {
  return renderOgImage({
    title: "Digital marketing services that drive growth",
    eyebrow: "Our services",
  });
}
