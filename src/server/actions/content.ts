"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { failWithError, isUniqueViolation } from "@/lib/action-feedback";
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

/** Friendly one-line summary of the first validation problem. */
function validationMessage(error: z.ZodError): string {
  const issue = error.issues[0];
  const field = issue?.path.join(".");
  return field
    ? `Could not save — please check the "${field}" field and try again.`
    : "Could not save — please check the form and try again.";
}

/** Turn a duplicate-slug database error into a visible message. */
async function withUniqueCheck(
  run: () => Promise<{ id: string }>,
): Promise<{ id: string }> {
  try {
    return await run();
  } catch (error) {
    if (isUniqueViolation(error)) {
      await failWithError(
        "Could not save — that slug is already in use. Choose a different one.",
      );
    }
    throw error;
  }
}

/* ------------------------------ Services ------------------------------ */

const serviceSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2).max(120),
  slug: z.string().trim().max(80).optional(),
  shortDescription: z.string().trim().max(300).optional(),
  description: z.string().trim().max(5000).optional(),
  icon: z.string().trim().max(60).optional(),
  image: z
    .string()
    .trim()
    .max(500)
    .refine(
      (value) => value === "" || value.startsWith("/") || /^https?:\/\//.test(value),
      "Image must be a path starting with / or an http(s) URL",
    )
    .optional(),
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
    image: formData.get("image") || undefined,
    isFeatured: formData.get("isFeatured") === "on",
    isPublished: formData.get("isPublished") === "on",
  });
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (!slug) {
    await failWithError("Could not save — the title must contain letters or numbers for the slug.");
    return;
  }

  const values = {
    title: data.title,
    slug,
    shortDescription: data.shortDescription || null,
    description: data.description || null,
    icon: data.icon || null,
    image: data.image || null,
    isFeatured: data.isFeatured,
    isPublished: data.isPublished,
  };

  if (data.id) {
    await withUniqueCheck(() => db.service.update({ where: { id: data.id }, data: values }));
    await audit(user.id, "service.update", "Service", data.id);
  } else {
    const count = await db.service.count();
    const created = await withUniqueCheck(() =>
      db.service.create({ data: { ...values, sortOrder: count } }),
    );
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
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (!slug) {
    await failWithError("Could not save — the title must contain letters or numbers for the slug.");
    return;
  }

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
    await withUniqueCheck(() =>
      db.portfolioProject.update({ where: { id: data.id }, data: values }),
    );
    await audit(user.id, "project.update", "PortfolioProject", data.id);
  } else {
    const count = await db.portfolioProject.count();
    const created = await withUniqueCheck(() =>
      db.portfolioProject.create({ data: { ...values, sortOrder: count } }),
    );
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
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const data = parsed.data;

  // Features are edited as one line per feature. Merge with the
  // existing JSON so the seeded yearly price and each feature's
  // included/excluded flag survive an edit (they are not editable
  // in this form yet, but must not be silently lost).
  const existing = data.id
    ? await db.package.findUnique({ where: { id: data.id } })
    : null;
  const previous = (existing?.features ?? {}) as {
    yearly?: number | null;
    items?: unknown[];
  };
  const includedByLabel = new Map<string, boolean>();
  for (const item of Array.isArray(previous.items) ? previous.items : []) {
    if (item && typeof item === "object") {
      const entry = item as { label?: unknown; included?: unknown };
      if (typeof entry.label === "string") {
        includedByLabel.set(entry.label, entry.included !== false);
      }
    }
  }
  const items = (data.features ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((label) => ({ label, included: includedByLabel.get(label) ?? true }));

  const values = {
    name: data.name,
    price: data.price ?? null,
    period: data.period || "month",
    features: {
      description: data.description ?? "",
      yearly: previous.yearly ?? null,
      items,
    },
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
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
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

/* ------------------------------ Clients ------------------------------- */

const clientSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(80),
  logo: z.string().trim().max(500).optional(),
  website: z.string().trim().max(500).optional(),
  isVisible: z.boolean(),
});

export async function saveClient(formData: FormData) {
  const user = await requireUser();
  const parsed = clientSchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    logo: formData.get("logo") || undefined,
    website: formData.get("website") || undefined,
    isVisible: formData.get("isVisible") === "on",
  });
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const data = parsed.data;
  const values = {
    name: data.name,
    logo: data.logo || null,
    website: data.website || null,
    isVisible: data.isVisible,
  };
  if (data.id) {
    await db.client.update({ where: { id: data.id }, data: values });
    await audit(user.id, "client.update", "Client", data.id);
  } else {
    const count = await db.client.count();
    const created = await db.client.create({ data: { ...values, sortOrder: count } });
    await audit(user.id, "client.create", "Client", created.id);
  }
  revalidatePath("/admin/clients");
  revalidatePath("/admin");
}

export async function toggleClientVisible(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const client = await db.client.findUnique({ where: { id } });
  if (!client) return;
  await db.client.update({ where: { id }, data: { isVisible: !client.isVisible } });
  await audit(user.id, "client.visible", "Client", id);
  revalidatePath("/admin/clients");
}

export async function deleteClient(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.client.delete({ where: { id } });
  await audit(user.id, "client.delete", "Client", id);
  revalidatePath("/admin/clients");
  revalidatePath("/admin");
}

/* --------------------------- Testimonials ----------------------------- */

const testimonialSchema = z.object({
  id: z.string().optional(),
  clientName: z.string().trim().min(2).max(80),
  company: z.string().trim().max(80).optional(),
  role: z.string().trim().max(100).optional(),
  photo: z.string().trim().max(500).optional(),
  quote: z.string().trim().min(10).max(1000),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  isPublished: z.boolean(),
});

export async function saveTestimonial(formData: FormData) {
  const user = await requireUser();
  const ratingRaw = String(formData.get("rating") ?? "").trim();
  const parsed = testimonialSchema.safeParse({
    id: formData.get("id") || undefined,
    clientName: formData.get("clientName"),
    company: formData.get("company") || undefined,
    role: formData.get("role") || undefined,
    photo: formData.get("photo") || undefined,
    quote: formData.get("quote"),
    rating: ratingRaw === "" ? undefined : ratingRaw,
    isPublished: formData.get("isPublished") === "on",
  });
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const data = parsed.data;
  const values = {
    clientName: data.clientName,
    company: data.company || null,
    role: data.role || null,
    photo: data.photo || null,
    quote: data.quote,
    rating: data.rating ?? null,
    isPublished: data.isPublished,
  };
  if (data.id) {
    await db.testimonial.update({ where: { id: data.id }, data: values });
    await audit(user.id, "testimonial.update", "Testimonial", data.id);
  } else {
    const count = await db.testimonial.count();
    const created = await db.testimonial.create({
      data: { ...values, sortOrder: count },
    });
    await audit(user.id, "testimonial.create", "Testimonial", created.id);
  }
  revalidatePath("/admin/testimonials");
  revalidatePath("/admin");
}

export async function toggleTestimonialPublished(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const testimonial = await db.testimonial.findUnique({ where: { id } });
  if (!testimonial) return;
  await db.testimonial.update({
    where: { id },
    data: { isPublished: !testimonial.isPublished },
  });
  await audit(user.id, "testimonial.published", "Testimonial", id);
  revalidatePath("/admin/testimonials");
}

export async function deleteTestimonial(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.testimonial.delete({ where: { id } });
  await audit(user.id, "testimonial.delete", "Testimonial", id);
  revalidatePath("/admin/testimonials");
  revalidatePath("/admin");
}

/* -------------------------------- FAQ --------------------------------- */

const faqSchema = z.object({
  id: z.string().optional(),
  question: z.string().trim().min(5).max(200),
  answer: z.string().trim().min(5).max(2000),
  category: z.string().trim().max(60).optional(),
  isPublished: z.boolean(),
});

export async function saveFaq(formData: FormData) {
  const user = await requireUser();
  const parsed = faqSchema.safeParse({
    id: formData.get("id") || undefined,
    question: formData.get("question"),
    answer: formData.get("answer"),
    category: formData.get("category") || undefined,
    isPublished: formData.get("isPublished") === "on",
  });
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const data = parsed.data;
  const values = {
    question: data.question,
    answer: data.answer,
    category: data.category || null,
    isPublished: data.isPublished,
  };
  if (data.id) {
    await db.faq.update({ where: { id: data.id }, data: values });
    await audit(user.id, "faq.update", "Faq", data.id);
  } else {
    const count = await db.faq.count();
    const created = await db.faq.create({ data: { ...values, sortOrder: count } });
    await audit(user.id, "faq.create", "Faq", created.id);
  }
  revalidatePath("/admin/faq");
  revalidatePath("/admin");
}

export async function toggleFaqPublished(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const faq = await db.faq.findUnique({ where: { id } });
  if (!faq) return;
  await db.faq.update({ where: { id }, data: { isPublished: !faq.isPublished } });
  await audit(user.id, "faq.published", "Faq", id);
  revalidatePath("/admin/faq");
}

export async function deleteFaq(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.faq.delete({ where: { id } });
  await audit(user.id, "faq.delete", "Faq", id);
  revalidatePath("/admin/faq");
  revalidatePath("/admin");
}

/* ------------------------------- Career ------------------------------- */

const jobSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3).max(120),
  department: z.string().trim().max(80).optional(),
  location: z.string().trim().max(120).optional(),
  type: z.string().trim().max(40).optional(),
  description: z.string().trim().min(10).max(8000),
  requirements: z.string().trim().max(4000).optional(),
  deadline: z.string().trim().max(20).optional(),
  isPublished: z.boolean(),
});

export async function saveJobPost(formData: FormData) {
  const user = await requireUser();
  const parsed = jobSchema.safeParse({
    id: formData.get("id") || undefined,
    title: formData.get("title"),
    department: formData.get("department") || undefined,
    location: formData.get("location") || undefined,
    type: formData.get("type") || undefined,
    description: formData.get("description"),
    requirements: formData.get("requirements") || undefined,
    deadline: formData.get("deadline") || undefined,
    isPublished: formData.get("isPublished") === "on",
  });
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const data = parsed.data;
  const deadline = data.deadline ? new Date(data.deadline) : null;
  if (!slugify(data.title)) {
    await failWithError("Could not save — the title must contain letters or numbers for the slug.");
    return;
  }
  const values = {
    title: data.title,
    slug: slugify(data.title),
    department: data.department || null,
    location: data.location || null,
    type: data.type || null,
    description: data.description,
    requirements: data.requirements || null,
    deadline: deadline && !Number.isNaN(deadline.getTime()) ? deadline : null,
    isPublished: data.isPublished,
  };
  if (data.id) {
    await withUniqueCheck(() => db.jobPost.update({ where: { id: data.id }, data: values }));
    await audit(user.id, "job.update", "JobPost", data.id);
  } else {
    const created = await withUniqueCheck(() => db.jobPost.create({ data: values }));
    await audit(user.id, "job.create", "JobPost", created.id);
  }
  revalidatePath("/admin/career");
  revalidatePath("/admin");
}

export async function toggleJobPublished(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const job = await db.jobPost.findUnique({ where: { id } });
  if (!job) return;
  await db.jobPost.update({ where: { id }, data: { isPublished: !job.isPublished } });
  await audit(user.id, "job.published", "JobPost", id);
  revalidatePath("/admin/career");
}

export async function deleteJobPost(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.jobPost.delete({ where: { id } });
  await audit(user.id, "job.delete", "JobPost", id);
  revalidatePath("/admin/career");
  revalidatePath("/admin");
}

/* -------------------------------- Blog -------------------------------- */

const blogSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(5).max(200),
  slug: z.string().trim().max(200).optional(),
  excerpt: z.string().trim().max(500).optional(),
  content: z.string().trim().min(20).max(100000),
  coverImage: z.string().trim().max(500).optional(),
  category: z.string().trim().max(60).optional(),
  tags: z.string().trim().max(300).optional(),
  metaTitle: z.string().trim().max(120).optional(),
  metaDescription: z.string().trim().max(300).optional(),
  intent: z.enum(["publish", "draft"]),
});

export async function saveBlogPost(formData: FormData) {
  const user = await requireUser();
  const parsed = blogSchema.safeParse({
    id: formData.get("id") || undefined,
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    excerpt: formData.get("excerpt") || undefined,
    content: formData.get("content"),
    coverImage: formData.get("coverImage") || undefined,
    category: formData.get("category") || undefined,
    tags: formData.get("tags") || undefined,
    metaTitle: formData.get("metaTitle") || undefined,
    metaDescription: formData.get("metaDescription") || undefined,
    intent: formData.get("intent") === "publish" ? "publish" : "draft",
  });
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (!slug) {
    await failWithError("Could not save — the title must contain letters or numbers for the slug.");
    return;
  }
  const tags = (data.tags ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const publishing = data.intent === "publish";

  const existing = data.id
    ? await db.blogPost.findUnique({ where: { id: data.id } })
    : null;
  const values = {
    title: data.title,
    slug,
    excerpt: data.excerpt || null,
    content: data.content,
    coverImage: data.coverImage || null,
    category: data.category || null,
    tags,
    metaTitle: data.metaTitle || null,
    metaDescription: data.metaDescription || null,
    status: publishing ? ("PUBLISHED" as const) : ("DRAFT" as const),
    publishedAt: publishing ? (existing?.publishedAt ?? new Date()) : null,
    authorId: existing?.authorId ?? user.id,
  };
  if (data.id) {
    await withUniqueCheck(() => db.blogPost.update({ where: { id: data.id }, data: values }));
    await audit(user.id, publishing ? "blog.publish" : "blog.update", "BlogPost", data.id);
  } else {
    const created = await withUniqueCheck(() => db.blogPost.create({ data: values }));
    await audit(user.id, publishing ? "blog.publish" : "blog.create", "BlogPost", created.id);
  }
  revalidatePath("/admin/blog");
  revalidatePath("/admin");
}

export async function deleteBlogPost(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await db.blogPost.delete({ where: { id } });
  await audit(user.id, "blog.delete", "BlogPost", id);
  revalidatePath("/admin/blog");
  revalidatePath("/admin");
}

/* ------------------------- Pages & Sections ------------------------- */

const pageSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(1, "Title is required").max(120),
  metaTitle: z.string().trim().max(160).optional(),
  metaDescription: z.string().trim().max(320).optional(),
  isPublished: z.boolean(),
});

export async function savePage(formData: FormData) {
  const user = await requireUser();
  const parsed = pageSchema.safeParse({
    id: formData.get("id"),
    title: formData.get("title"),
    metaTitle: formData.get("metaTitle") || undefined,
    metaDescription: formData.get("metaDescription") || undefined,
    isPublished: formData.get("isPublished") === "on",
  });
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  const { id, ...data } = parsed.data;
  await db.page.update({
    where: { id },
    data: {
      title: data.title,
      metaTitle: data.metaTitle ?? null,
      metaDescription: data.metaDescription ?? null,
      isPublished: data.isPublished,
    },
  });
  await audit(user.id, "page.save", "Page", id);
  revalidatePath("/admin/pages");
}

export async function toggleSection(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const section = await db.section.findUnique({ where: { id } });
  if (!section) return;
  await db.section.update({
    where: { id },
    data: { isVisible: !section.isVisible },
  });
  await audit(user.id, "section.toggle", "Section", id);
  revalidatePath("/admin/pages");
}

export async function moveSection(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;
  if (!id) return;
  const section = await db.section.findUnique({ where: { id } });
  if (!section) return;
  const siblings = await db.section.findMany({
    where: { pageId: section.pageId },
    orderBy: { sortOrder: "asc" },
  });
  const index = siblings.findIndex((item) => item.id === id);
  const swapWith = siblings[index + direction];
  if (!swapWith) return;
  await db.$transaction([
    db.section.update({
      where: { id: section.id },
      data: { sortOrder: swapWith.sortOrder },
    }),
    db.section.update({
      where: { id: swapWith.id },
      data: { sortOrder: section.sortOrder },
    }),
  ]);
  await audit(user.id, "section.move", "Section", id);
  revalidatePath("/admin/pages");
}

const sectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().max(160).optional(),
  subtitle: z.string().trim().max(500).optional(),
});

export async function saveSection(formData: FormData) {
  const user = await requireUser();
  const parsed = sectionSchema.safeParse({
    id: formData.get("id"),
    title: formData.get("title") || undefined,
    subtitle: formData.get("subtitle") || undefined,
  });
  if (!parsed.success) {
    await failWithError(validationMessage(parsed.error));
    return;
  }
  await db.section.update({
    where: { id: parsed.data.id },
    data: {
      title: parsed.data.title ?? null,
      subtitle: parsed.data.subtitle ?? null,
    },
  });
  await audit(user.id, "section.save", "Section", parsed.data.id);
  revalidatePath("/admin/pages");
}
