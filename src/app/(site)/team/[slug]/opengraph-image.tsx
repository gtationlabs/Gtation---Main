import { getTeamMember } from "@/content/team";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Gtation team member";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = getTeamMember(slug);
  return renderOgImage({
    title: member ? member.name : "Our team",
    eyebrow: member ? member.role : "Our team",
  });
}
