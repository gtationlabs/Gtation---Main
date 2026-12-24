import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import sharp from "sharp";

/**
 * Media storage on Supabase Storage.
 *
 * Uploads never reach the bucket raw: every raster image is
 * resized (max 1920px wide) and re-encoded as WebP with sharp
 * first, so a 4 MB phone photo lands as roughly 150–350 KB and
 * pages stay fast. SVG logos stay vector but are sanitized.
 *
 * The service role key stays on the server; the bucket itself is
 * public-read so website images load without signed URLs.
 */

const BUCKET = process.env.SUPABASE_MEDIA_BUCKET ?? "media";
const MAX_WIDTH = 1920;
const WEBP_QUALITY = 82;
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB, per Pixso copy

export const MEDIA_FOLDERS = [
  "hero",
  "team",
  "portfolio",
  "blog",
  "logos",
  "services",
  "general",
] as const;
export type MediaFolder = (typeof MEDIA_FOLDERS)[number];

let client: SupabaseClient | null = null;

export function storageConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

function supabase(): SupabaseClient {
  if (!storageConfigured()) {
    throw new Error(
      "Supabase Storage is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    );
  }
  client ??= createClient(
    process.env.SUPABASE_URL as string,
    process.env.SUPABASE_SERVICE_ROLE_KEY as string,
    { auth: { persistSession: false } },
  );
  return client;
}

export type ProcessedImage = {
  buffer: Buffer;
  contentType: string;
  extension: string;
  width: number | null;
  height: number | null;
  originalSize: number;
};

/**
 * Strip active content from an uploaded SVG before it reaches the
 * public bucket: scripts, foreignObject, event-handler attributes,
 * javascript:/data:text/html links and external <use> references.
 * Logos are vector artwork; none of that belongs in one. This is a
 * conservative regex pass, not a full XML parser — combined with
 * serving from the storage domain and <img> rendering it removes
 * the practical script-execution paths.
 */
export function sanitizeSvg(svg: string): string {
  return svg
    .replace(/<script[\s\S]*?<\/script\s*>/gi, "")
    .replace(/<script[^>]*\/?>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject\s*>/gi, "")
    .replace(/<foreignObject[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /\s(?:href|xlink:href)\s*=\s*("|')\s*(?:javascript:|data:text\/html)[\s\S]*?\1/gi,
      "",
    )
    .replace(/<use[^>]*\shref\s*=\s*("|')https?:[\s\S]*?\1[^>]*\/?>/gi, "");
}

/** Compress an uploaded image for fast loading. SVG is sanitized. */
export async function processImage(file: File): Promise<ProcessedImage> {
  const original = Buffer.from(await file.arrayBuffer());

  if (file.type === "image/svg+xml") {
    const text = original.toString("utf8");
    if (!/<svg[\s>]/i.test(text)) {
      throw new Error(`${file.name}: not a valid SVG file.`);
    }
    const sanitized = Buffer.from(sanitizeSvg(text), "utf8");
    return {
      buffer: sanitized,
      contentType: "image/svg+xml",
      extension: "svg",
      width: null,
      height: null,
      originalSize: original.byteLength,
    };
  }

  const image = sharp(original, { failOn: "error" }).rotate(); // honour EXIF orientation
  const metadata = await image.metadata();
  const pipeline =
    metadata.width && metadata.width > MAX_WIDTH
      ? image.resize({ width: MAX_WIDTH, withoutEnlargement: true })
      : image;
  const { data, info } = await pipeline
    .webp({ quality: WEBP_QUALITY, effort: 5 })
    .toBuffer({ resolveWithObject: true });

  return {
    buffer: data,
    contentType: "image/webp",
    extension: "webp",
    width: info.width,
    height: info.height,
    originalSize: original.byteLength,
  };
}

function slugifyName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "image"
  );
}

export type UploadedMedia = {
  url: string;
  path: string;
  size: number;
  width: number | null;
  height: number | null;
  originalSize: number;
};

/** Compress, upload to the bucket and return the public URL. */
export async function uploadMedia(
  file: File,
  folder: MediaFolder,
): Promise<UploadedMedia> {
  const processed = await processImage(file);
  const stamp = Date.now().toString(36);
  const path = `${folder}/${slugifyName(file.name)}-${stamp}.${processed.extension}`;

  const { error } = await supabase()
    .storage.from(BUCKET)
    .upload(path, processed.buffer, {
      contentType: processed.contentType,
      cacheControl: "31536000", // immutable, unique filename per upload
      upsert: false,
    });
  if (error) throw new Error(`Storage upload failed: ${error.message}`);

  const { data } = supabase().storage.from(BUCKET).getPublicUrl(path);
  return {
    url: data.publicUrl,
    path,
    size: processed.buffer.byteLength,
    width: processed.width,
    height: processed.height,
    originalSize: processed.originalSize,
  };
}

/** Remove a file from the bucket by its storage path. */
export async function deleteMediaFile(path: string): Promise<void> {
  const { error } = await supabase().storage.from(BUCKET).remove([path]);
  if (error) throw new Error(`Storage delete failed: ${error.message}`);
}
