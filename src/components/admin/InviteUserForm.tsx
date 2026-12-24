"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, KeyRound, LoaderCircle, Send } from "lucide-react";

import { inviteUser, type InviteResult } from "@/server/actions/system";

// Invite form (Pixso right panel). The temporary password is shown
// once, here, for the admin to hand over personally — it is never
// emailed and cannot be recovered later.
export function InviteUserForm() {
  const router = useRouter();
  const [result, setResult] = useState<InviteResult | null>(null);
  const [pending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!result?.ok) return;
    setShowSuccess(true);
    const timer = setTimeout(() => setShowSuccess(false), 1600);
    return () => clearTimeout(timer);
  }, [result]);

  function submit(formData: FormData) {
    setResult(null);
    startTransition(async () => {
      const outcome = await inviteUser(formData);
      setResult(outcome);
      if (outcome.ok) router.refresh();
    });
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-3.5 py-2.5 text-sm text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)] focus:border-lime-500";

  return (
    <form action={submit}>
      <label className="block">
        <span className="text-sm font-medium text-[var(--admin-text)]">Name</span>
        <input name="name" required placeholder="Team member name" className={inputClass} />
      </label>
      <label className="mt-4 block">
        <span className="text-sm font-medium text-[var(--admin-text)]">Email address</span>
        <input
          name="email"
          type="email"
          required
          placeholder="name@gtation.com"
          className={inputClass}
        />
      </label>
      <label className="mt-4 block">
        <span className="text-sm font-medium text-[var(--admin-text)]">Role</span>
        <select name="role" defaultValue="EDITOR" className={inputClass}>
          <option value="EDITOR">Editor — content only</option>
          <option value="ADMIN">Administrator — full access</option>
        </select>
      </label>
      <button
        type="submit"
        disabled={pending}
        className="mt-5 flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-bold text-[#0b2e2a] transition hover:bg-lime-300 disabled:opacity-60"
      >
        {pending ? (
          <>
            <LoaderCircle aria-hidden className="h-4 w-4 animate-spin" />
            Creating account…
          </>
        ) : showSuccess ? (
          <>
            <Check aria-hidden className="h-4 w-4 text-lime-700" />
            Created
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Create account
          </>
        )}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-[var(--admin-muted)]">
        Nobody can sign up publicly — admin access is invite-only. A temporary
        password is generated and shown once; hand it to the person yourself.
      </p>

      {result && !result.ok ? (
        <p className="mt-4 rounded-2xl border border-red-300/60 bg-red-100/80 px-4 py-3 text-sm text-red-900 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200">
          {result.error}
        </p>
      ) : null}
      {result?.ok ? (
        <div className="mt-4 rounded-2xl border border-lime-300/60 bg-lime-100/80 px-4 py-3 text-sm text-lime-900 dark:border-lime-400/20 dark:bg-lime-400/10 dark:text-lime-200">
          <p className="flex items-center gap-2 font-semibold">
            <KeyRound className="h-4 w-4" /> Account created for {result.email}
          </p>
          <p className="mt-1">
            Temporary password (shown once):{" "}
            <code className="rounded bg-white/70 px-1.5 py-0.5 font-mono text-[13px] dark:bg-black/30">
              {result.temporaryPassword}
            </code>
          </p>
        </div>
      ) : null}
    </form>
  );
}
