import Link from "next/link";
import { ChevronDown, GripVertical, Pencil, Plus, Trash2 } from "lucide-react";

import { db } from "@/lib/db";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import {
  GlassCard,
  PrimaryButton,
  TextAreaField,
  TextField,
  ToggleField,
  SubmitButton,
} from "@/components/admin/ui";
import { deleteFaq, saveFaq, toggleFaqPublished } from "@/server/actions/content";

// FAQ — Pixso layout: question list with expandable answers and
// visibility toggles, "Add a question" panel, FAQ health card.
export default async function AdminFaqPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; open?: string }>;
}) {
  const params = await searchParams;
  const faqs = await db.faq.findMany({ orderBy: { sortOrder: "asc" } });
  const live = faqs.filter((faq) => faq.isPublished).length;
  const lastUpdated = faqs.reduce<Date | null>(
    (latest, faq) => (!latest || faq.updatedAt > latest ? faq.updatedAt : latest),
    null,
  );
  const openId = params.open ?? faqs[0]?.id;

  const editing = params.edit
    ? await db.faq.findUnique({ where: { id: params.edit } })
    : null;

  return (
    <div>
      <AdminTopbar title="FAQ" subtitle="Questions clients ask, shown on the homepage" />

      <div className="mt-6 grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* Question list */}
        <GlassCard>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[var(--admin-text)]">Homepage FAQ</h2>
              <p className="text-sm text-[var(--admin-muted)]">
                {faqs.length} questions · order follows the list
              </p>
            </div>
            <Link
              href="/admin/faq"
              className="flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300"
            >
              <Plus className="h-4 w-4" /> Add question
            </Link>
          </div>

          {faqs.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-[var(--admin-card)] px-5 py-8 text-center text-sm text-[var(--admin-muted)]">
              No questions yet. Add the first one from the panel.
            </p>
          ) : (
            <ul className="mt-5 flex flex-col gap-3">
              {faqs.map((faq) => {
                const open = faq.id === openId;
                return (
                  <li
                    key={faq.id}
                    className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card-solid)] px-5 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <GripVertical className="h-4 w-4 shrink-0 text-[var(--admin-faint)]" />
                      <Link
                        href={`/admin/faq?open=${open ? "" : faq.id}`}
                        className="min-w-0 flex-1 text-sm font-semibold text-[var(--admin-text)]"
                      >
                        {faq.question}
                      </Link>
                      <form action={toggleFaqPublished}>
                        <input type="hidden" name="id" value={faq.id} />
                        <SubmitButton
                          ariaLabel={`Toggle visibility for: ${faq.question}`}
                          className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                            faq.isPublished ? "bg-lime-500" : "bg-[var(--admin-divider)]"
                          }`}
                          pendingMode="dim"
                        >
                          <span
                            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                              faq.isPublished ? "left-[22px]" : "left-0.5"
                            }`}
                          />
                        </SubmitButton>
                      </form>
                      <Link
                        href={`/admin/faq?edit=${faq.id}&open=${faq.id}`}
                        aria-label={`Edit: ${faq.question}`}
                        className="text-[var(--admin-muted)] transition hover:text-[var(--admin-text)]"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <form action={deleteFaq} data-confirm="Delete this FAQ? This cannot be undone.">
                        <input type="hidden" name="id" value={faq.id} />
                        <SubmitButton
                          ariaLabel={`Delete: ${faq.question}`}
                          className="text-red-500 transition hover:text-red-600"
                          pendingMode="icon"
                        >
                          <Trash2 className="h-4 w-4" />
                        </SubmitButton>
                      </form>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--admin-faint)] transition ${
                          open ? "" : "-rotate-90"
                        }`}
                      />
                    </div>
                    {open ? (
                      <p className="mt-3 pl-7 text-sm leading-relaxed text-[var(--admin-muted)]">
                        {faq.answer}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </GlassCard>

        <div className="flex flex-col gap-4">
          {/* Add / edit panel */}
          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">
              {editing ? "Edit question" : "Add a question"}
            </h2>
            <form action={saveFaq} className="mt-4 flex flex-col gap-4">
              {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
              <TextField
                label="Question"
                name="question"
                required
                defaultValue={editing?.question}
                placeholder="What is your payment process?"
              />
              <TextAreaField
                label="Answer"
                name="answer"
                rows={4}
                defaultValue={editing?.answer}
                placeholder="Write a short, clear answer…"
              />
              <TextField
                label="Category (optional)"
                name="category"
                defaultValue={editing?.category}
                placeholder="General"
              />
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--admin-text)]">
                  Show on homepage
                </span>
                <ToggleField
                  label=""
                  name="isPublished"
                  defaultChecked={editing?.isPublished ?? true}
                />
              </div>
              <div className="flex items-center gap-2">
                <PrimaryButton>
                  <Plus className="h-4 w-4" />
                  {editing ? "Save changes" : "Add question"}
                </PrimaryButton>
                {editing ? (
                  <Link
                    href="/admin/faq"
                    className="rounded-full px-4 py-2 text-sm font-medium text-[var(--admin-muted)] transition hover:bg-[var(--admin-hover)]"
                  >
                    Cancel
                  </Link>
                ) : null}
              </div>
            </form>
          </GlassCard>

          {/* FAQ health */}
          <GlassCard>
            <h2 className="text-base font-bold text-[var(--admin-text)]">FAQ health</h2>
            <dl className="mt-4 divide-y divide-[var(--admin-divider)] text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--admin-muted)]">Questions live</dt>
                <dd className="font-bold text-[var(--admin-text)]">{live}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--admin-muted)]">With schema markup</dt>
                <dd>
                  <span className="rounded-full bg-lime-100 px-2.5 py-1 text-[11px] font-semibold text-lime-800">
                    Yes
                  </span>
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--admin-muted)]">Support claim</dt>
                <dd>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                    Check 24/7 wording
                  </span>
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--admin-muted)]">Last updated</dt>
                <dd className="font-medium text-[var(--admin-text)]">
                  {lastUpdated
                    ? lastUpdated.toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : "—"}
                </dd>
              </div>
            </dl>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
