"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, X } from "lucide-react";

/**
 * Shows ?error=... feedback from admin Server Actions (see
 * src/lib/action-feedback.ts) as a dismissible banner. Rendered once
 * in the dashboard layout so every screen gets it.
 */
export function AdminFeedbackBanner() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const error = searchParams.get("error");

  // Auto-dismiss after a while so the banner does not linger.
  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => dismiss(), 8000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  if (!error) return null;

  function dismiss() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("error");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  return (
    <p
      role="alert"
      className="mb-4 flex items-start gap-2.5 rounded-2xl border border-red-300/60 bg-red-100/80 px-5 py-4 text-sm text-red-900 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200"
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <span className="flex-1">{error}</span>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="rounded-full p-0.5 transition hover:bg-red-200/60"
      >
        <X className="h-4 w-4" />
      </button>
    </p>
  );
}
