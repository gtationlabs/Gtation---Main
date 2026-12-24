import Link from "next/link";
import { AlertTriangle, Check, Eye, Pencil, Plus, Trash2 } from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import {
  GlassCard,
  PrimaryButton,
  StatusPill,
  TextAreaField,
  TextField,
  ToggleField,
  SubmitButton,
} from "@/components/admin/ui";
import {
  deletePackage,
  savePackage,
  togglePackagePopular,
} from "@/server/actions/content";

// Packages — Pixso layout: missing-price warning banner, pricing
// cards with feature lists, popular toggle and edit actions.
// Feature items are { label, included } objects (seeded from
// src/content/pricing.ts); plain strings from the edit form are
// normalised to included items.
type FeatureItem = { label: string; included: boolean };
type PackageFeatures = { description?: string; items?: unknown[] };

function readFeatures(value: unknown): { description: string; items: FeatureItem[] } {
  const normalise = (items: unknown[]): FeatureItem[] =>
    items.flatMap((item) => {
      if (typeof item === "string" && item.trim()) {
        return [{ label: item.trim(), included: true }];
      }
      if (item && typeof item === "object") {
        const record = item as { label?: unknown; included?: unknown };
        if (typeof record.label === "string" && record.label.trim()) {
          return [{ label: record.label.trim(), included: record.included !== false }];
        }
      }
      return [];
    });
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const record = value as PackageFeatures;
    return {
      description: record.description ?? "",
      items: normalise(Array.isArray(record.items) ? record.items : []),
    };
  }
  if (Array.isArray(value)) {
    return { description: "", items: normalise(value) };
  }
  return { description: "", items: [] };
}

export default async function AdminPackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; new?: string }>;
}) {
  const params = await searchParams;
  const packages = await db.package.findMany({ orderBy: { sortOrder: "asc" } });
  const missingPrice = packages.filter((pkg) => pkg.price == null);

  const editing = params.edit
    ? await db.package.findUnique({ where: { id: params.edit } })
    : null;
  const editingFeatures = editing ? readFeatures(editing.features) : null;
  const showForm = Boolean(editing || params.new);

  return (
    <div>
      <AdminTopbar
        title="Packages"
        subtitle="Monthly marketing packages shown on the pricing page"
      />

      {missingPrice.length > 0 ? (
        <p className="mt-6 flex items-center gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-100/80 px-5 py-3.5 text-sm text-amber-900 backdrop-blur-xl dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
          <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
          <span>
            <strong>
              {missingPrice.map((pkg) => pkg.name).join(" and ")} prices are missing
            </strong>{" "}
            on the live site — visitors only see “/month”. Add the amounts here.
          </span>
        </p>
      ) : null}

      <div className="mt-6 flex justify-end">
        <Link
          href="/admin/packages?new=1"
          className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
        >
          <Plus className="h-4 w-4" /> Add package
        </Link>
      </div>

      {showForm ? (
        <GlassCard className="mt-4">
          <h2 className="text-lg font-bold text-[var(--admin-text)]">
            {editing ? `Edit — ${editing.name}` : "Add a new package"}
          </h2>
          <form action={savePackage} className="mt-5 grid gap-4 md:grid-cols-2">
            {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
            <TextField
              label="Package name"
              name="name"
              required
              defaultValue={editing?.name}
              placeholder="Elite Package"
            />
            <TextField
              label="Price (BDT, leave empty if not decided)"
              name="price"
              defaultValue={editing?.price?.toString()}
              placeholder="20000"
            />
            <TextField
              label="Period"
              name="period"
              defaultValue={editing?.period ?? "month"}
              placeholder="month"
            />
            <TextField
              label="Short description"
              name="description"
              defaultValue={editingFeatures?.description}
              placeholder="A strong monthly social media presence…"
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="Features (one per line)"
                name="features"
                rows={6}
                defaultValue={editingFeatures?.items.map((i) => i.label).join("\n")}
                placeholder={"8 static post designs\n4 reels\n1 motion ad video"}
              />
            </div>
            <div className="flex flex-wrap items-center gap-6 md:col-span-2">
              <ToggleField
                label="Mark as popular"
                name="isPopular"
                defaultChecked={editing?.isPopular ?? false}
              />
              <ToggleField
                label="Published"
                name="isPublished"
                defaultChecked={editing?.isPublished ?? true}
              />
            </div>
            <div className="flex items-center gap-2 md:col-span-2">
              <PrimaryButton>{editing ? "Save changes" : "Add package"}</PrimaryButton>
              <Link
                href="/admin/packages"
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </GlassCard>
      ) : null}

      <div className="mt-4 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        {packages.map((pkg) => {
          const features = readFeatures(pkg.features);
          return (
            <article
              key={pkg.id}
              className="rounded-[24px] border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-sm backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[var(--admin-text)]">{pkg.name}</h2>
                  {features.description ? (
                    <p className="mt-1 text-sm text-[var(--admin-muted)]">
                      {features.description}
                    </p>
                  ) : null}
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  {pkg.isPopular ? (
                    <span className="rounded-full bg-lime-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-lime-800">
                      Popular
                    </span>
                  ) : null}
                  <StatusPill published={pkg.isPublished} />
                </div>
              </div>

              {pkg.price == null ? (
                <p className="mt-5 flex items-center gap-2 rounded-2xl border border-amber-300/60 bg-amber-100/70 px-4 py-3 text-sm font-semibold text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
                  <AlertTriangle className="h-4 w-4" /> Price missing — add amount
                </p>
              ) : (
                <p className="mt-5 text-[var(--admin-text)]">
                  <span className="text-sm font-semibold">{pkg.currency}</span>{" "}
                  <span className="text-4xl font-extrabold">
                    {pkg.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm text-[var(--admin-muted)]">
                    /{pkg.period ?? "month"}
                  </span>
                </p>
              )}

              <ul className="mt-5 divide-y divide-[var(--admin-divider)]">
                {features.items.map((item) => (
                  <li
                    key={item.label}
                    className={`flex items-center gap-2.5 py-2.5 text-sm ${
                      item.included
                        ? "text-[var(--admin-text)]"
                        : "text-[var(--admin-faint)] line-through"
                    }`}
                  >
                    <Check
                      className={`h-4 w-4 shrink-0 ${
                        item.included ? "text-lime-600" : "text-[var(--admin-faint)]"
                      }`}
                    />
                    {item.label}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--admin-text)]">
                  Mark as popular
                </span>
                <form action={togglePackagePopular}>
                  <input type="hidden" name="id" value={pkg.id} />
                  <SubmitButton
                    ariaLabel={`Toggle popular for ${pkg.name}`}
                    className={`relative h-6 w-11 rounded-full transition ${
                      pkg.isPopular ? "bg-lime-500" : "bg-[var(--admin-divider)]"
                    }`}
                    pendingMode="dim"
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                        pkg.isPopular ? "left-[22px]" : "left-0.5"
                      }`}
                    />
                  </SubmitButton>
                </form>
              </div>

              <div className="mt-5 flex items-center gap-1.5">
                <Link
                  href={`/admin/packages?edit=${pkg.id}`}
                  className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit package
                </Link>
                <Link
                  href="/pricing"
                  target="_blank"
                  aria-label="View pricing page"
                  className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                >
                  <Eye className="h-4 w-4" />
                </Link>
                <form action={deletePackage} data-confirm="Delete this package? This cannot be undone.">
                  <input type="hidden" name="id" value={pkg.id} />
                  <SubmitButton
                    ariaLabel={`Delete ${pkg.name}`}
                    className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-red-500 transition hover:bg-red-50"
                    pendingMode="icon"
                  >
                    <Trash2 className="h-4 w-4" />
                  </SubmitButton>
                </form>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-[var(--admin-faint)]">
        Website, SEO and content packages are quoted individually — shown as a note
        under the packages.
      </p>
    </div>
  );
}
