"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Briefcase,
  Building2,
  Check,
  FileText,
  FolderKanban,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  Moon,
  Package,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  Users,
  Wrench,
  X,
} from "lucide-react";

import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { publishSite } from "@/server/actions/system";

/**
 * Shared admin top bar: page title, global search (Ctrl/Cmd+K),
 * light/dark theme toggle and the Publish action.
 * Every dashboard page renders this instead of copying the markup.
 */

const SEARCH_TARGETS = [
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
  { href: "/admin/testimonials", label: "Testimonials", icon: Users },
  { href: "/admin/faq", label: "FAQ", icon: HelpCircle },
  { href: "/admin/career", label: "Career", icon: Briefcase },
  { href: "/admin/seo", label: "SEO & Analytics", icon: Search },
  { href: "/admin/users", label: "Users & Roles", icon: ShieldCheck },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      inputRef.current?.focus();
    }
  }, [open ]);

  if (!open) return null;

  const results = SEARCH_TARGETS.filter((target) =>
    target.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div
 className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
 className="w-full max-w-lg rounded-[24px] border border-white/70 bg-[var(--admin-card-solid)] p-3 shadow-2xl backdrop-blur-2xl"
        onClick={(event) => event.stopPropagation()}
      >
 <div className="flex items-center gap-2 px-2">
 <Search className="h-5 w-5 text-[var(--admin-faint)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => event.key === "Escape" && onClose()}
            placeholder="Search admin pages…"
 className="flex-1 bg-transparent py-2.5 text-base text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
 className="text-[var(--admin-faint)] hover:text-[var(--admin-text)]"
          >
 <X className="h-5 w-5" />
          </button>
        </div>
 <ul className="mt-2 max-h-80 overflow-y-auto">
          {results.length === 0 ? (
 <li className="px-3 py-6 text-center text-sm text-[var(--admin-faint)]">
              No page matches “{query}”.
            </li>
          ) : (
            results.map((target) => (
              <li key={target.href}>
                <Link
                  href={target.href}
                  onClick={onClose}
 className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-[var(--admin-text)] transition hover:bg-lime-100/70"
                >
 <target.icon className="h-4.5 w-4.5 text-teal-700" />
                  {target.label}
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === "dark" || current === "light") setTheme(current);
  }, []);

  function apply(next: Theme) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private mode: theme still applies for this session.
    }
  }

  return (
 <span className="flex items-center gap-1 rounded-full border border-[var(--admin-border)] bg-[var(--admin-chip)] p-1 backdrop-blur-xl ">
      <button
        type="button"
        onClick={() => apply("light")}
 className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition ${
          theme === "light"
            ? "bg-[var(--admin-card-solid)] font-medium text-[var(--admin-text)] shadow-sm dark:bg-lime-400 dark:text-[#0b2e2a]"
            : "text-[var(--admin-faint)] hover:text-[var(--admin-text)]/50 dark:hover:text-white"
        }`}
      >
 <Sun className="h-4 w-4 text-amber-500" /> Light
      </button>
      <button
        type="button"
        onClick={() => apply("dark")}
 className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition ${
          theme === "dark"
            ? "bg-[var(--admin-card-solid)] font-medium text-[var(--admin-text)] shadow-sm dark:bg-lime-400 dark:text-[#0b2e2a]"
            : "text-[var(--admin-faint)] hover:text-[var(--admin-text)]/50 dark:hover:text-white"
        }`}
      >
 <Moon className="h-4 w-4" /> Dark
      </button>
    </span>
  );
}

function PublishButton() {
  const [state, setState] = useState<"idle" | "publishing" | "done">("idle");

  return (
    <button
      type="button"
      disabled={state === "publishing"}
      onClick={async () => {
        // Edits save to the database instantly; Publish refreshes
        // the cached public pages so visitors see them right away.
        setState("publishing");
        try {
          await publishSite();
          setState("done");
        } catch {
          setState("idle");
          return;
        }
        setTimeout(() => setState("idle"), 2500);
      }}
 className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
    >
 {state === "done" ? <Check className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
      {state === "done" ? "Published" : state === "publishing" ? "Publishing…" : "Publish"}
    </button>
  );
}

export function AdminTopbar({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
 <div className="sticky top-5 z-30 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[var(--admin-border)] bg-[var(--admin-card)] px-6 py-4 shadow-lg backdrop-blur-2xl">
        <div>
 <h1 className="text-3xl font-extrabold text-[var(--admin-text)]">
            {title}
          </h1>
 <p className="mt-1 text-sm text-[var(--admin-muted)]">
            {subtitle}
          </p>
        </div>
 <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
 className="hidden items-center gap-2 rounded-full border border-[var(--admin-border)] bg-[var(--admin-chip)] px-4 py-2 text-sm text-[var(--admin-faint)] backdrop-blur-xl transition hover:bg-[var(--admin-hover)] text-[var(--admin-faint)] md:flex"
          >
 <Search className="h-4 w-4" />
            Search…
 <kbd className="rounded-md bg-[var(--admin-divider)] px-1.5 py-0.5 text-[11px] ">
              Ctrl K
            </kbd>
          </button>
          <ThemeToggle />
          <PublishButton />
        </div>
      </div>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
