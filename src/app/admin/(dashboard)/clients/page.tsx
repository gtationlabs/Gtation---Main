import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus, Trash2, Upload } from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { ImageField } from "@/components/admin/ImageField";
import { getMediaPickerData } from "@/server/queries/media-picker";
import {
  GlassCard,
  PrimaryButton,
  TextField,
  ToggleField,
  SubmitButton,
} from "@/components/admin/ui";
import {
  deleteClient,
  saveClient,
  toggleClientVisible,
} from "@/server/actions/content";

// Clients — Pixso layout: brand cards with text-logo warning pill,
// "Show on homepage" toggle and logo upload action.
export default async function AdminClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; new?: string }>;
}) {
  const params = await searchParams;
  const clients = await db.client.findMany({ orderBy: { sortOrder: "asc" } });
  const textLogos = clients.filter((client) => !client.logo).length;

  const editing = params.edit
    ? await db.client.findUnique({ where: { id: params.edit } })
    : null;
  const showForm = Boolean(editing || params.new);
  const picker = showForm
    ? await getMediaPickerData()
    : { items: [], configured: false };

  return (
    <div>
      <AdminTopbar
        title="Clients"
        subtitle="Brand logos shown in the homepage client strip"
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--admin-muted)]">
          {clients.length} brands
          {textLogos > 0
            ? ` · ${textLogos} ${textLogos === 1 ? "logo is" : "logos are"} currently text only`
            : " · All logos uploaded"}
        </p>
        <Link
          href="/admin/clients?new=1"
          className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
        >
          <Plus className="h-4 w-4" /> Add client
        </Link>
      </div>

      {showForm ? (
        <GlassCard className="mt-4">
          <h2 className="text-lg font-bold text-[var(--admin-text)]">
            {editing ? `Edit — ${editing.name}` : "Add a client"}
          </h2>
          <form action={saveClient} className="mt-5 grid gap-4 md:grid-cols-2">
            {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
            <TextField
              label="Brand name"
              name="name"
              required
              defaultValue={editing?.name}
              placeholder="Fabriklo"
            />
            <ImageField
              label="Logo (leave empty for text logo)"
              name="logo"
              defaultValue={editing?.logo}
              folder="logos"
              media={picker.items}
              configured={picker.configured}
              placeholder="/images/clients/fabriklo.svg"
            />
            <TextField
              label="Website"
              name="website"
              defaultValue={editing?.website}
              placeholder="https://client-website.com"
            />
            <div className="flex items-end pb-1">
              <ToggleField
                label="Show on homepage"
                name="isVisible"
                defaultChecked={editing?.isVisible ?? true}
              />
            </div>
            <div className="flex items-center gap-2 md:col-span-2">
              <PrimaryButton>{editing ? "Save changes" : "Add client"}</PrimaryButton>
              <Link
                href="/admin/clients"
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </GlassCard>
      ) : null}

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {clients.map((client) => (
          <article
            key={client.id}
            className="flex flex-col items-center rounded-[24px] border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 text-center shadow-sm backdrop-blur-2xl"
          >
            {client.logo ? (
              <span className="relative flex h-12 w-full items-center justify-center">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={160}
                  height={48}
                  className="max-h-12 w-auto object-contain"
                  unoptimized={client.logo.startsWith("http")}
                />
              </span>
            ) : (
              <>
                <h2 className="flex h-12 items-center text-lg font-extrabold text-[var(--admin-text)]">
                  {client.name}
                </h2>
                <span className="mt-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  Text logo — upload real logo
                </span>
              </>
            )}

            <div className="mt-5 flex w-full items-center justify-between">
              <span className="text-sm font-medium text-[var(--admin-text)]">
                Show on homepage
              </span>
              <span className="flex items-center gap-1.5">
                <form action={toggleClientVisible}>
                  <input type="hidden" name="id" value={client.id} />
                  <SubmitButton
                    ariaLabel={`Toggle homepage visibility for ${client.name}`}
                    className={`relative h-6 w-11 rounded-full transition ${
                      client.isVisible ? "bg-lime-500" : "bg-[var(--admin-divider)]"
                    }`}
                    pendingMode="dim"
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                        client.isVisible ? "left-[22px]" : "left-0.5"
                      }`}
                    />
                  </SubmitButton>
                </form>
                <Link
                  href={`/admin/clients?edit=${client.id}`}
                  aria-label={`Edit ${client.name} / upload logo`}
                  className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-1.5 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                >
                  <Upload className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/admin/clients?edit=${client.id}`}
                  aria-label={`Edit ${client.name}`}
                  className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-1.5 text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
                <form action={deleteClient} data-confirm="Delete this client? This cannot be undone.">
                  <input type="hidden" name="id" value={client.id} />
                  <SubmitButton
                    ariaLabel={`Delete ${client.name}`}
                    className="rounded-full border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] p-1.5 text-red-500 transition hover:bg-red-50"
                    pendingMode="icon"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </SubmitButton>
                </form>
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
