import "server-only";

import { db } from "@/lib/db";
import { storageConfigured } from "@/lib/storage";
import type { MediaPickerItem } from "@/components/admin/ImageField";

/**
 * Data for the admin ImageField picker: the most recent Media
 * Library rows plus whether direct upload is available. Pages
 * fetch this only when an edit/add form is open.
 */
export async function getMediaPickerData(): Promise<{
  items: MediaPickerItem[];
  configured: boolean;
}> {
  const items = await db.media.findMany({
    orderBy: { createdAt: "desc" },
    take: 60,
    select: { id: true, url: true, altText: true, folder: true },
  });
  return { items, configured: storageConfigured() };
}
