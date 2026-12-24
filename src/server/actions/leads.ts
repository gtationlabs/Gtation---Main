"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { failWithError } from "@/lib/action-feedback";
import { requireUser } from "@/lib/permissions";

const statusSchema = z.enum(["NEW", "CONTACTED", "QUALIFIED", "CLOSED"]);

export async function updateLeadStatus(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  const status = statusSchema.safeParse(formData.get("status"));
  if (!id || !status.success) {
    await failWithError("Could not update the lead status.");
    return;
  }

  await db.lead.update({ where: { id }, data: { status: status.data } });
  await db.auditLog.create({
    data: {
      userId: user.id,
      action: "lead.status",
      entity: "Lead",
      entityId: id,
      details: { status: status.data },
    },
  });
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}

export async function updateLeadNote(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, 2000);
  if (!id) return;

  await db.lead.update({ where: { id }, data: { note: note || null } });
  await db.auditLog.create({
    data: {
      userId: user.id,
      action: "lead.note",
      entity: "Lead",
      entityId: id,
    },
  });
  revalidatePath("/admin/leads");
}

export async function deleteLead(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await db.lead.delete({ where: { id } });
  await db.auditLog.create({
    data: {
      userId: user.id,
      action: "lead.delete",
      entity: "Lead",
      entityId: id,
    },
  });
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}
