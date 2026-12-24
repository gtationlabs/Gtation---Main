import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Eye, Pencil, Plus, Trash2 } from "lucide-react";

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
import { deleteTeamMember, saveTeamMember } from "@/server/actions/content";

// Team — Pixso layout: incomplete-profile warning banner, member
// cards with avatar, role and a real profile-completeness bar,
// plus the dashed "Add team member" card.
function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

function completeness(member: {
  name: string;
  role: string;
  photo: string | null;
  bio: string | null;
  socials: unknown;
}) {
  const checks = [
    Boolean(member.name),
    Boolean(member.role),
    Boolean(member.photo),
    Boolean(member.bio && member.bio.trim().length >= 40),
    Boolean(
      member.socials &&
        typeof member.socials === "object" &&
        Object.keys(member.socials as object).length > 0,
    ),
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

export default async function AdminTeamPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; new?: string }>;
}) {
  const params = await searchParams;
  const members = await db.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
  const incomplete = members.filter((member) => completeness(member) < 100);

  const editing = params.edit
    ? await db.teamMember.findUnique({ where: { id: params.edit } })
    : null;
  const showForm = Boolean(editing || params.new);
  const picker = showForm
    ? await getMediaPickerData()
    : { items: [], configured: false };

  return (
    <div>
      <AdminTopbar title="Team" subtitle="The people behind GTATION, shown on the website" />

      {incomplete.length > 0 ? (
        <p className="mt-6 flex items-center gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-5 py-3.5 text-sm text-amber-900 backdrop-blur-xl dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
          <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
          <span>
            <strong>Profiles are incomplete</strong> —{" "}
            {incomplete.length} of {members.length} members still miss a photo, bio
            or social links.
          </span>
        </p>
      ) : null}

      {showForm ? (
        <GlassCard className="mt-4">
          <h2 className="text-lg font-bold text-[var(--admin-text)]">
            {editing ? `Edit — ${editing.name}` : "Add a team member"}
          </h2>
          <form action={saveTeamMember} className="mt-5 grid gap-4 md:grid-cols-2">
            {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
            <TextField
              label="Name"
              name="name"
              required
              defaultValue={editing?.name}
              placeholder="Full name"
            />
            <TextField
              label="Role"
              name="role"
              required
              defaultValue={editing?.role}
              placeholder="Sr. Executive, HR & Admin"
            />
            <div className="md:col-span-2">
              <ImageField
                label="Photo"
                name="photo"
                defaultValue={editing?.photo}
                folder="team"
                media={picker.items}
                configured={picker.configured}
                placeholder="/images/team/name.jpg"
              />
            </div>
            <div className="md:col-span-2">
              <TextAreaField
                label="Bio"
                name="bio"
                rows={4}
                defaultValue={editing?.bio}
                placeholder="Short professional bio…"
              />
            </div>
            <div className="md:col-span-2">
              <ToggleField
                label="Visible on website"
                name="isVisible"
                defaultChecked={editing?.isVisible ?? true}
              />
            </div>
            <div className="flex items-center gap-2 md:col-span-2">
              <PrimaryButton>{editing ? "Save changes" : "Add member"}</PrimaryButton>
              <Link
                href="/admin/team"
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </GlassCard>
      ) : null}

      <div className="mt-4 grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member) => {
          const percent = completeness(member);
          return (
            <article
              key={member.id}
              className="flex flex-col items-center rounded-[24px] border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 text-center shadow-sm backdrop-blur-2xl"
            >
              {member.photo ? (
                <span className="relative h-20 w-20 overflow-hidden rounded-full">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover"
                    unoptimized={member.photo.startsWith("http")}
                  />
                </span>
              ) : (
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-xl font-bold text-teal-800">
                  {initials(member.name)}
                </span>
              )}
              <h2 className="mt-4 text-base font-bold text-[var(--admin-text)]">
                {member.name}
              </h2>
              <p className="mt-0.5 text-sm text-[var(--admin-muted)]">{member.role}</p>
              {!member.isVisible ? (
                <span className="mt-2 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  Hidden
                </span>
              ) : null}

              <div className="mt-5 w-full">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--admin-muted)]">Profile complete</span>
                  <span className="font-semibold text-amber-600">{percent}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--admin-divider)]">
                  <div
                    className={`h-full rounded-full ${percent === 100 ? "bg-lime-500" : "bg-amber-500"}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center gap-1.5">
                <Link
                  href={`/admin/team?edit=${member.id}`}
                  className="flex items-center gap-1.5 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-3.5 py-1.5 text-sm font-medium text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit profile
                </Link>
                <Link
                  href="/team"
                  target="_blank"
                  aria-label="View team page"
                  className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                >
                  <Eye className="h-4 w-4" />
                </Link>
                <form action={deleteTeamMember} data-confirm="Delete this team member? This cannot be undone.">
                  <input type="hidden" name="id" value={member.id} />
                  <SubmitButton
                    ariaLabel={`Delete ${member.name}`}
                    className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-red-500 transition hover:bg-red-50"
                    pendingMode="icon"
                  >
                    <Trash2 className="h-4 w-4" />
                  </SubmitButton>
                </form>
              </div>
            </article>
          );
        })}

        <Link
          href="/admin/team?new=1"
          className="flex min-h-64 flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-[var(--admin-border)] bg-[var(--admin-card)] p-6 text-center backdrop-blur-2xl transition hover:bg-[var(--admin-hover)]"
        >
          <Plus className="h-7 w-7 text-[var(--admin-text)]" />
          <span className="mt-3 text-base font-bold text-[var(--admin-text)]">
            Add team member
          </span>
          <span className="mt-1 max-w-56 text-sm text-[var(--admin-muted)]">
            Developer &amp; designer profiles are missing — clients look for the
            people who do the work
          </span>
        </Link>
      </div>

      <p className="mt-4 text-xs text-[var(--admin-faint)]">
        Order on the team page follows the list order · Homepage shows the first 3
        members
      </p>
    </div>
  );
}
