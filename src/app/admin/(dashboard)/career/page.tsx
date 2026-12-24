import Link from "next/link";
import { Briefcase, Eye, Mail, Pencil, Save, Trash2 } from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import {
  GlassCard,
  PrimaryButton,
  StatusPill,
  TextAreaField,
  TextField,
  ToggleField,
  SubmitButton,
} from "@/components/admin/ui";
import {
  deleteJobPost,
  saveJobPost,
  toggleJobPublished,
} from "@/server/actions/content";

// Career — Pixso layout: open-positions summary, post-a-job form,
// applications inbox (real state, no sample applicants) and the
// career-page content strip.
export default async function AdminCareerPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const jobs = await db.jobPost.findMany({ orderBy: { createdAt: "desc" } });
  const openJobs = jobs.filter((job) => job.isPublished);

  const editing = params.edit
    ? await db.jobPost.findUnique({ where: { id: params.edit } })
    : null;

  return (
    <div>
      <AdminTopbar
        title="Career"
        subtitle="Job openings and applications from the career page"
      />

      <div className="mt-6 grid items-start gap-4 xl:grid-cols-2">
        <div className="flex flex-col gap-4">
          {/* Open positions summary */}
          <GlassCard className="text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-2xl font-extrabold text-teal-800">
              {openJobs.length}
            </span>
            <h2 className="mt-4 text-lg font-bold text-[var(--admin-text)]">
              {openJobs.length === 0
                ? "No open positions right now"
                : `${openJobs.length} open ${openJobs.length === 1 ? "position" : "positions"}`}
            </h2>
            <p className="mx-auto mt-1 max-w-sm text-sm text-[var(--admin-muted)]">
              {openJobs.length === 0
                ? "The career page invites talented people to send their CV for future roles."
                : "Published openings are live on the career page."}
            </p>

            {jobs.length > 0 ? (
              <ul className="mt-5 divide-y divide-[var(--admin-divider)] text-left">
                {jobs.map((job) => (
                  <li key={job.id} className="flex items-center gap-3 py-3">
                    <Briefcase className="h-4 w-4 shrink-0 text-teal-700" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[var(--admin-text)]">
                        {job.title}
                      </span>
                      <span className="block truncate text-xs text-[var(--admin-muted)]">
                        {[job.department, job.location, job.type]
                          .filter(Boolean)
                          .join(" · ") || "—"}
                      </span>
                    </span>
                    <StatusPill published={job.isPublished} />
                    <form action={toggleJobPublished}>
                      <input type="hidden" name="id" value={job.id} />
                      <SubmitButton
                        ariaLabel={`Toggle published for ${job.title}`}
                        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                          job.isPublished ? "bg-lime-500" : "bg-[var(--admin-divider)]"
                        }`}
                        pendingMode="dim"
                      >
                        <span
                          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                            job.isPublished ? "left-[22px]" : "left-0.5"
                          }`}
                        />
                      </SubmitButton>
                    </form>
                    <Link
                      href={`/admin/career?edit=${job.id}`}
                      aria-label={`Edit ${job.title}`}
                      className="text-[var(--admin-muted)] transition hover:text-[var(--admin-text)]"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <form action={deleteJobPost} data-confirm="Delete this job post? This cannot be undone.">
                      <input type="hidden" name="id" value={job.id} />
                      <SubmitButton
                        ariaLabel={`Delete ${job.title}`}
                        className="text-red-500 transition hover:text-red-600"
                        pendingMode="icon"
                      >
                        <Trash2 className="h-4 w-4" />
                      </SubmitButton>
                    </form>
                  </li>
                ))}
              </ul>
            ) : null}
          </GlassCard>

          {/* Post a job */}
          <GlassCard>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[var(--admin-text)]">
                {editing ? `Edit — ${editing.title}` : "Post a new job"}
              </h2>
            </div>
            <form action={saveJobPost} className="mt-4 flex flex-col gap-4">
              {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
              <TextField
                label="Job title"
                name="title"
                required
                defaultValue={editing?.title}
                placeholder="e.g. WordPress Developer"
              />
              <div className="grid gap-4 md:grid-cols-2">
                <TextField
                  label="Department"
                  name="department"
                  defaultValue={editing?.department}
                  placeholder="Development"
                />
                <TextField
                  label="Location"
                  name="location"
                  defaultValue={editing?.location}
                  placeholder="Uttara, Dhaka (on-site)"
                />
                <TextField
                  label="Type"
                  name="type"
                  defaultValue={editing?.type}
                  placeholder="Full-time"
                />
                <TextField
                  label="Deadline (YYYY-MM-DD)"
                  name="deadline"
                  defaultValue={editing?.deadline?.toISOString().slice(0, 10)}
                  placeholder="2027-01-31"
                />
              </div>
              <TextAreaField
                label="Description"
                name="description"
                rows={4}
                defaultValue={editing?.description}
                placeholder="Role, responsibilities and requirements…"
              />
              <TextAreaField
                label="Requirements (optional)"
                name="requirements"
                rows={3}
                defaultValue={editing?.requirements}
                placeholder="Experience, skills, salary range…"
              />
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--admin-text)]">
                  Published
                </span>
                <ToggleField
                  label=""
                  name="isPublished"
                  defaultChecked={editing?.isPublished ?? false}
                />
              </div>
              <div className="flex items-center gap-2">
                <PrimaryButton>
                  <Save className="h-4 w-4" />
                  {editing ? "Save changes" : "Save draft"}
                </PrimaryButton>
                <Link
                  href="/career"
                  target="_blank"
                  className="flex items-center gap-1.5 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-2 text-sm font-medium text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)]"
                >
                  <Eye className="h-4 w-4" /> Preview
                </Link>
                {editing ? (
                  <Link
                    href="/admin/career"
                    className="rounded-full px-4 py-2 text-sm font-medium text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                  >
                    Cancel
                  </Link>
                ) : null}
              </div>
            </form>
          </GlassCard>
        </div>

        <div className="flex flex-col gap-4">
          {/* Applications inbox */}
          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">
              Applications inbox
            </h2>
            <p className="mt-0.5 text-sm text-[var(--admin-muted)]">
              Applications from the career page
            </p>
            <p className="mt-5 rounded-2xl bg-[var(--admin-card)] px-5 py-8 text-center text-sm text-[var(--admin-muted)]">
              No applications yet. When someone applies from the career page, they
              will appear here.
            </p>
            <p className="mt-4 flex items-center gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
              <Mail className="h-4 w-4 shrink-0" />
              <span>
                New applications also arrive at <strong>contact@gtation.com</strong>{" "}
                with the CV attached.
              </span>
            </p>
          </GlassCard>

          {/* Career page content */}
          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">
              Career page content
            </h2>
            <ul className="mt-4 divide-y divide-[var(--admin-divider)] text-sm">
              <li className="flex items-center justify-between gap-3 py-3">
                <span className="font-medium text-[var(--admin-text)]">
                  “Grow your career with Gtation”
                </span>
                <span className="rounded-full bg-lime-100 px-2.5 py-1 text-[11px] font-semibold text-lime-800">
                  Published
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-3">
                <span className="font-medium text-[var(--admin-text)]">
                  Perks: Learn every day · Real ownership · Supportive team
                </span>
                <span className="rounded-full bg-lime-100 px-2.5 py-1 text-[11px] font-semibold text-lime-800">
                  Published
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-3">
                <span className="font-medium text-[var(--admin-text)]">
                  Open positions text
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  {openJobs.length === 0 ? "No openings shown" : "Openings listed"}
                </span>
              </li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
