"use client";

import { AlertTriangle } from "lucide-react";

// Admin error boundary: a friendly panel instead of a crash page.
export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mt-6 rounded-[24px] border border-red-300/60 bg-red-100/80 p-6 text-red-900 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200">
      <p className="flex items-center gap-2 text-base font-bold">
        <AlertTriangle className="h-5 w-5" /> Something went wrong
      </p>
      <p className="mt-2 text-sm">
        This screen could not load. Your data is safe — try again, and if it
        keeps happening, note the time and tell the developer.
        {error.digest ? ` (Reference: ${error.digest})` : ""}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-bold text-[#0b2e2a] transition hover:bg-lime-300"
      >
        Try again
      </button>
    </div>
  );
}
