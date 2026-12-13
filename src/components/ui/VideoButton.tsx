"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/cn";

/** Orange play button with ripple rings that opens a YouTube lightbox. */
export function VideoButton({
  videoUrl,
  label = "Play promotional video",
  size = 72,
  className,
}: {
  videoUrl: string;
  label?: string;
  size?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const src = `${videoUrl}${videoUrl.includes("?") ? "&" : "?"}autoplay=1&rel=0`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        onClick={() => setOpen(true)}
        className={cn(
          "relative grid place-items-center rounded-full bg-theme text-on-theme transition-colors duration-300 hover:bg-white hover:text-ink",
          "before:absolute before:inset-0 before:animate-ripple before:rounded-full after:absolute after:inset-0 after:animate-ripple after:rounded-full after:[animation-delay:1s]",
          className,
        )}
        style={{ width: size, height: size }}
      >
        <Play aria-hidden className="relative size-5 fill-current" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Video"
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        className="m-auto w-[min(960px,92vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close video"
          className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-surface text-header hover:bg-theme hover:text-on-theme"
        >
          <X aria-hidden className="size-5" />
        </button>
        <div className="aspect-video w-full overflow-hidden rounded-md bg-black">
          {open && (
            <iframe
              src={src}
              title="Gtation video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="size-full"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
