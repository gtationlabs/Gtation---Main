"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, UploadCloud } from "lucide-react";

import { uploadMediaFiles } from "@/server/actions/media";

const FOLDERS = [
  { key: "general", label: "General" },
  { key: "hero", label: "Hero" },
  { key: "team", label: "Team" },
  { key: "portfolio", label: "Portfolio" },
  { key: "blog", label: "Blog" },
  { key: "logos", label: "Logos" },
  { key: "services", label: "Services" },
] as const;

// Drag-and-drop upload zone (Pixso dashed panel). Files are
// compressed to WebP on the server before they reach storage.
export function MediaUploader({ configured }: { configured: boolean }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [folder, setFolder] = useState<string>("general");
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(files: FileList | File[]) {
    const list = Array.from(files);
    if (list.length === 0) return;
    const formData = new FormData();
    formData.set("folder", folder);
    for (const file of list) formData.append("files", file);
    setMessage(null);
    setError(null);
    startTransition(async () => {
      const result = await uploadMediaFiles(formData);
      if (result.ok) {
        const savedMb = (result.savedBytes / (1024 * 1024)).toFixed(1);
        setMessage(
          `${result.uploaded} ${result.uploaded === 1 ? "image" : "images"} uploaded and compressed to WebP${result.savedBytes > 0 ? ` — saved ${savedMb} MB` : ""}.`,
        );
        router.refresh();
      } else {
        setError(result.error);
      }
    });
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload images"
        onClick={() => configured && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (configured) inputRef.current?.click();
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (configured) submit(event.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-[24px] border-2 border-dashed px-6 py-10 text-center backdrop-blur-2xl transition ${
          dragging
            ? "border-lime-500 bg-lime-100/60 dark:bg-lime-400/10"
            : "border-[var(--admin-divider)] bg-[var(--admin-card)] hover:border-lime-400"
        } ${configured ? "" : "cursor-not-allowed opacity-60"}`}
      >
        {pending ? (
          <Loader2 className="h-7 w-7 animate-spin text-teal-700" />
        ) : (
          <UploadCloud className="h-7 w-7 text-teal-700" />
        )}
        <p className="mt-3 text-base font-bold text-[var(--admin-text)]">
          {pending ? "Compressing and uploading…" : "Drop files here or click to upload"}
        </p>
        <p className="mt-1 text-sm text-[var(--admin-muted)]">
          JPG, PNG, SVG, WebP · Max 10 MB per file · auto-compressed to WebP for
          fast loading
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml,image/avif"
          multiple
          className="hidden"
          onChange={(event) => {
            if (event.target.files) submit(event.target.files);
            event.target.value = "";
          }}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-[var(--admin-muted)]">
          Upload to folder
        </span>
        {FOLDERS.map((option) => (
          <button
            key={option.key}
            type="button"
            onClick={() => setFolder(option.key)}
            className={`rounded-full px-3.5 py-1.5 text-sm transition ${
              folder === option.key
                ? "bg-[#0b2e2a] font-semibold text-white"
                : "bg-[var(--admin-chip)] font-medium text-[var(--admin-muted)] backdrop-blur-xl hover:bg-[var(--admin-hover)]"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {message ? (
        <p className="mt-3 flex items-center gap-2 rounded-2xl border border-lime-300/60 bg-lime-100/80 px-4 py-3 text-sm text-lime-900 dark:border-lime-400/20 dark:bg-lime-400/10 dark:text-lime-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {message}
        </p>
      ) : null}
      {error ? (
        <p className="mt-3 rounded-2xl border border-red-300/60 bg-red-100/80 px-4 py-3 text-sm text-red-900 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200">
          {error}
        </p>
      ) : null}
    </div>
  );
}
