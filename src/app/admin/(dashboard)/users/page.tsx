import Link from "next/link";
import { Check, Pencil, Trash2 } from "lucide-react";

import { db } from "@/lib/db";
import { requireRole } from "@/lib/permissions";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { InviteUserForm } from "@/components/admin/InviteUserForm";
import {
  GlassCard,
  GhostButton,
  PrimaryButton,
  StatusPill,
  TextField,
  ToggleField,
  SubmitButton,
} from "@/components/admin/ui";
import { deleteUser, saveUser } from "@/server/actions/system";

// Users & Roles — Pixso layout with real accounts and the real
// audit trail. Roles are ADMIN and EDITOR; Pixso's Marketer and
// Viewer columns were sample-only and are not invented here.
const PERMISSIONS: { label: string; admin: boolean; editor: boolean }[] = [
  { label: "Content (pages, blog, services)", admin: true, editor: true },
  { label: "Leads & messages", admin: true, editor: true },
  { label: "Media library", admin: true, editor: true },
  { label: "SEO & analytics", admin: true, editor: true },
  { label: "Users & settings", admin: true, editor: false },
];

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function activityLabel(action: string, entity: string): string {
  const labels: Record<string, string> = {
    "auth.login": "Admin signed in",
    "auth.logout": "Admin signed out",
    "media.upload": "Media uploaded",
    "media.delete": "Media deleted",
    "blog.save": "Blog post saved",
    "user.invite": "User invited",
    "settings.save": "Site settings updated",
    "section.toggle": "Homepage section toggled",
    "section.move": "Homepage section reordered",
  };
  return labels[action] ?? `${entity} updated`;
}

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const me = await requireRole("ADMIN");
  const params = await searchParams;
  const [users, activity] = await Promise.all([
    db.user.findMany({ orderBy: { createdAt: "asc" } }),
    db.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      include: { user: { select: { name: true } } },
    }),
  ]);
  const editing = users.find((user) => user.id === params.edit) ?? null;

  return (
    <div>
      <AdminTopbar
        title="Users & Roles"
        subtitle="Who can access the admin panel, and what they can do"
      />

      <div className="mt-6 grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">Team access</h2>
          <p className="text-sm text-[var(--admin-muted)]">
            {users.length} {users.length === 1 ? "account" : "accounts"}
          </p>
          <ul className="mt-4 divide-y divide-[var(--admin-divider)]">
            {users.map((user) => (
              <li key={user.id} className="flex items-center gap-3 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800 dark:bg-teal-400/15 dark:text-teal-200">
                  {initials(user.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-[var(--admin-text)]">
                    {user.name}
                    {user.id === me.id ? " (you)" : ""}
                  </span>
                  <span className="block truncate text-xs text-[var(--admin-faint)]">
                    {user.role === "ADMIN" ? "Administrator" : "Editor"} · {user.email}
                  </span>
                </span>
                {user.isActive ? (
                  <StatusPill tone="green">
                    {user.lastLoginAt
                      ? `Last login ${user.lastLoginAt.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`
                      : "Active"}
                  </StatusPill>
                ) : (
                  <StatusPill tone="red">Deactivated</StatusPill>
                )}
                <Link
                  href={`/admin/users?edit=${user.id}`}
                  aria-label={`Edit ${user.name}`}
                  className="rounded-full p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                >
                  <Pencil className="h-4 w-4" />
                </Link>
                {user.id !== me.id ? (
                  <form action={deleteUser} data-confirm="Delete this user account? This cannot be undone.">
                    <input type="hidden" name="id" value={user.id} />
                    <SubmitButton
                      ariaLabel={`Delete ${user.name}`}
                      className="rounded-full p-2 text-red-500 transition hover:bg-red-50"
                      pendingMode="icon"
                    >
                      <Trash2 className="h-4 w-4" />
                    </SubmitButton>
                  </form>
                ) : null}
              </li>
            ))}
          </ul>

          {editing ? (
            <form
              action={saveUser}
              className="mt-5 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5"
            >
              <h3 className="text-sm font-bold text-[var(--admin-text)]">
                Edit user — {editing.email}
              </h3>
              <input type="hidden" name="id" value={editing.id} />
              <div className="mt-4 grid gap-4">
                <TextField label="Name" name="name" defaultValue={editing.name} required />
                <label className="block">
                  <span className="text-sm font-medium text-[var(--admin-text)]">Role</span>
                  <select
                    name="role"
                    defaultValue={editing.role}
                    className="mt-1.5 w-full rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-3.5 py-2.5 text-sm text-[var(--admin-text)] outline-none focus:border-lime-500"
                  >
                    <option value="EDITOR">Editor — content only</option>
                    <option value="ADMIN">Administrator — full access</option>
                  </select>
                </label>
                <ToggleField
                  label="Account active"
                  name="isActive"
                  defaultChecked={editing.isActive}
                />
                {editing.id === me.id ? (
                  <p className="text-xs text-[var(--admin-muted)]">
                    Your own account always stays Administrator and active, so you
                    cannot lock yourself out.
                  </p>
                ) : null}
              </div>
              <div className="mt-4 flex items-center gap-2">
                <PrimaryButton>Save user</PrimaryButton>
                <GhostButton href="/admin/users">Cancel</GhostButton>
              </div>
            </form>
          ) : null}
        </GlassCard>

        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">
            Invite a team member
          </h2>
          <div className="mt-4">
            <InviteUserForm />
          </div>
        </GlassCard>
      </div>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">Role permissions</h2>
          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-[var(--admin-faint)]">
                <th className="pb-2 font-semibold">Permission</th>
                <th className="pb-2 text-center font-semibold">Admin</th>
                <th className="pb-2 text-center font-semibold">Editor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--admin-divider)]">
              {PERMISSIONS.map((row) => (
                <tr key={row.label}>
                  <td className="py-2.5 font-medium text-[var(--admin-text)]">{row.label}</td>
                  {[row.admin, row.editor].map((allowed, index) => (
                    <td key={index} className="py-2.5 text-center">
                      {allowed ? (
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-lime-500 text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      ) : (
                        <span className="inline-block h-5 w-5 rounded-md border border-[var(--admin-divider)]" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>

        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">Recent activity</h2>
          {activity.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-[var(--admin-card)] px-4 py-8 text-center text-sm text-[var(--admin-muted)]">
              No activity recorded yet.
            </p>
          ) : (
            <ul className="mt-4 space-y-4">
              {activity.map((entry) => (
                <li key={entry.id}>
                  <p className="text-sm font-semibold text-[var(--admin-text)]">
                    {activityLabel(entry.action, entry.entity)}
                  </p>
                  <p className="text-xs text-[var(--admin-faint)]">
                    {entry.user?.name ?? "System"} ·{" "}
                    {entry.createdAt.toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
