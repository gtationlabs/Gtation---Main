"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { db } from "@/lib/db";
import {
  createSession,
  destroySession,
  DUMMY_PASSWORD_HASH,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";
import { requireUser } from "@/lib/permissions";

/* In-memory login throttle: 5 failed attempts per email+IP locks
   further tries for 15 minutes. Per-instance only (a restart clears
   it), but it stops casual brute force on a single-server deploy. */
const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; lockedUntil: number }>();

function loginLocked(key: string): boolean {
  const entry = failures.get(key);
  return Boolean(entry && entry.lockedUntil > Date.now());
}

function recordFailure(key: string) {
  const entry = failures.get(key) ?? { count: 0, lockedUntil: 0 };
  entry.count += 1;
  if (entry.count >= MAX_FAILURES) {
    entry.lockedUntil = Date.now() + LOCK_MS;
    entry.count = 0;
  }
  failures.set(key, entry);
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export type LoginState = { error?: string };

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Enter a valid email and password." };
  }

  const email = parsed.data.email.toLowerCase();
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown";
  const throttleKey = `${email}|${ip}`;
  if (loginLocked(throttleKey)) {
    return {
      error: "Too many failed attempts. Please wait 15 minutes and try again.",
    };
  }

  const user = await db.user.findUnique({ where: { email } });

  // Always run a bcrypt compare (against a dummy hash when the user
  // does not exist) so timing does not reveal whether the email is
  // registered. Same message either way.
  const ok = await verifyPassword(
    parsed.data.password,
    user?.passwordHash ?? DUMMY_PASSWORD_HASH,
  );
  if (!user || !user.isActive || !ok) {
    recordFailure(throttleKey);
    return { error: "Invalid email or password." };
  }
  failures.delete(throttleKey);

  await createSession(user.id, formData.get("remember") === "on");
  await db.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });
  await db.auditLog.create({
    data: { userId: user.id, action: "login", entity: "User", entityId: user.id },
  });

  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(10, "New password must be at least 10 characters."),
});

export type ChangePasswordState = { error?: string; success?: string };

/**
 * Change your own password (My account page). Verifies the current
 * password first, then signs out every other session so a leaked
 * temporary password stops working everywhere.
 */
export async function changePassword(
  _prevState: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const user = await requireUser();
  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the form." };
  }
  if (parsed.data.newPassword === parsed.data.currentPassword) {
    return { error: "New password must be different from the current one." };
  }
  const ok = await verifyPassword(parsed.data.currentPassword, user.passwordHash);
  if (!ok) {
    return { error: "Current password is incorrect." };
  }
  await db.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(parsed.data.newPassword) },
  });
  // Keep this browser signed in with a fresh session; kill the rest.
  await db.session.deleteMany({ where: { userId: user.id } });
  await createSession(user.id);
  await db.auditLog.create({
    data: {
      userId: user.id,
      action: "user.password-change",
      entity: "User",
      entityId: user.id,
    },
  });
  return { success: "Password changed. Other sessions have been signed out." };
}
