import type { ReactNode } from "react";

import { requireUser } from "@/lib/permissions";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

// Every admin page sits behind this layout: no session, no access.
export default async function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="flex min-h-screen bg-[#eef4f1]">
      <AdminSidebar userName={user.name} />
      <main className="min-w-0 flex-1 p-6 lg:p-8">{children}</main>
    </div>
  );
}
