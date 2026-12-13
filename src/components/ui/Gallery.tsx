"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Image as ImageT } from "@/lib/content-schema";
import { useModalDialog } from "@/hooks/useModalDialog";

/** 2×2 image grid that opens an accessible lightbox (Esc closes, arrow keys navigate). */
export function Gallery({ images }: { images: ImageT[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const ref = useModalDialog(index !== null);
  const go = (delta: number) =>
    setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));
  const current = index !== null ? images[index] : undefined;

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open image: ${img.alt}`}
              className="group relative block w-full overflow-hidden rounded-md"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={1000}
                height={700}
                sizes="(min-width: 992px) 30vw, (min-width: 576px) 50vw, 100vw"
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition group-hover:bg-ink/40 group-hover:opacity-100">
                <span className="grid size-14 place-items-center rounded-full bg-theme">
                  <Expand aria-hidden className="size-5" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        aria-label="Image viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === ref.current) setIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="m-auto w-[min(1100px,92vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        {current && (
          <figure>
            <Image
              src={current.src}
              alt={current.alt}
              width={1000}
              height={700}
              sizes="92vw"
              className="h-auto max-h-[80vh] w-full rounded-md object-contain"
            />
            <figcaption className="mt-3 text-center text-white">
              {current.alt} ({(index ?? 0) + 1} / {images.length})
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          onClick={() => setIndex(null)}
          aria-label="Close image viewer"
          className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-surface text-header hover:bg-theme hover:text-on-theme"
        >
          <X aria-hidden className="size-5" />
        </button>
        {images.length > 1 && (
          <div className="mt-4 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="grid size-12 place-items-center rounded-full bg-surface text-header hover:bg-theme hover:text-on-theme"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="grid size-12 place-items-center rounded-full bg-theme text-on-theme hover:bg-white hover:text-ink"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
