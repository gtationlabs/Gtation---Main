"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Clock, Mail, MapPin, Phone, X } from "lucide-react";
import type { NavItem } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { useModalDialog } from "@/hooks/useModalDialog";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Offcanvas({
  open,
  onClose,
  nav,
}: {
  open: boolean;
  onClose: () => void;
  nav: NavItem[];
}) {
  const ref = useModalDialog(open);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={cn(
        "fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(450px,100%)] max-w-none bg-transparent p-0",
        "translate-x-full transition-[translate,display,overlay] transition-discrete duration-500 ease-out open:translate-x-0 starting:open:translate-x-full",
        "backdrop:bg-black/70 backdrop:transition-opacity backdrop:duration-500",
      )}
    >
      <div className="flex h-full flex-col overflow-y-auto bg-surface px-[30px] py-10 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-11 place-items-center rounded-full bg-theme text-on-theme transition hover:bg-ink hover:text-white"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-10 xl:hidden">
          <ul className="divide-y divide-line-light border-y border-line-light">
            {nav.map((item) => {
              const isOpen = expanded === item.label;
              const panelId = `offcanvas-sub-${item.label.replace(/\s+/g, "-").toLowerCase()}`;
              return (
                <li key={item.label}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className="block py-3.5 font-heading text-base font-semibold text-header hover:text-theme-strong"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label}`}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                        className="grid size-9 place-items-center rounded-full bg-bg text-header"
                      >
                        <ChevronDown
                          aria-hidden
                          className={cn("size-4 transition-transform", isOpen && "rotate-180")}
                        />
                      </button>
                    )}
                  </div>
                  {item.children && (
                    <ul id={panelId} hidden={!isOpen} className="pb-3 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link
                            href={child.href}
                            className="block py-1.5 text-[15px] text-text hover:text-theme-strong"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8 flex items-center justify-between rounded-sm bg-bg px-5 py-3">
          <span className="font-heading font-semibold text-header">Dark mode</span>
          <ThemeToggle className="text-header" />
        </div>

        <div className="mt-10">
          <h2 className="text-xl">Contact Info</h2>
          <ul className="mt-5 space-y-4">
            <li className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-bg text-theme-ink">
                <MapPin aria-hidden className="size-4" />
              </span>
              <span className="pt-1.5">{site.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-bg text-theme-ink">
                <Mail aria-hidden className="size-4" />
              </span>
              <a href={`mailto:${site.email}`} className="hover:text-theme-strong">
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-bg text-theme-ink">
                <Clock aria-hidden className="size-4" />
              </span>
              {site.hours}
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-bg text-theme-ink">
                <Phone aria-hidden className="size-4" />
              </span>
              <span className="flex flex-col">
                <a href={site.phoneHref} className="hover:text-theme-strong">
                  {site.phone}
                </a>
                <a href={site.phone2Href} className="hover:text-theme-strong">
                  {site.phone2}
                </a>
              </span>
            </li>
          </ul>
          <Button href="/contact" className="mt-8 w-full">
            Contact Us
          </Button>
          <ul className="mt-8 flex gap-3">
            {site.socials.map((s) => (
              <li key={s.network}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full bg-bg text-header transition hover:bg-theme hover:text-on-theme"
                >
                  <SocialIcon network={s.network} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  );
}
