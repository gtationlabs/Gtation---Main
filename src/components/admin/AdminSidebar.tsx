"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { SubmitButton } from "./SubmitButton";
import {
  ChartColumn,
  Briefcase,
  Building2,
  FileText,
  FolderKanban,
  CircleHelp,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Quote,
  Package,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

import { logout } from "@/server/actions/auth";

// Matches the Pixso dashboard sidebar: floating glass panel, dark brand
// card, grouped navigation (Main / Website content / Growth & system),
// user card at the bottom.
const GROUPS = [
  {
    label: "Main",
    items: [
      { href: "/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/admin/leads", label: "Leads & Messages", icon: Inbox },
      { href: "/admin/media", label: "Media Library", icon: ImageIcon },
    ],
  },
  {
    label: "Website content",
    items: [
      { href: "/admin/pages", label: "Pages & Sections", icon: LayoutTemplate },
      { href: "/admin/services", label: "Services", icon: Wrench },
      { href: "/admin/portfolio", label: "Portfolio", icon: FolderKanban },
      { href: "/admin/packages", label: "Packages", icon: Package },
      { href: "/admin/blog", label: "Blog", icon: FileText },
      { href: "/admin/team", label: "Team", icon: Users },
      { href: "/admin/clients", label: "Clients", icon: Building2 },
      { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
      { href: "/admin/faq", label: "FAQ", icon: CircleHelp },
      { href: "/admin/career", label: "Career", icon: Briefcase },
    ],
  },
  {
    label: "Growth & system",
    items: [
      { href: "/admin/seo", label: "SEO & Analytics", icon: ChartColumn },
      { href: "/admin/users", label: "Users & Roles", icon: ShieldCheck, adminOnly: true },
      { href: "/admin/settings", label: "Settings", icon: Settings, adminOnly: true },
      { href: "/admin/account", label: "My account", icon: KeyRound },
    ],
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AdminSidebar({
  userName,
  userRole,
  newLeads,
}: {
  userName: string;
  userRole: string;
  newLeads: number;
}) {
  const pathname = usePathname();

  return (
 <aside className="fixed top-5 left-5 z-40 flex h-[calc(100vh-2.5rem)] w-[254px] flex-col rounded-[28px] border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 shadow-xl backdrop-blur-2xl">
 <div className="rounded-3xl bg-gradient-to-br from-[#06231f] to-[#14532d] px-5 py-4">
        <Image
          src="/brand/gtation-logo-white.svg"
          alt="GTATION"
          width={140}
          height={36}
          priority
        />
 <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-lime-300/90">
          Admin Panel
        </p>
      </div>

 <nav className="mt-2 flex-1 overflow-y-auto">
        {GROUPS.map((group) => (
 <div key={group.label} className="mt-4">
 <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--admin-faint)]">
              {group.label}
            </p>
 <ul className="mt-1.5 flex flex-col gap-0.5">
              {group.items
                .filter((item) => !("adminOnly" in item && item.adminOnly) || userRole === "ADMIN")
                .map((item) => {
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
 className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                        active
                          ? "bg-[var(--admin-active)] font-semibold text-[var(--admin-text)] shadow-sm"
                          : "font-medium text-[var(--admin-muted)] hover:bg-[var(--admin-chip)] hover:text-[var(--admin-text)]/60 dark:hover:bg-[var(--admin-hover)] dark:hover:text-white"
                      }`}
                    >
 <item.icon className="h-4.5 w-4.5 shrink-0" />
 <span className="flex-1">{item.label}</span>
                      {item.href === "/admin/leads" && newLeads > 0 ? (
 <span className="rounded-full bg-lime-400 px-2 py-0.5 text-[11px] font-bold text-[#0b2e2a]">
                          {newLeads}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

 <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3 py-2.5 ">
 <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">
          {initials(userName)}
        </span>
 <span className="min-w-0 flex-1">
 <span className="block truncate text-sm font-semibold text-[var(--admin-text)]">
            {userName}
          </span>
 <span className="block text-xs capitalize text-[var(--admin-faint)]">
            {userRole.toLowerCase()}
          </span>
        </span>
        <form action={logout}>
          <SubmitButton
            ariaLabel="Sign out"
 className="text-[var(--admin-faint)] transition hover:text-[var(--admin-text)]"
            pendingMode="icon"
          >
 <LogOut className="h-4.5 w-4.5" />
          </SubmitButton>
        </form>
      </div>
    </aside>
  );
}
