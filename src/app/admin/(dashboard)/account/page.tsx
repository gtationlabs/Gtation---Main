import { requireUser } from "@/lib/permissions";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { GlassCard, StatusPill } from "@/components/admin/ui";

// My account — available to every signed-in user (ADMIN and EDITOR),
// unlike Users & Settings which are ADMIN-only. This is where an
// invited member replaces their temporary password.
export default async function AdminAccountPage() {
  const user = await requireUser();

  return (
    <div>
      <AdminTopbar title="My account" subtitle="Your sign-in and password" />

      <div className="mt-6 grid items-start gap-4 xl:grid-cols-2">
        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">Profile</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[var(--admin-muted)]">Name</dt>
              <dd className="font-semibold text-[var(--admin-text)]">{user.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[var(--admin-muted)]">Email</dt>
              <dd className="font-semibold text-[var(--admin-text)]">{user.email}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[var(--admin-muted)]">Role</dt>
              <dd>
                <StatusPill tone={user.role === "ADMIN" ? "green" : "amber"}>
                  {user.role === "ADMIN" ? "Administrator" : "Editor"}
                </StatusPill>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[var(--admin-muted)]">Last sign-in</dt>
              <dd className="font-semibold text-[var(--admin-text)]">
                {user.lastLoginAt
                  ? user.lastLoginAt.toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })
                  : "—"}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-[var(--admin-muted)]">
            Name, email and role are managed by an administrator in Users &amp;
            Roles.
          </p>
        </GlassCard>

        <GlassCard>
          <h2 className="text-base font-bold text-[var(--admin-text)]">
            Change password
          </h2>
          <p className="mt-1 text-sm text-[var(--admin-muted)]">
            If you signed in with a temporary password, replace it here.
            Changing it signs out your other sessions.
          </p>
          <div className="mt-4">
            <ChangePasswordForm />
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
