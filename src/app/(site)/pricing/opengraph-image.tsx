import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Marketing packages for every stage of growth";

export default function Image() {
  return renderOgImage({
    title: "Marketing packages for every stage of growth",
    eyebrow: "Packages",
  });
}
