import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  GripVertical,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { ImageField } from "@/components/admin/ImageField";
import { getMediaPickerData } from "@/server/queries/media-picker";
import {
  FilterTabs,
  GhostButton,
  GlassCard,
  PrimaryButton,
  StatusPill,
  TextAreaField,
  TextField,
  ToggleField,
  SubmitButton,
} from "@/components/admin/ui";
import {
  deleteService,
  moveService,
  saveService,
  toggleServiceFeatured,
} from "@/server/actions/content";

// Services — Pixso layout: filter tabs, reorder + add actions,
// table with status, featured toggle and row actions.
// Edit/add form opens via ?edit=<id> or ?new=1.
const FILTERS = [
  { key: "ALL", label: "All services" },
  { key: "FEATURED", label: "Featured" },
  { key: "DRAFT", label: "Draft" },
] as const;

export default async function AdminServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; edit?: string; new?: string }>;
}) {
  const params = await searchParams;
  const filter = FILTERS.some((f) => f.key === params.filter)
    ? params.filter!
    : "ALL";

  const services = await db.service.findMany({
    where:
      filter === "FEATURED"
        ? { isFeatured: true }
        : filter === "DRAFT"
          ? { isPublished: false }
          : undefined,
    orderBy: { sortOrder: "asc" },
  });
  const total = await db.service.count();
  const editing = params.edit
    ? await db.service.findUnique({ where: { id: params.edit } })
    : null;
  const showForm = Boolean(editing || params.new);
  const picker = showForm
    ? await getMediaPickerData()
    : { items: [], configured: false };

  return (
    <div>
      <AdminTopbar
        title="Services"
        subtitle={`The ${total} services shown on the website and in the menu`}
      />

 <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <FilterTabs
          tabs={FILTERS.map((f) =>
            f.key === "ALL" ? { ...f, label: `All services · ${total}` } : f,
          )}
          active={filter}
          hrefFor={(key) =>
            key === "ALL" ? "/admin/services" : `/admin/services?filter=${key}`
          }
        />
 <div className="flex items-center gap-2">
          <Link
            href="/admin/services"
 className="flex items-center gap-1.5 rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-2 text-sm font-medium text-[var(--admin-text)] transition hover:bg-[var(--admin-hover)] text-[var(--admin-text)]"
          >
 <RotateCcw className="h-4 w-4" /> Reorder
          </Link>
          <Link
            href="/admin/services?new=1"
 className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
          >
 <Plus className="h-4 w-4" /> Add service
          </Link>
        </div>
      </div>

      {showForm ? (
 <GlassCard className="mt-4">
 <h2 className="text-lg font-bold text-[var(--admin-text)]">
            {editing ? `Edit — ${editing.title}` : "Add a new service"}
          </h2>
 <form action={saveService} className="mt-5 grid gap-4 md:grid-cols-2">
            {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
            <TextField
              label="Title"
              name="title"
              required
              defaultValue={editing?.title}
              placeholder="Website Development"
            />
            <TextField
              label="Slug (URL)"
              name="slug"
              defaultValue={editing?.slug}
              placeholder="website-development"
            />
            <TextField
              label="Short description"
              name="shortDescription"
              defaultValue={editing?.shortDescription}
              placeholder="WordPress, e-commerce, React & Next.js sites"
            />
            <TextField
              label="Icon name (Lucide)"
              name="icon"
              defaultValue={editing?.icon}
              placeholder="monitor"
            />
 <div className="md:col-span-2">
              <ImageField
                label="Service image"
                name="image"
                defaultValue={editing?.image}
                folder="services"
                media={picker.items}
                configured={picker.configured}
                placeholder="/images/services/cover.jpg"
              />
            </div>
 <div className="md:col-span-2">
              <TextAreaField
                label="Description"
                name="description"
                rows={4}
                defaultValue={editing?.description}
                placeholder="What this service includes…"
              />
            </div>
 <div className="flex flex-wrap items-center gap-6 md:col-span-2">
              <ToggleField
                label="Featured on homepage"
                name="isFeatured"
                defaultChecked={editing?.isFeatured ?? false}
              />
              <ToggleField
                label="Published"
                name="isPublished"
                defaultChecked={editing?.isPublished ?? true}
              />
            </div>
 <div className="flex items-center gap-2 md:col-span-2">
              <PrimaryButton>{editing ? "Save changes" : "Add service"}</PrimaryButton>
              <Link
                href="/admin/services"
 className="rounded-full px-4 py-2 text-sm font-medium text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)] text-[var(--admin-muted)]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </GlassCard>
      ) : null}

 <GlassCard className="mt-4">
 <div className="grid grid-cols-[minmax(0,3fr)_auto_auto_auto] items-center gap-4 px-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--admin-faint)]">
          <span>Service</span>
          <span>Status</span>
          <span>Featured</span>
          <span>Actions</span>
        </div>
        {services.length === 0 ? (
 <p className="mt-6 rounded-2xl bg-[var(--admin-card)] px-5 py-8 text-center text-sm text-[var(--admin-faint)] text-[var(--admin-faint)]">
            No services here yet.
          </p>
        ) : (
 <ul className="mt-2 divide-y divide-[var(--admin-divider)]">
            {services.map((service, index) => (
              <li
                key={service.id}
 className="grid grid-cols-[minmax(0,3fr)_auto_auto_auto] items-center gap-4 px-2 py-3.5"
              >
 <span className="flex min-w-0 items-center gap-3">
 <GripVertical className="h-4 w-4 shrink-0 text-[var(--admin-faint)]" />
 <span className="min-w-0">
 <span className="block truncate text-sm font-semibold text-[var(--admin-text)]">
                      {service.title}
                    </span>
 <span className="block truncate text-xs text-[var(--admin-faint)]">
                      {service.shortDescription ?? service.slug}
                    </span>
                  </span>
                </span>
                <StatusPill published={service.isPublished} />
                <form action={toggleServiceFeatured}>
                  <input type="hidden" name="id" value={service.id} />
                  <SubmitButton
                    ariaLabel={`Toggle featured for ${service.title}`}
 className={`relative h-6 w-11 rounded-full transition ${
                      service.isFeatured ? "bg-lime-500" : "bg-[var(--admin-divider)] dark:bg-[var(--admin-active)]"
                    }`}
                    pendingMode="dim"
                  >
                    <span
 className={`absolute top-0.5 h-5 w-5 rounded-full bg-[var(--admin-card-solid)] shadow transition-all ${
                        service.isFeatured ? "left-[22px]" : "left-0.5"
                      }`}
                    />
                  </SubmitButton>
                </form>
 <span className="flex items-center gap-1">
                  <form action={moveService}>
                    <input type="hidden" name="id" value={service.id} />
                    <input type="hidden" name="direction" value="up" />
                    <SubmitButton
                      disabled={index === 0}
                      ariaLabel={`Move ${service.title} up`}
 className="rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)] disabled:opacity-30 text-[var(--admin-muted)]"
                      pendingMode="icon"
                    >
 <ArrowUp className="h-4 w-4" />
                    </SubmitButton>
                  </form>
                  <form action={moveService}>
                    <input type="hidden" name="id" value={service.id} />
                    <input type="hidden" name="direction" value="down" />
                    <SubmitButton
                      disabled={index === services.length - 1}
                      ariaLabel={`Move ${service.title} down`}
 className="rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)] disabled:opacity-30 text-[var(--admin-muted)]"
                      pendingMode="icon"
                    >
 <ArrowDown className="h-4 w-4" />
                    </SubmitButton>
                  </form>
                  <Link
                    href={`/services/${service.slug}`}
                    target="_blank"
                    aria-label={`View ${service.title} on the website`}
 className="rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)] text-[var(--admin-muted)]"
                  >
 <Eye className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/admin/services?edit=${service.id}`}
                    aria-label={`Edit ${service.title}`}
 className="rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)] text-[var(--admin-muted)]"
                  >
 <Pencil className="h-4 w-4" />
                  </Link>
                  <form action={deleteService} data-confirm="Delete this service? This cannot be undone.">
                    <input type="hidden" name="id" value={service.id} />
                    <SubmitButton
                      ariaLabel={`Delete ${service.title}`}
 className="rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-2 text-red-500 transition hover:bg-red-50 "
                      pendingMode="icon"
                    >
 <Trash2 className="h-4 w-4" />
                    </SubmitButton>
                  </form>
                </span>
              </li>
            ))}
          </ul>
        )}
 <p className="mt-4 text-xs text-[var(--admin-faint)]">
          Featured services appear first on the homepage · Use the arrows to change order
        </p>
      </GlassCard>
    </div>
  );
}
