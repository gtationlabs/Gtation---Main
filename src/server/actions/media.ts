"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { failWithError } from "@/lib/action-feedback";
import { requireUser } from "@/lib/permissions";
import {
  deleteMediaFile,
  MAX_UPLOAD_BYTES,
  MEDIA_FOLDERS,
  uploadMedia,
  type MediaFolder,
} from "@/lib/storage";

/**
 * Media Library actions. Uploads are compressed to WebP and stored
 * in Supabase Storage (see src/lib/storage.ts); the database keeps
 * the metadata row the library grid reads.
 */

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "image/avif",
]);

export type UploadResult =
  | { ok: true; uploaded: number; savedBytes: number; urls: string[] }
  | { ok: false; error: string };

export async function uploadMediaFiles(
  formData: FormData,
): Promise<UploadResult> {
  const user = await requireUser();
  const folderRaw = String(formData.get("folder") ?? "general");
  const folder: MediaFolder = (MEDIA_FOLDERS as readonly string[]).includes(
    folderRaw,
  )
    ? (folderRaw as MediaFolder)
    : "general";
  const altText = String(formData.get("altText") ?? "").trim() || null;

  const files = formData
    .getAll("files")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
  if (files.length === 0) return { ok: false, error: "No files selected." };

  let uploaded = 0;
  let savedBytes = 0;
  const urls: string[] = [];
  for (const file of files) {
    if (!ALLOWED_TYPES.has(file.type)) {
      return {
        ok: false,
        error: `${file.name}: only JPG, PNG, WebP, SVG or AVIF images are allowed.`,
      };
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return { ok: false, error: `${file.name}: larger than 10 MB.` };
    }
    try {
      const result = await uploadMedia(file, folder);
      const media = await db.media.create({
        data: {
          url: result.url,
          publicId: result.path,
          altText,
          folder,
          size: result.size,
          width: result.width,
          height: result.height,
          uploadedById: user.id,
        },
      });
      await db.auditLog.create({
        data: {
          userId: user.id,
          action: "media.upload",
          entity: "Media",
          entityId: media.id,
        },
      });
      uploaded += 1;
      urls.push(result.url);
      savedBytes += Math.max(0, result.originalSize - result.size);
    } catch (error) {
      return {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Upload failed. Please try again.",
      };
    }
  }

  revalidatePath("/admin/media");
  revalidatePath("/admin");
  return { ok: true, uploaded, savedBytes, urls };
}

const altSchema = z.object({
  id: z.string().min(1),
  altText: z.string().trim().max(300),
});

export async function updateMediaAlt(formData: FormData) {
  const user = await requireUser();
  const parsed = altSchema.safeParse({
    id: formData.get("id"),
    altText: formData.get("altText") ?? "",
  });
  if (!parsed.success) {
    await failWithError("Could not save alt text — it must be 300 characters or less.");
    return;
  }
  await db.media.update({
    where: { id: parsed.data.id },
    data: { altText: parsed.data.altText || null },
  });
  await db.auditLog.create({
    data: {
      userId: user.id,
      action: "media.alt",
      entity: "Media",
      entityId: parsed.data.id,
    },
  });
  revalidatePath("/admin/media");
}

export async function deleteMedia(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const media = await db.media.findUnique({ where: { id } });
  if (!media) {
    await failWithError("That file no longer exists.");
    return;
  }
  if (media.publicId) {
    try {
      await deleteMediaFile(media.publicId);
    } catch {
      // Row removal still proceeds; an orphaned object is harmless
      // and can be cleaned from the Supabase dashboard.
    }
  }
  await db.media.delete({ where: { id } });
  await db.auditLog.create({
    data: { userId: user.id, action: "media.delete", entity: "Media", entityId: id },
  });
  revalidatePath("/admin/media");
  revalidatePath("/admin");
}
