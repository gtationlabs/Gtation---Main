"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChartColumn,
  Briefcase,
  Building2,
  FileText,
  FolderKanban,
  CircleHelp,
  Image as ImageIcon,
  Inbox,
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
      { href: "/admin/users", label: "Users & Roles", icon: ShieldCheck },
      { href: "/admin/settings", label: "Settings", icon: Settings },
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
    <aside className="sticky top-5 flex h-[calc(100vh-2.5rem)] w-[254px] shrink-0 flex-col rounded-[28px] border border-white/70 bg-white/55 p-4 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-white/5">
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
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-950/40 dark:text-white/40">
              {group.label}
            </p>
            <ul className="mt-1.5 flex flex-col gap-0.5">
              {group.items.map((item) => {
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
                          ? "bg-white font-semibold text-emerald-950 shadow-sm dark:bg-white/10 dark:text-white"
                          : "font-medium text-emerald-950/70 hover:bg-white/60 hover:text-emerald-950 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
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

      <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/70 px-3 py-2.5 dark:border-white/10 dark:bg-white/5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">
          {initials(userName)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-emerald-950 dark:text-white">
            {userName}
          </span>
          <span className="block text-xs capitalize text-emerald-950/50 dark:text-white/50">
            {userRole.toLowerCase()}
          </span>
        </span>
        <form action={logout}>
          <button
            type="submit"
            aria-label="Sign out"
            className="text-emerald-950/40 transition hover:text-emerald-950"
          >
            <LogOut className="h-4.5 w-4.5" />
          </button>
        </form>
      </div>
    </aside>
  );
}
