import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { NotFoundContent } from "@/components/sections/shared/NotFoundContent";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** Catches unmatched URLs (outside the (site) group), so it renders the site shell itself. */
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
