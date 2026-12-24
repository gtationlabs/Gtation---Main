import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

/**
 * User-visible feedback for admin Server Actions.
 *
 * Form actions used to `return` silently on validation failure, so
 * the admin could not tell the save had not happened. failWithError
 * redirects back to the page the form was on with ?error=..., which
 * the dashboard layout renders as a banner (AdminFeedbackBanner).
 */
export async function failWithError(
  message: string,
  fallbackPath = "/admin",
): Promise<never> {
  let target = fallbackPath;
  const referer = (await headers()).get("referer");
  if (referer) {
    try {
      const url = new URL(referer);
      // Only ever bounce back inside the admin panel.
      if (url.pathname.startsWith("/admin")) {
        url.searchParams.delete("error");
        url.searchParams.set("error", message);
        target = `${url.pathname}?${url.searchParams.toString()}`;
        redirect(target);
      }
    } catch (error) {
      // redirect() throws by design; rethrow it, ignore bad referers.
      const digest = (error as { digest?: string })?.digest ?? "";
      if (digest.startsWith("NEXT_REDIRECT")) {
        throw error;
      }
    }
  }
  redirect(`${target}?error=${encodeURIComponent(message)}`);
}

/** Prisma unique-constraint violation (duplicate slug/email/...). */
export function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === "P2002"
  );
}
