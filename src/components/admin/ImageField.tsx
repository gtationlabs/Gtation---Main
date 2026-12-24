"use client";

import { useRef, useState, useTransition } from "react";
import { ImageIcon, Images, Loader2, UploadCloud, X } from "lucide-react";

import { uploadMediaFiles } from "@/server/actions/media";

export type MediaPickerItem = {
  id: string;
  url: string;
  altText: string | null;
  folder: string | null;
};

/**
 * Image field for admin forms: preview, direct upload (compressed
 * to WebP in Supabase Storage via the Media Library action),
 * pick from the Media Library, or paste a URL/path. The chosen
 * URL is submitted through a hidden input, so existing save
 * actions keep working unchanged.
 */
export function ImageField({
  label,
  name,
  defaultValue,
  folder,
  media,
  configured,
  placeholder = "/images/… or https://…",
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  folder: string;
  media: MediaPickerItem[];
  configured: boolean;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(defaultValue ?? "");
  const [items, setItems] = useState(media);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function upload(file: File | undefined) {
    if (!file || !configured) return;
    const formData = new FormData();
    formData.set("folder", folder);
    formData.append("files", file);
    setError(null);
    startTransition(async () => {
      const result = await uploadMediaFiles(formData);
      if (result.ok && result.urls[0]) {
        setUrl(result.urls[0]);
        setItems((prev) => [
          { id: result.urls[0], url: result.urls[0], altText: null, folder },
          ...prev.filter((item) => item.url !== result.urls[0]),
        ]);
        setPickerOpen(false);
      } else if (!result.ok) {
        setError(result.error);
      }
    });
  }

  const buttonClass =
    "flex items-center gap-1.5 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-3.5 py-1.5 text-xs font-semibold text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)] disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="block text-sm font-semibold text-[var(--admin-text)]">
      {label}
      <input type="hidden" name={name} value={url} />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          if (configured) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          upload(event.dataTransfer.files[0]);
        }}
        className={`mt-1.5 rounded-2xl border-2 border-dashed p-3 transition ${
          dragging
            ? "border-lime-500 bg-lime-100/60 dark:bg-lime-400/10"
            : "border-[var(--admin-divider)] bg-[var(--admin-card)]"
        }`}
      >
        <div className="flex items-center gap-3">
          {url ? (
            // Plain img: the URL can be a local path or any pasted
            // address, which next/image would reject unconfigured.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={url}
              alt=""
              className="h-16 w-24 shrink-0 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-chip)] object-cover"
            />
          ) : (
            <span className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl bg-[var(--admin-chip)] text-[var(--admin-faint)]">
              <ImageIcon className="h-6 w-6" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!configured || pending}
                onClick={() => inputRef.current?.click()}
                className={buttonClass}
              >
                {pending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <UploadCloud className="h-3.5 w-3.5" />
                )}
                {pending ? "Uploading…" : "Upload image"}
              </button>
              <button
                type="button"
                onClick={() => setPickerOpen((open) => !open)}
                className={buttonClass}
                aria-expanded={pickerOpen}
              >
                <Images className="h-3.5 w-3.5" /> Media Library
              </button>
              {url ? (
                <button
                  type="button"
                  onClick={() => setUrl("")}
                  className={buttonClass}
                >
                  <X className="h-3.5 w-3.5" /> Remove
                </button>
              ) : null}
            </div>
            <p className="mt-1.5 text-xs font-normal text-[var(--admin-muted)]">
              {configured
                ? "Drop an image here or upload — auto-compressed to WebP."
                : "Storage not connected yet — upload is off, but you can pick from the library or paste a URL."}
            </p>
          </div>
        </div>

        <input
          type="text"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder={placeholder}
          aria-label={`${label} URL`}
          className="mt-3 w-full rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-3.5 py-2.5 text-sm font-normal text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)] focus:border-lime-500"
        />

        {pickerOpen ? (
          items.length === 0 ? (
            <p className="mt-3 rounded-xl bg-[var(--admin-card)] px-4 py-6 text-center text-xs font-normal text-[var(--admin-muted)]">
              Media Library is empty — upload an image first.
            </p>
          ) : (
            <div className="mt-3 grid max-h-64 grid-cols-4 gap-2 overflow-y-auto sm:grid-cols-6">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  title={item.altText ?? item.url}
                  onClick={() => {
                    setUrl(item.url);
                    setPickerOpen(false);
                  }}
                  className={`overflow-hidden rounded-xl border transition ${
                    url === item.url
                      ? "border-lime-500 ring-2 ring-lime-400/50"
                      : "border-[var(--admin-border)] hover:border-lime-400"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.altText ?? ""}
                    loading="lazy"
                    className="aspect-[4/3] w-full bg-[var(--admin-chip)] object-cover"
                  />
                </button>
              ))}
            </div>
          )
        ) : null}

        {error ? (
          <p className="mt-3 rounded-xl border border-red-300/60 bg-red-100/80 px-3.5 py-2.5 text-xs font-normal text-red-900 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200">
            {error}
          </p>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/svg+xml,image/avif"
        className="hidden"
        onChange={(event) => {
          upload(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
    </div>
  );
}
