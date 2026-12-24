"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { requireUser } from "@/lib/permissions";

/**
 * Content actions shared by the admin CRUD screens.
 * Every mutation requires a signed-in user and writes an audit entry.
 */

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

async function audit(userId: string, action: string, entity: string, entityId?: string) {
  await db.auditLog.create({ data: { userId, action, entity, entityId } });
}

/* ------------------------------ Services ------------------------------ */

const serviceSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2).max(120),
  slug: z.string().trim().max(80).optional(),
  shortDescription: z.string().trim().max(300).optional(),
  description: z.string().trim().max(5000).optional(),
  icon: z.string().trim().max(60).optional(),
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
});

export async function saveService(formData: FormData) {
  const user = await requireUser();
  const parsed = serviceSchema.safeParse({
    id: formData.get("id") || undefined,
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    shortDescription: formData.get("shortDescription") || undefined,
    description: formData.get("description") || undefined,
    icon: formData.get("icon") || undefined,
    isFeatured: formData.get("isFeatured") === "on",
    isPublished: formData.get("isPublished") === "on",
  });
  if (!parsed.success) return;
  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (!slug) return;

  const values = {
    title: data.title,
    slug,
    shortDescription: data.shortDescription || null,
    description: data.description || null,
    icon: data.icon || null,
    isFeatured: data.isFeatured,
    isPublished: data.isPublished,
  };

  if (data.id) {
    await db.service.update({ where: { id: data.id }, data: values });
    await audit(user.id, "service.update", "Service", data.id);
  } else {
    const count = await db.service.count();
    const created = await db.service.create({
      data: { ...values, sortOrder: count },
    });
    await audit(user.id, "service.create", "Service", created.id);
  }
  revalidatePath("/admin/services");
  revalidatePath("/admin");
}

export async function toggleServiceFeatured(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const service = await db.service.findUnique({ where: { id } });
  if (!service) return;
  await db.service.update({
    where: { id },
    data: { isFeatured: !service.isFeatured },
  });
  await audit(user.id, "service.featured", "Service", id);
  revalidatePath("/admin/services");
}

export async function moveService(formData: FormData) {
  await requireUser();
  const id = String(formData.get("id") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;
  if (!id) return;

  const services = await db.service.findMany({ orderBy: { sortOrder: "asc" } });
  const index = services.findIndex((s) => s.id === id);
  const swapWith = index + direction;
  if (index < 0 || swapWith < 0 || swapWith >= services.length) return;

  // Rewrite the whole order so sortOrder always matches list position.
  const reordered = [...services];
  [reordered[index], reordered[swapWith]] = [reordered[swapWith], reordered[index]];
  await db.$transaction(
    reordered.map((service, position) =>
      db.service.update({ where: { id: service.id }, data: { sortOrder: position } }),
    ),
  );
  revalidatePath("/admin/services");
}

export async function deleteService(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.service.delete({ where: { id } });
  await audit(user.id, "service.delete", "Service", id);
  revalidatePath("/admin/services");
  revalidatePath("/admin");
}

/* ----------------------------- Portfolio ------------------------------ */

const projectSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2).max(140),
  slug: z.string().trim().max(80).optional(),
  clientName: z.string().trim().max(120).optional(),
  category: z.string().trim().max(60).optional(),
  description: z.string().trim().max(5000).optional(),
  coverImage: z.string().trim().max(500).optional(),
  liveUrl: z.string().trim().max(500).optional(),
  isPublished: z.boolean(),
});

export async function saveProject(formData: FormData) {
  const user = await requireUser();
  const parsed = projectSchema.safeParse({
    id: formData.get("id") || undefined,
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    clientName: formData.get("clientName") || undefined,
    category: formData.get("category") || undefined,
    description: formData.get("description") || undefined,
    coverImage: formData.get("coverImage") || undefined,
    liveUrl: formData.get("liveUrl") || undefined,
    isPublished: formData.get("isPublished") === "on",
  });
  if (!parsed.success) return;
  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (!slug) return;

  const values = {
    title: data.title,
    slug,
    clientName: data.clientName || null,
    category: data.category || null,
    description: data.description || null,
    coverImage: data.coverImage || null,
    liveUrl: data.liveUrl || null,
    isPublished: data.isPublished,
  };

  if (data.id) {
    await db.portfolioProject.update({ where: { id: data.id }, data: values });
    await audit(user.id, "project.update", "PortfolioProject", data.id);
  } else {
    const count = await db.portfolioProject.count();
    const created = await db.portfolioProject.create({
      data: { ...values, sortOrder: count },
    });
    await audit(user.id, "project.create", "PortfolioProject", created.id);
  }
  revalidatePath("/admin/portfolio");
  revalidatePath("/admin");
}

export async function deleteProject(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.portfolioProject.delete({ where: { id } });
  await audit(user.id, "project.delete", "PortfolioProject", id);
  revalidatePath("/admin/portfolio");
  revalidatePath("/admin");
}

/* ----------------------------- Packages ------------------------------- */

const packageSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(300).optional(),
  price: z.coerce.number().int().min(0).max(10_000_000).optional(),
  period: z.string().trim().max(30).optional(),
  features: z.string().trim().max(3000).optional(),
  isPopular: z.boolean(),
  isPublished: z.boolean(),
});

export async function savePackage(formData: FormData) {
  const user = await requireUser();
  const priceRaw = String(formData.get("price") ?? "").trim();
  const parsed = packageSchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    price: priceRaw === "" ? undefined : priceRaw,
    period: formData.get("period") || undefined,
    features: formData.get("features") || undefined,
    isPopular: formData.get("isPopular") === "on",
    isPublished: formData.get("isPublished") === "on",
  });
  if (!parsed.success) return;
  const data = parsed.data;

  // Features are edited as one line per feature; keep the existing
  // JSON shape ({ description, items }) the seed created.
  const items = (data.features ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const values = {
    name: data.name,
    price: data.price ?? null,
    period: data.period || "month",
    features: { description: data.description ?? "", items },
    isPopular: data.isPopular,
    isPublished: data.isPublished,
  };

  if (data.id) {
    await db.package.update({ where: { id: data.id }, data: values });
    await audit(user.id, "package.update", "Package", data.id);
  } else {
    const count = await db.package.count();
    const created = await db.package.create({
      data: { ...values, sortOrder: count },
    });
    await audit(user.id, "package.create", "Package", created.id);
  }
  revalidatePath("/admin/packages");
  revalidatePath("/admin");
}

export async function togglePackagePopular(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const pkg = await db.package.findUnique({ where: { id } });
  if (!pkg) return;
  // Only one package is highlighted as popular at a time.
  await db.$transaction([
    db.package.updateMany({ data: { isPopular: false } }),
    db.package.update({ where: { id }, data: { isPopular: !pkg.isPopular } }),
  ]);
  await audit(user.id, "package.popular", "Package", id);
  revalidatePath("/admin/packages");
}

export async function deletePackage(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.package.delete({ where: { id } });
  await audit(user.id, "package.delete", "Package", id);
  revalidatePath("/admin/packages");
  revalidatePath("/admin");
}

/* ------------------------------- Team --------------------------------- */

const teamSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(80),
  role: z.string().trim().min(2).max(100),
  photo: z.string().trim().max(500).optional(),
  bio: z.string().trim().max(2000).optional(),
  isVisible: z.boolean(),
});

export async function saveTeamMember(formData: FormData) {
  const user = await requireUser();
  const parsed = teamSchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    role: formData.get("role"),
    photo: formData.get("photo") || undefined,
    bio: formData.get("bio") || undefined,
    isVisible: formData.get("isVisible") === "on",
  });
  if (!parsed.success) return;
  const data = parsed.data;

  const values = {
    name: data.name,
    role: data.role,
    photo: data.photo || null,
    bio: data.bio || null,
    isVisible: data.isVisible,
  };

  if (data.id) {
    await db.teamMember.update({ where: { id: data.id }, data: values });
    await audit(user.id, "team.update", "TeamMember", data.id);
  } else {
    const count = await db.teamMember.count();
    const created = await db.teamMember.create({
      data: { ...values, sortOrder: count },
    });
    await audit(user.id, "team.create", "TeamMember", created.id);
  }
  revalidatePath("/admin/team");
  revalidatePath("/admin");
}

export async function deleteTeamMember(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.teamMember.delete({ where: { id } });
  await audit(user.id, "team.delete", "TeamMember", id);
  revalidatePath("/admin/team");
  revalidatePath("/admin");
}
