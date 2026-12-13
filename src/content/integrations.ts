import type { Integration } from "@/lib/content-schema";

/**
 * Platforms and tools Gtation works with, shown as icon tiles. Swap `icon` for a logo file
 * once you have each brand's permission. `icon` must be a key in src/components/ui/IntegrationIcon.tsx.
 */
export const integrations: Integration[] = [
  { name: "Facebook", icon: "users" },
  { name: "Instagram", icon: "camera" },
  { name: "Google Ads", icon: "target" },
  { name: "YouTube", icon: "play" },
  { name: "Google Analytics", icon: "chart" },
  { name: "Search Console", icon: "search" },
  { name: "WordPress", icon: "globe" },
  { name: "Next.js & React", icon: "code" },
  { name: "Supabase", icon: "database" },
  { name: "MongoDB", icon: "hard-drive" },
  { name: "Meta Pixel", icon: "workflow" },
  { name: "WhatsApp", icon: "message" },
];
