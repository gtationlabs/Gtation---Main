import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  Building2,
  FileText,
  FolderKanban,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  MessageSquareQuote,
  Package,
  Search,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

import { logout } from "@/server/actions/auth";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads & Messages", icon: Inbox },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/pages", label: "Pages & Sections", icon: LayoutTemplate },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/portfolio", label: "Portfolio", icon: FolderKanban },
  { href: "/admin/packages", label: "Packages", icon: Package },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/clients", label: "Clients", icon: Building2 },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/faq", label: "FAQ", icon: HelpCircle },
  { href: "/admin/career", label: "Career", icon: Briefcase },
  { href: "/admin/seo", label: "SEO & Analytics", icon: BarChart3 },
  { href: "/admin/users", label: "Users & Roles", icon: ShieldCheck },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar({ userName }: { userName: string }) {
  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-emerald-950/10 bg-white/60 backdrop-blur-xl">
      <div className="border-b border-emerald-950/10 p-5">
        <div className="rounded-2xl bg-[#0b2e2a] px-4 py-3">
          <Image
            src="/brand/gtation-logo-white.svg"
            alt="GTATION"
            width={130}
            height={32}
            priority
          />
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-950/10 bg-white px-3 py-2 text-sm text-emerald-950/50">
          <Search className="h-4 w-4" />
          Search…
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="flex flex-col gap-1">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-emerald-950/80 transition hover:bg-emerald-950/5 hover:text-emerald-950"
              >
                <item.icon className="h-4.5 w-4.5 shrink-0" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-emerald-950/10 p-4">
        <p className="mb-2 truncate text-sm font-medium text-emerald-950">{userName}</p>
        <form action={logout}>
          <button
            type="submit"
            className="flex items-center gap-2 text-sm text-emerald-950/60 transition hover:text-emerald-950"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
