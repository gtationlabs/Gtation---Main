import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

import { db } from "@/lib/db";

// Session-cookie auth for the admin panel.
// - Passwords are bcrypt-hashed, never stored in plain text.
// - The browser holds a random token; the database stores only its hash,
//   so a database leak does not leak usable sessions.

const SESSION_COOKIE = "gtation_admin_session";
const SESSION_DAYS = 7;
const SHORT_SESSION_DAYS = 1;

/**
 * A real bcrypt hash of a throwaway password. Login compares against
 * this when the email does not exist, so response timing does not
 * reveal whether an account exists.
 */
export const DUMMY_PASSWORD_HASH =
  "$2b$12$yiHyTJ3JqWqSb6V1xhRPI.9LPSUWm09smIu6T4DJwCNIF2jCRR1P6";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  passwordHash: string,
): Promise<boolean> {
  return bcrypt.compare(password, passwordHash);
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(
  userId: string,
  remember = true,
): Promise<void> {
  const token = randomBytes(32).toString("hex");
  const days = remember ? SESSION_DAYS : SHORT_SESSION_DAYS;
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

  await db.session.create({
    data: { userId, tokenHash: hashToken(token), expiresAt },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    // "Remember me" off = browser-session cookie (gone when the
    // browser closes), backed by the shorter server-side expiry.
    ...(remember ? { expires: expiresAt } : {}),
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    await db.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  }
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await db.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date() || !session.user.isActive) {
    return null;
  }

  return session.user;
}
