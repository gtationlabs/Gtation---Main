import type { ReactNode } from "react";

import { requireUser } from "@/lib/permissions";
import { db } from "@/lib/db";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

// Every admin page sits behind this layout: no session, no access.
// Light glass background with soft colour blobs, per the Pixso design.
export default async function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireUser();
  const newLeads = await db.lead.count({ where: { status: "NEW" } });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#e8f3ec] dark:bg-[#07120e]">
      <div aria-hidden className="pointer-events-none absolute -left-44 -top-64 h-[640px] w-[760px] rounded-full bg-teal-300/40 dark:bg-teal-500/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-56 -top-72 h-[680px] w-[820px] rounded-full bg-lime-300/40 dark:bg-lime-500/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-80 left-1/3 h-[700px] w-[900px] rounded-full bg-emerald-200/50 dark:bg-emerald-500/10 blur-3xl" />

      <div className="relative flex gap-5 p-5">
        <AdminSidebar userName={user.name} userRole={user.role} newLeads={newLeads} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
