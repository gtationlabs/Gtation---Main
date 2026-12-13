"use server";

import { z } from "zod";

const schema = z.object({ email: z.string().trim().email() });

export type NewsletterState = { status: "idle" | "success" | "error"; message: string };

/**
 * Newsletter sign-up. Stub: validates and logs.
 * TODO: connect the chosen provider (Mailchimp, Brevo or Resend Audiences).
 */
export async function subscribeNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const parsed = schema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  console.info("[newsletter] new subscriber", parsed.data.email);
  return { status: "success", message: "Thanks! You're on the list." };
}
