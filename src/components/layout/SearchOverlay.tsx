"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useModalDialog } from "@/hooks/useModalDialog";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useModalDialog(open);

  return (
    <dialog
      ref={ref}
      aria-label="Search"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={cn(
        "fixed inset-x-0 top-0 m-0 w-full max-w-none bg-transparent p-0",
        "-translate-y-full transition-[translate,display,overlay] transition-discrete duration-500 ease-out open:translate-y-0 starting:open:-translate-y-full",
        "backdrop:bg-black/70",
      )}
    >
      <div className="dark-island bg-ink py-16 sm:py-20">
        <div className="relative container-site">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="absolute -top-10 right-3 grid size-10 place-items-center rounded-full bg-theme text-on-theme hover:bg-white hover:text-ink sm:-top-12"
          >
            <X aria-hidden className="size-5" />
          </button>
          <form action="/search" method="get" role="search" className="relative">
            <label htmlFor="site-search" className="sr-only">
              Search the site
            </label>
            <input
              id="site-search"
              name="q"
              type="search"
              required
              autoFocus
              placeholder="Type here to search…"
              className="w-full border-b border-white/20 bg-transparent py-4 pr-14 font-heading text-2xl text-white placeholder:text-white/50 focus:border-theme focus:outline-none sm:text-4xl"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute top-1/2 right-0 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-theme text-on-theme hover:bg-white hover:text-ink"
            >
              <Search aria-hidden className="size-5" />
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
}
