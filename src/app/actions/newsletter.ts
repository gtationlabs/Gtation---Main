"use server";

import { z } from "zod";

import { db } from "@/lib/db";

const schema = z.object({ email: z.string().trim().email() });

export type NewsletterState = { status: "idle" | "success" | "error"; message: string };

/**
 * Newsletter sign-up. Saves to the database; sending campaigns comes later.
 */
export async function subscribeNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const parsed = schema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  try {
    await db.newsletterSubscriber.upsert({
      where: { email: parsed.data.email },
      update: { isActive: true },
      create: { email: parsed.data.email },
    });
  } catch (error) {
    console.error("[newsletter] could not save subscriber", error);
    return { status: "error", message: "Something went wrong. Please try again." };
  }
  return { status: "success", message: "Thanks! You're on the list." };
}
