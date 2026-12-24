import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ImageIcon, Trash2 } from "lucide-react";

import { db } from "@/lib/db";
import { storageConfigured } from "@/lib/storage";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { FilterTabs, GlassCard, PrimaryButton } from "@/components/admin/ui";
import { deleteMedia, updateMediaAlt } from "@/server/actions/media";

// Media Library — Pixso layout: drop zone + storage meter, folder
// tabs, file grid and a file-details panel. Storage figures are
// real (database rows); the free Supabase quota is 1 GB.
const FREE_QUOTA_BYTES = 1024 * 1024 * 1024;
const FOLDER_TABS = [
  { key: "all", label: "All files" },
  { key: "hero", label: "Hero" },
  { key: "team", label: "Team" },
  { key: "portfolio", label: "Portfolio" },
  { key: "blog", label: "Blog" },
  { key: "logos", label: "Logos" },
] as const;

function formatSize(bytes: number | null): string {
  if (bytes == null) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileName(url: string): string {
  return decodeURIComponent(url.split("/").pop() ?? "image");
}

export default async function AdminMediaPage({
  searchParams,
}: {
  searchParams: Promise<{ folder?: string; file?: string }>;
}) {
  const params = await searchParams;
  const folder = FOLDER_TABS.some((tab) => tab.key === params.folder)
    ? (params.folder as string)
    : "all";
  const configured = storageConfigured();

  const [files, totals] = await Promise.all([
    db.media.findMany({
      where: folder === "all" ? undefined : { folder },
      orderBy: { createdAt: "desc" },
    }),
    db.media.aggregate({ _sum: { size: true }, _count: true }),
  ]);
  const usedBytes = totals._sum.size ?? 0;
  const usedPercent = Math.min(100, (usedBytes / FREE_QUOTA_BYTES) * 100);
  const selected =
    files.find((file) => file.id === params.file) ?? files[0] ?? null;

  return (
    <div>
      <AdminTopbar
        title="Media Library"
        subtitle="Images, logos and files used across the website"
      />

      {!configured ? (
        <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-5 py-4 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Storage not connected yet.</strong> In Supabase, create a
            public bucket named <strong>media</strong>, then add{" "}
            <strong>SUPABASE_URL</strong> and{" "}
            <strong>SUPABASE_SERVICE_ROLE_KEY</strong> (Project Settings → API)
            to <strong>.env.local</strong> and restart the server. Uploads stay
            disabled until then.
          </span>
        </p>
      ) : null}

      <div className="mt-6 grid items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <MediaUploader configured={configured} />

        <GlassCard>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--admin-text)]">Storage</h2>
            <span className="text-xs text-[var(--admin-muted)]">
              {formatSize(usedBytes)} of 1 GB free
            </span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--admin-divider)]">
            <div
              className="h-full rounded-full bg-lime-500 transition-all"
              style={{ width: `${Math.max(usedPercent, usedBytes > 0 ? 1 : 0)}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-[var(--admin-muted)]">
            {totals._count} {totals._count === 1 ? "file" : "files"} · images are
            compressed to WebP on upload
          </p>
        </GlassCard>
      </div>

      <div className="mt-6">
        <FilterTabs
          tabs={FOLDER_TABS.map((tab) => ({ key: tab.key, label: tab.label }))}
          active={folder}
          hrefFor={(key) => (key === "all" ? "/admin/media" : `/admin/media?folder=${key}`)}
        />
      </div>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <GlassCard>
          {files.length === 0 ? (
            <p className="rounded-2xl bg-[var(--admin-card)] px-5 py-12 text-center text-sm text-[var(--admin-muted)]">
              No files here yet. Drop an image above to upload your first one.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {files.map((file) => (
                  <Link
                    key={file.id}
                    href={`/admin/media?folder=${folder}&file=${file.id}`}
                    className={`group overflow-hidden rounded-2xl border transition ${
                      selected?.id === file.id
                        ? "border-lime-500 ring-2 ring-lime-400/50"
                        : "border-[var(--admin-border)] hover:border-lime-400"
                    }`}
                  >
                    <span className="relative block aspect-[4/3] bg-[var(--admin-chip)]">
                      <Image
                        src={file.url}
                        alt={file.altText ?? fileName(file.url)}
                        fill
                        sizes="(max-width: 768px) 50vw, 220px"
                        className="object-cover"
                        unoptimized={file.url.endsWith(".svg")}
                      />
                    </span>
                    <span className="block px-3 py-2.5">
                      <span className="block truncate text-xs font-semibold text-[var(--admin-text)]">
                        {fileName(file.url)}
                      </span>
                      <span className="block text-[11px] text-[var(--admin-faint)]">
                        {formatSize(file.size)}
                        {file.folder ? ` · ${file.folder}` : ""}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-xs text-[var(--admin-faint)]">
                Showing {files.length} {files.length === 1 ? "file" : "files"}
                {folder !== "all" ? ` in ${folder}` : ""}
              </p>
            </>
          )}
        </GlassCard>

        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">File details</h2>
          <p className="text-sm text-[var(--admin-muted)]">Selected file</p>
          {selected ? (
            <div className="mt-4">
              <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--admin-chip)]">
                <Image
                  src={selected.url}
                  alt={selected.altText ?? fileName(selected.url)}
                  fill
                  sizes="420px"
                  className="object-cover"
                  unoptimized={selected.url.endsWith(".svg")}
                />
              </span>
              <p className="mt-3 truncate text-sm font-bold text-[var(--admin-text)]">
                {fileName(selected.url)}
              </p>
              <p className="text-xs text-[var(--admin-muted)]">
                {formatSize(selected.size)}
                {selected.width && selected.height
                  ? ` · ${selected.width} × ${selected.height}`
                  : ""}
                {" · Uploaded "}
                {selected.createdAt.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>

              <form action={updateMediaAlt} className="mt-4">
                <input type="hidden" name="id" value={selected.id} />
                <label className="block">
                  <span className="text-sm font-medium text-[var(--admin-text)]">
                    Alt text (for SEO &amp; accessibility)
                  </span>
                  <input
                    name="altText"
                    defaultValue={selected.altText ?? ""}
                    placeholder="Describe the image…"
                    className="mt-1.5 w-full rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-3.5 py-2.5 text-sm text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)] focus:border-lime-500"
                  />
                </label>
                <div className="mt-3">
                  <PrimaryButton>Save alt text</PrimaryButton>
                </div>
              </form>

              <form action={deleteMedia} className="mt-2" data-confirm="Delete this file? This cannot be undone.">
                <input type="hidden" name="id" value={selected.id} />
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" /> Delete file
                </button>
              </form>

              <label className="mt-4 block">
                <span className="text-sm font-medium text-[var(--admin-text)]">
                  Image URL
                </span>
                <input
                  readOnly
                  value={selected.url}
                  className="mt-1.5 w-full truncate rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-3.5 py-2.5 text-xs text-[var(--admin-muted)] outline-none"
                />
              </label>
            </div>
          ) : (
            <p className="mt-4 flex items-center gap-2 rounded-2xl bg-[var(--admin-card)] px-4 py-8 text-center text-sm text-[var(--admin-muted)]">
              <ImageIcon className="h-4 w-4 shrink-0" />
              Upload or select a file to see its details.
            </p>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
