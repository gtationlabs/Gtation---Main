import type { ReactNode } from "react";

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
      className={`rounded-[24px] border border-white/70 bg-white/65 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 ${className}`}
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
              : "bg-white/60 font-medium text-emerald-950/60 backdrop-blur-xl hover:bg-white dark:bg-white/10 dark:text-white/60"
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

export function GhostButton({
  children,
  type = "submit",
}: {
  children: ReactNode;
  type?: "submit" | "button";
}) {
  return (
    <button
      type={type}
      className="flex items-center gap-1.5 rounded-full border border-emerald-950/10 bg-white px-4 py-2 text-sm font-medium text-emerald-950 transition hover:bg-lime-50 dark:border-white/10 dark:bg-white/10 dark:text-white"
    >
      {children}
    </button>
  );
}

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-emerald-950/10 bg-white px-4 py-2.5 text-sm font-normal text-emerald-950 outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-400/30 dark:border-white/10 dark:bg-white/10 dark:text-white";

export function TextField({
  label,
  name,
  defaultValue,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-semibold text-emerald-950 dark:text-white">
      {label}
      <input
        name={name}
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
    <label className="block text-sm font-semibold text-emerald-950 dark:text-white">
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
    <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-emerald-950 dark:text-white">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="peer sr-only"
      />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-emerald-950/15 transition peer-checked:bg-lime-500 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
      {label}
    </label>
  );
}

export function StatusPill({ published }: { published: boolean }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        published
          ? "bg-lime-100 text-lime-800"
          : "bg-amber-100 text-amber-800"
      }`}
    >
      {published ? "Published" : "Draft"}
    </span>
  );
}
