"use server";

import { randomBytes } from "node:crypto";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { failWithError } from "@/lib/action-feedback";
import { requireRole } from "@/lib/permissions";

/**
 * Users & Settings actions. ADMIN only: an EDITOR can manage
 * content but never accounts or site identity.
 */

async function audit(userId: string, action: string, entity: string, entityId?: string) {
  await db.auditLog.create({ data: { userId, action, entity, entityId } });
}

/* ------------------------------ Users ------------------------------ */

const inviteSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.string().trim().toLowerCase().email("Valid email required"),
  role: z.enum(["ADMIN", "EDITOR"]),
});

export type InviteResult =
  | { ok: true; email: string; temporaryPassword: string }
  | { ok: false; error: string };

export async function inviteUser(formData: FormData): Promise<InviteResult> {
  const admin = await requireRole("ADMIN");
  const parsed = inviteSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    role: formData.get("role"),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Check the form." };
  }
  const existing = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) return { ok: false, error: "A user with this email already exists." };

  // One-time temporary password, shown once to the admin to hand over
  // personally. It is never emailed or stored in plain text.
  const temporaryPassword = randomBytes(9).toString("base64url");
  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      role: parsed.data.role,
      passwordHash: await bcrypt.hash(temporaryPassword, 12),
    },
  });
  await audit(admin.id, "user.invite", "User", user.id);
  revalidatePath("/admin/users");
  return { ok: true, email: user.email, temporaryPassword };
}

const userEditSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(2).max(80),
  role: z.enum(["ADMIN", "EDITOR"]),
  isActive: z.boolean(),
});

export async function saveUser(formData: FormData) {
  const admin = await requireRole("ADMIN");
  const parsed = userEditSchema.safeParse({
    id: formData.get("id"),
    name: formData.get("name"),
    role: formData.get("role"),
    isActive: formData.get("isActive") === "on",
  });
  if (!parsed.success) {
    await failWithError("Could not save user — please check the form and try again.");
    return;
  }
  // An admin cannot demote or deactivate their own account and lock
  // themselves out of user management.
  if (parsed.data.id === admin.id) {
    parsed.data.role = "ADMIN";
    parsed.data.isActive = true;
  }
  await db.user.update({
    where: { id: parsed.data.id },
    data: {
      name: parsed.data.name,
      role: parsed.data.role,
      isActive: parsed.data.isActive,
    },
  });
  await audit(admin.id, "user.save", "User", parsed.data.id);
  revalidatePath("/admin/users");
}

export async function deleteUser(formData: FormData) {
  const admin = await requireRole("ADMIN");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  if (id === admin.id) {
    await failWithError("You cannot delete your own account.");
    return;
  }
  await db.user.delete({ where: { id } });
  await audit(admin.id, "user.delete", "User", id);
  revalidatePath("/admin/users");
}

/* ----------------------------- Settings ----------------------------- */

const settingsSchema = z.object({
  name: z.string().trim().min(1).max(80),
  tagline: z.string().trim().max(160),
  email: z.string().trim().email(),
  phone: z.string().trim().max(40),
  phone2: z.string().trim().max(40),
  address: z.string().trim().max(200),
  hours: z.string().trim().max(80),
  facebook: z.string().trim().max(200),
  instagram: z.string().trim().max(200),
  threads: z.string().trim().max(200),
  x: z.string().trim().max(200),
  linkedin: z.string().trim().max(200),
  pinterest: z.string().trim().max(200),
});

export async function saveSiteSettings(formData: FormData) {
  const admin = await requireRole("ADMIN");
  const parsed = settingsSchema.safeParse(
    Object.fromEntries(
      [
        "name", "tagline", "email", "phone", "phone2", "address", "hours",
        "facebook", "instagram", "threads", "x", "linkedin", "pinterest",
      ].map((key) => [key, formData.get(key) ?? ""]),
    ),
  );
  if (!parsed.success) {
    await failWithError(
      "Could not save settings — please check the fields (email must be valid) and try again.",
    );
    return;
  }
  const current = await db.siteSetting.findUnique({ where: { key: "site" } });
  const value = {
    ...((current?.value as Record<string, unknown>) ?? {}),
    name: parsed.data.name,
    tagline: parsed.data.tagline,
    email: parsed.data.email,
    phone: parsed.data.phone,
    phone2: parsed.data.phone2,
    address: parsed.data.address,
    hours: parsed.data.hours,
    socials: [
      { network: "facebook", label: "Facebook", href: parsed.data.facebook },
      { network: "threads", label: "Threads", href: parsed.data.threads },
      { network: "instagram", label: "Instagram", href: parsed.data.instagram },
      { network: "x", label: "X (Twitter)", href: parsed.data.x },
      { network: "linkedin", label: "LinkedIn", href: parsed.data.linkedin },
      { network: "pinterest", label: "Pinterest", href: parsed.data.pinterest },
    ].filter((social) => social.href.length > 0),
  };
  await db.siteSetting.upsert({
    where: { key: "site" },
    update: { value },
    create: { key: "site", value },
  });
  await audit(admin.id, "settings.save", "SiteSetting");
  revalidatePath("/admin/settings");
}

/* ------------------------------ Publish ------------------------------ */

import { revalidateTag } from "next/cache";
import { requireUser } from "@/lib/permissions";
import { SITE_CONTENT_TAG } from "@/server/queries/site-content";

/**
 * Publish = refresh the public website from the database now.
 * Content edits save instantly; this clears the cached public
 * pages so visitors see the latest version immediately.
 */
export async function publishSite() {
  const user = await requireUser();
  revalidateTag(SITE_CONTENT_TAG);
  revalidatePath("/", "layout");
  await audit(user.id, "site.publish", "Site");
}
