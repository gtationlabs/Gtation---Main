"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { db } from "@/lib/db";

const schema = z.object({ email: z.string().trim().toLowerCase().email() });

/* Simple in-memory rate limit: 5 sign-ups per IP per 10 minutes.
   Per-instance only, but enough to stop casual abuse. */
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export type NewsletterState = { status: "idle" | "success" | "error"; message: string };

/**
 * Newsletter sign-up. Saves to the database; sending campaigns comes later.
 */
export async function subscribeNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many attempts. Please try again later." };
  }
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
