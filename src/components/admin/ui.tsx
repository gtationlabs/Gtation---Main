import type { ReactNode } from "react";
import Link from "next/link";

/**
 * Shared admin UI primitives — one place for the glass card, filter
 * tabs, form fields and buttons so every screen looks identical.
 */

export function GlassCard({
  children,
 className = "",
}: {
  children: ReactNode;
 className?: string;
}) {
  return (
    <section
 className={`rounded-[24px] border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-sm backdrop-blur-2xl ${className}`}
    >
      {children}
    </section>
  );
}

export function FilterTabs({
  tabs,
  active,
  hrefFor,
}: {
  tabs: readonly { key: string; label: string }[];
  active: string;
  hrefFor: (key: string) => string;
}) {
  return (
 <div className="flex flex-wrap gap-1">
      {tabs.map((tab) => (
        <a
          key={tab.key}
          href={hrefFor(tab.key)}
 className={`rounded-full px-3.5 py-1.5 text-sm transition ${
            active === tab.key
              ? "bg-[#0b2e2a] font-semibold text-white"
              : "bg-[var(--admin-chip)] font-medium text-[var(--admin-muted)] backdrop-blur-xl hover:bg-[var(--admin-hover)]  text-[var(--admin-muted)]"
          }`}
        >
          {tab.label}
        </a>
      ))}
    </div>
  );
}

export function PrimaryButton({
  children,
  type = "submit",
}: {
  children: ReactNode;
  type?: "submit" | "button";
}) {
  return (
    <button
      type={type}
 className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
    >
      {children}
    </button>
  );
}

const ghostButtonClass =
  "flex items-center gap-1.5 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-2 text-sm font-medium text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)]";

export function GhostButton({
  children,
  type = "submit",
  href,
}: {
  children: ReactNode;
  type?: "submit" | "button";
  href?: string;
}) {
  if (href) {
    return (
      <Link href={href} className={ghostButtonClass}>
        {children}
      </Link>
    );
  }
  return (
    <button
      type={type}
 className="flex items-center gap-1.5 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-2 text-sm font-medium text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)] text-[var(--admin-text)]"
    >
      {children}
    </button>
  );
}

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-2.5 text-sm font-normal text-[var(--admin-text)] outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-400/30  text-[var(--admin-text)]";

export function TextField({
  label,
  name,
  defaultValue,
  placeholder,
  required,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
 <label className="block text-sm font-semibold text-[var(--admin-text)]">
      {label}
      <input
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        required={required}
 className={fieldClass}
      />
    </label>
  );
}

export function TextAreaField({
  label,
  name,
  defaultValue,
  placeholder,
  rows = 3,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
  rows?: number;
}) {
  return (
 <label className="block text-sm font-semibold text-[var(--admin-text)]">
      {label}
      <textarea
        name={name}
        rows={rows}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
 className={fieldClass}
      />
    </label>
  );
}

export function ToggleField({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
 <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[var(--admin-text)]">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
 className="peer sr-only"
      />
 <span className="relative h-6 w-11 shrink-0 rounded-full bg-[var(--admin-divider)] transition peer-checked:bg-lime-500 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
      {label}
    </label>
  );
}

const pillTones = {
  green: "bg-lime-100 text-lime-800",
  amber: "bg-amber-100 text-amber-800",
  red: "bg-red-100 text-red-800",
} as const;

export function StatusPill({
  published,
  tone,
  children,
}: {
  published?: boolean;
  tone?: keyof typeof pillTones;
  children?: ReactNode;
}) {
  const resolvedTone = tone ?? (published ? "green" : "amber");
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${pillTones[resolvedTone]}`}
    >
      {children ?? (published ? "Published" : "Draft")}
    </span>
  );
}
