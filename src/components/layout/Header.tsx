"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, Search } from "lucide-react";
import type { NavItem } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { Offcanvas } from "./Offcanvas";
import { SearchOverlay } from "./SearchOverlay";
import { ThemeToggle } from "./ThemeToggle";

const STICKY_AFTER = 200;

export function Header({ nav, topBar }: { nav: NavItem[]; topBar?: React.ReactNode }) {
  const pathname = usePathname();
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > STICKY_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const matches = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const isActive = (item: NavItem) =>
    matches(item.href) || Boolean(item.children?.some((c) => matches(c.href)));
  const isHome = pathname === "/";

  return (
    <>
      <div className="absolute inset-x-0 top-0 z-50">
        {isHome && topBar}
        <header
          className={cn(
            "inset-x-0 top-0 z-50 transition-colors duration-300",
            sticky
              ? "fixed animate-[slide-down_0.6s_ease] bg-surface shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              : "relative border-b border-white/10 bg-transparent on-dark",
          )}
        >
          <div className="flex items-center justify-between gap-6 px-4 py-2.5 sm:px-[30px]">
            <Logo />

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-[22px] 2xl:gap-[34px] 3xl:gap-[44px]">
                {nav.map((item) => (
                  <li key={item.label} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={isActive(item) ? "page" : undefined}
                      className={cn(
                        "inline-flex items-center gap-1 py-5 text-base font-semibold whitespace-nowrap capitalize transition-colors",
                        isActive(item)
                          ? "text-theme-ink"
                          : sticky
                            ? "text-header hover:text-theme-ink"
                            : "text-white/70 hover:text-theme-ink",
                      )}
                    >
                      {item.label}
                      {item.children && <ChevronDown aria-hidden className="size-3.5" />}
                    </Link>
                    {item.children && (
                      <ul className="dark-island invisible absolute top-[115%] left-0 z-50 min-w-[280px] translate-y-[-10px] rounded-sm border-t-[4px] border-theme bg-ink py-3 opacity-0 shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition-all duration-300 group-focus-within:visible group-focus-within:top-full group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:top-full group-hover:translate-y-0 group-hover:opacity-100">
                        {item.children.map((child) => (
                          <li key={child.href + child.label}>
                            <Link
                              href={child.href}
                              aria-current={matches(child.href) ? "page" : undefined}
                              className={cn(
                                "block px-[25px] py-[11px] text-base leading-snug font-semibold transition-colors hover:bg-white/5 hover:text-theme-ink",
                                matches(child.href) ? "text-theme-ink" : "text-header",
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                <li className="flex items-center">
                  <ThemeToggle className={sticky ? "text-header" : "text-white"} />
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-2 sm:gap-4 2xl:gap-6">
              <ThemeToggle className={cn("xl:hidden", sticky ? "text-header" : "text-white")} />
              <button
                type="button"
                aria-label="Open search"
                onClick={() => setSearchOpen(true)}
                className={cn(
                  "grid size-10 place-items-center rounded-full transition-colors hover:text-theme-ink",
                  sticky ? "text-header" : "text-white",
                )}
              >
                <Search aria-hidden className="size-5" />
              </button>
              <a
                href={site.phoneHref}
                className={cn(
                  "hidden items-center gap-2 font-heading text-base font-semibold whitespace-nowrap 3xl:flex",
                  sticky ? "text-header" : "text-white",
                )}
              >
                <span className="grid size-10 place-items-center rounded-full bg-theme text-on-theme">
                  <Phone aria-hidden className="size-4" />
                </span>
                {site.phone}
              </a>
              <Button href="/contact" className="hidden px-[30px] whitespace-nowrap sm:inline-flex">
                Contact Us
              </Button>
              <button
                type="button"
                aria-label="Open menu"
                aria-haspopup="dialog"
                onClick={() => setMenuOpen(true)}
                className="grid size-11 place-items-center rounded-full bg-theme text-on-theme xl:hidden"
              >
                <Menu aria-hidden className="size-5" />
              </button>
            </div>
          </div>
        </header>
      </div>

      <Offcanvas open={menuOpen} onClose={() => setMenuOpen(false)} nav={nav} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
