"use server";

import { headers } from "next/headers";
import { contactSchema, type ContactResult } from "@/lib/contact-schema";
import { site } from "@/content/site";
import { db } from "@/lib/db";

/* Simple in-memory rate limit: 5 submissions per IP per 10 minutes.
   On serverless hosting this is per instance; switch to Upstash Redis for a shared limit. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured (e.g. local development)
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

export async function sendContact(input: unknown, turnstileToken?: string): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return { ok: false, message: "Please check the highlighted fields.", fieldErrors };
  }
  const data = parsed.data;

  // Honeypot filled in: pretend success so bots learn nothing.
  if (data.website) return { ok: true, message: "Thanks! Your message has been sent." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return {
      ok: false,
      message: "Too many messages from this connection. Please try again later.",
    };
  }
  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return { ok: false, message: "Spam check failed. Please refresh the page and try again." };
  }

  // Save to the admin inbox first — a lead must never be lost because
  // email is not configured or Resend is down.
  try {
    await db.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        service: data.service || data.context || null,
        message: data.message,
        source: data.type === "contact" ? "Contact form" : data.type,
      },
    });
  } catch (error) {
    console.error("[contact] could not save lead", error);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] email not configured; submission:", data);
      return {
        ok: true,
        message: "Thanks! Your message has been sent. (Development mode: email not sent.)",
      };
    }
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is missing");
    return {
      ok: false,
      message: `Sorry, the form is unavailable. Please email us at ${site.email}.`,
    };
  }

  const rows: [string, string | undefined][] = [
    ["Form", data.type],
    ["Context", data.context],
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service", data.service],
  ];
  const html = `<table>${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(v!)}</td></tr>`)
    .join("")}</table><p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? `${site.name} website <onboarding@resend.dev>`,
      to: [to],
      reply_to: data.email,
      subject: `[${site.name}] New ${data.type} message from ${data.name}`,
      html,
    }),
  });
  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return { ok: false, message: `Sorry, something went wrong. Please email us at ${site.email}.` };
  }
  return {
    ok: true,
    message: "Thanks! Your message has been sent. We'll reply within one business day.",
  };
}
