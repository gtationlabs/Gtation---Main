import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Pencil, Plus, Star, Trash2 } from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { ImageField } from "@/components/admin/ImageField";
import { getMediaPickerData } from "@/server/queries/media-picker";
import {
  GlassCard,
  PrimaryButton,
  TextAreaField,
  TextField,
  ToggleField,
  SubmitButton,
} from "@/components/admin/ui";
import {
  deleteTestimonial,
  saveTestimonial,
  toggleTestimonialPublished,
} from "@/server/actions/content";

// Testimonials — Pixso layout: permission warning banner with add
// action, quote cards with stars and "Approved & visible" toggle,
// and the "Where testimonials appear" strip.
function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default async function AdminTestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; new?: string }>;
}) {
  const params = await searchParams;
  const testimonials = await db.testimonial.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const editing = params.edit
    ? await db.testimonial.findUnique({ where: { id: params.edit } })
    : null;
  const showForm = Boolean(editing || params.new);
  const picker = showForm
    ? await getMediaPickerData()
    : { items: [], configured: false };

  return (
    <div>
      <AdminTopbar
        title="Testimonials"
        subtitle="Client words that build trust on the homepage"
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-5 py-3.5 backdrop-blur-xl dark:border-amber-400/20 dark:bg-amber-400/10">
        <p className="flex items-center gap-2.5 text-sm text-amber-900 dark:text-amber-200">
          <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
          <span>
            <strong>Confirm permission</strong> from each client before launch, and
            replace initial avatars with real photos.
          </span>
        </p>
        <Link
          href="/admin/testimonials?new=1"
          className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
        >
          <Plus className="h-4 w-4" /> Add testimonial
        </Link>
      </div>

      {showForm ? (
        <GlassCard className="mt-4">
          <h2 className="text-lg font-bold text-[var(--admin-text)]">
            {editing ? `Edit — ${editing.clientName}` : "Add a testimonial"}
          </h2>
          <form action={saveTestimonial} className="mt-5 grid gap-4 md:grid-cols-2">
            {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
            <TextField
              label="Client name"
              name="clientName"
              required
              defaultValue={editing?.clientName}
              placeholder="Ryan Hasan"
            />
            <TextField
              label="Role"
              name="role"
              defaultValue={editing?.role}
              placeholder="Founder"
            />
            <TextField
              label="Company"
              name="company"
              defaultValue={editing?.company}
              placeholder="Fabriklo"
            />
            <TextField
              label="Rating (1–5)"
              name="rating"
              defaultValue={editing?.rating?.toString() ?? "5"}
              placeholder="5"
            />
            <div className="md:col-span-2">
              <ImageField
                label="Photo"
                name="photo"
                defaultValue={editing?.photo}
                folder="team"
                media={picker.items}
                configured={picker.configured}
                placeholder="/images/testimonials/name.jpg"
              />
            </div>
            <div className="md:col-span-2">
              <TextAreaField
                label="Quote"
                name="quote"
                rows={4}
                defaultValue={editing?.quote}
                placeholder="What the client said…"
              />
            </div>
            <div className="md:col-span-2">
              <ToggleField
                label="Approved & visible"
                name="isPublished"
                defaultChecked={editing?.isPublished ?? true}
              />
            </div>
            <div className="flex items-center gap-2 md:col-span-2">
              <PrimaryButton>{editing ? "Save changes" : "Add testimonial"}</PrimaryButton>
              <Link
                href="/admin/testimonials"
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </GlassCard>
      ) : null}

      <div className="mt-4 grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.id}
            className="flex flex-col rounded-[24px] border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-sm backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="flex gap-0.5" aria-label={`${testimonial.rating ?? 5} star rating`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < (testimonial.rating ?? 5)
                        ? "fill-amber-400 text-amber-400"
                        : "text-[var(--admin-faint)]"
                    }`}
                  />
                ))}
              </span>
              {!testimonial.photo ? (
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  Verify permission
                </span>
              ) : null}
            </div>

            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--admin-text)]">
              “{testimonial.quote}”
            </blockquote>

            <div className="mt-5 flex items-center gap-3">
              {testimonial.photo ? (
                <span className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.photo}
                    alt={testimonial.clientName}
                    fill
                    className="object-cover"
                    unoptimized={testimonial.photo.startsWith("http")}
                  />
                </span>
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">
                  {initials(testimonial.clientName)}
                </span>
              )}
              <span>
                <span className="block text-sm font-bold text-[var(--admin-text)]">
                  {testimonial.clientName}
                </span>
                <span className="block text-xs text-[var(--admin-muted)]">
                  {[testimonial.role, testimonial.company].filter(Boolean).join(" · ")}
                </span>
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--admin-divider)] pt-4">
              <span className="text-sm font-medium text-[var(--admin-text)]">
                Approved &amp; visible
              </span>
              <span className="flex items-center gap-1.5">
                <form action={toggleTestimonialPublished}>
                  <input type="hidden" name="id" value={testimonial.id} />
                  <SubmitButton
                    ariaLabel={`Toggle visibility for ${testimonial.clientName}`}
                    className={`relative h-6 w-11 rounded-full transition ${
                      testimonial.isPublished ? "bg-lime-500" : "bg-[var(--admin-divider)]"
                    }`}
                    pendingMode="dim"
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                        testimonial.isPublished ? "left-[22px]" : "left-0.5"
                      }`}
                    />
                  </SubmitButton>
                </form>
                <Link
                  href={`/admin/testimonials?edit=${testimonial.id}`}
                  aria-label={`Edit testimonial from ${testimonial.clientName}`}
                  className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-1.5 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
                <form action={deleteTestimonial} data-confirm="Delete this testimonial? This cannot be undone.">
                  <input type="hidden" name="id" value={testimonial.id} />
                  <SubmitButton
                    ariaLabel={`Delete testimonial from ${testimonial.clientName}`}
                    className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-1.5 text-red-500 transition hover:bg-red-50"
                    pendingMode="icon"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </SubmitButton>
                </form>
              </span>
            </div>
          </article>
        ))}
      </div>

      <GlassCard className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[var(--admin-text)]">
              Where testimonials appear
            </h2>
            <p className="mt-0.5 text-sm text-[var(--admin-muted)]">
              Homepage, Team page, Portfolio page and Packages page
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Homepage", "Team", "Portfolio", "Packages"].map((place) => (
              <span
                key={place}
                className="rounded-full bg-lime-100 px-3 py-1 text-xs font-semibold text-lime-800"
              >
                {place} · on
              </span>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
