import "server-only";

import { redirect } from "next/navigation";
import type { Role, User } from "@prisma/client";

import { getCurrentUser } from "@/lib/auth";

// Every admin page and Server Action starts with one of these guards.
// EDITOR can manage content; ADMIN can also manage users and settings.

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}

export async function requireRole(role: Role): Promise<User> {
  const user = await requireUser();
  if (role === "ADMIN" && user.role !== "ADMIN") {
    redirect("/admin");
  }
  return user;
}
