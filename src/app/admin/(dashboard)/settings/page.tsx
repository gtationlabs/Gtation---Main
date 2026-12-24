import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Eye, Link2, Send } from "lucide-react";

import { db } from "@/lib/db";
import { requireRole } from "@/lib/permissions";
import { site } from "@/content/site";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { GlassCard, PrimaryButton, StatusPill, TextField } from "@/components/admin/ui";
import { saveSiteSettings } from "@/server/actions/system";

// Settings — Pixso layout. Values come from the SiteSetting row
// (seeded from src/content/site.ts) and save back to it; the
// public site reads them in Phase 10.
type SiteValue = {
  name?: string;
  tagline?: string;
  email?: string;
  phone?: string;
  phone2?: string;
  address?: string;
  hours?: string;
  socials?: { network: string; label: string; href: string }[];
};

const SOCIAL_FIELDS = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "threads", label: "Threads" },
  { key: "x", label: "X (Twitter)" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "pinterest", label: "Pinterest" },
] as const;

export default async function AdminSettingsPage() {
  await requireRole("ADMIN");
  const row = await db.siteSetting.findUnique({ where: { key: "site" } });
  const value = (row?.value ?? {}) as SiteValue;
  const socialHref = (network: string) =>
    value.socials?.find((social) => social.network === network)?.href ??
    site.socials.find((social) => social.network === network)?.href ??
    "";
  const hours = value.hours ?? site.hours;
  const hoursLookWrong = hours.includes("Mon") || hours.includes("[");

  return (
    <div>
      <AdminTopbar
        title="Settings"
        subtitle="Site identity, contact, social links and publishing"
      />

      <form action={saveSiteSettings} className="mt-6 grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid gap-4">
          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">Site identity</h2>
            <div className="mt-4 grid items-start gap-5 sm:grid-cols-2">
              <div>
                <div className="flex h-28 items-center justify-center rounded-2xl bg-[#0b2e2a] px-6">
                  <Image
                    src="/brand/gtation-logo-white.svg"
                    alt="GTATION logo"
                    width={200}
                    height={56}
                    className="h-12 w-auto"
                  />
                </div>
                <Link
                  href="/admin/media?folder=logos"
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-2 text-sm font-medium text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)]"
                >
                  Upload logo in Media Library
                </Link>
              </div>
              <div className="grid gap-4">
                <TextField
                  label="Site name"
                  name="name"
                  defaultValue={value.name ?? site.name}
                  required
                />
                <TextField
                  label="Tagline"
                  name="tagline"
                  defaultValue={value.tagline ?? site.tagline}
                />
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">
              Contact information
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <TextField
                label="Address"
                name="address"
                defaultValue={value.address ?? site.address}
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                defaultValue={value.email ?? site.email}
                required
              />
              <TextField
                label="Phone / WhatsApp"
                name="phone"
                defaultValue={value.phone ?? site.phone}
              />
              <TextField
                label="Second phone"
                name="phone2"
                defaultValue={value.phone2 ?? site.phone2}
              />
              <TextField label="Office hours" name="hours" defaultValue={hours} />
            </div>
            {hoursLookWrong ? (
              <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Top bar still shows <strong>Mon–Fri</strong> — the office runs{" "}
                  <strong>Sat–Thu, 9:00 AM – 6:00 PM</strong>. Fix the hours above
                  and save.
                </span>
              </p>
            ) : null}
          </GlassCard>

          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">Appearance</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-lime-500 bg-[var(--admin-card)] px-4 py-3.5">
                <p className="text-sm font-bold text-[var(--admin-text)]">Light</p>
                <p className="text-xs text-[var(--admin-muted)]">
                  Primary theme · default for everyone
                </p>
              </div>
              <div className="rounded-2xl bg-[#0b2e2a] px-4 py-3.5">
                <p className="text-sm font-bold text-white">Dark</p>
                <p className="text-xs text-white/70">Available via the topbar toggle</p>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="grid gap-4">
          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">Social links</h2>
            <div className="mt-4 grid gap-4">
              {SOCIAL_FIELDS.map((field) => (
                <label key={field.key} className="block">
                  <span className="flex items-center gap-1.5 text-sm font-medium text-[var(--admin-text)]">
                    <Link2 className="h-3.5 w-3.5 text-[var(--admin-faint)]" />
                    {field.label}
                  </span>
                  <input
                    name={field.key}
                    defaultValue={socialHref(field.key)}
                    placeholder="https://…"
                    className="mt-1.5 w-full rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-3.5 py-2.5 text-sm text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)] focus:border-lime-500"
                  />
                </label>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">Publishing</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span>
                  <span className="block font-semibold text-[var(--admin-text)]">
                    Preview URL
                  </span>
                  <span className="block text-xs text-[var(--admin-faint)]">
                    gtation-main30.vercel.app
                  </span>
                </span>
                <StatusPill tone="amber">Live preview</StatusPill>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>
                  <span className="block font-semibold text-[var(--admin-text)]">
                    Real domain
                  </span>
                  <span className="block text-xs text-[var(--admin-faint)]">
                    gtation.com
                  </span>
                </span>
                <StatusPill tone="red">Pending</StatusPill>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>
                  <span className="block font-semibold text-[var(--admin-text)]">
                    SSL certificate
                  </span>
                  <span className="block text-xs text-[var(--admin-faint)]">
                    HTTPS everywhere
                  </span>
                </span>
                <StatusPill tone="green">Active</StatusPill>
              </div>
            </dl>
            <div className="mt-5 flex items-center gap-2">
              <PrimaryButton>
                <Send className="h-4 w-4" /> Save settings
              </PrimaryButton>
              <Link
                href="/"
                target="_blank"
                className="flex items-center gap-2 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-2 text-sm font-medium text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)]"
              >
                <Eye className="h-4 w-4" /> View website
              </Link>
            </div>
            <p className="mt-3 text-xs text-[var(--admin-faint)]">
              Settings save to the database now; the public website starts
              reading them in Phase 10.
            </p>
          </GlassCard>
        </div>
      </form>
    </div>
  );
}
