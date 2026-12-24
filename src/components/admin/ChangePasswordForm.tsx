"use client";

import { useActionState, useEffect, useState } from "react";
import { Check, KeyRound, LoaderCircle } from "lucide-react";

import {
  changePassword,
  type ChangePasswordState,
} from "@/server/actions/auth";

const initialState: ChangePasswordState = {};

// Change-password form (My account). Current password is verified
// on the server; other sessions are signed out on success.
export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(
    changePassword,
    initialState,
  );
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!state.success) return;
    setShowSuccess(true);
    const timer = setTimeout(() => setShowSuccess(false), 1600);
    return () => clearTimeout(timer);
  }, [state.success]);

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-input)] px-3.5 py-2.5 text-sm text-[var(--admin-text)] outline-none placeholder:text-[var(--admin-faint)] focus:border-lime-500";

  return (
    <form action={formAction}>
      <label className="block">
        <span className="text-sm font-medium text-[var(--admin-text)]">
          Current password
        </span>
        <input
          name="currentPassword"
          type="password"
          required
          autoComplete="current-password"
          className={inputClass}
        />
      </label>
      <label className="mt-4 block">
        <span className="text-sm font-medium text-[var(--admin-text)]">
          New password
        </span>
        <input
          name="newPassword"
          type="password"
          required
          minLength={10}
          autoComplete="new-password"
          placeholder="At least 10 characters"
          className={inputClass}
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="mt-5 flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-bold text-[#0b2e2a] transition hover:bg-lime-300 disabled:opacity-60"
      >
        {pending ? (
          <>
            <LoaderCircle aria-hidden className="h-4 w-4 animate-spin" />
            Changing password…
          </>
        ) : showSuccess ? (
          <>
            <Check aria-hidden className="h-4 w-4 text-lime-700" />
            Changed
          </>
        ) : (
          <>
            <KeyRound className="h-4 w-4" />
            Change password
          </>
        )}
      </button>
      {state.error ? (
        <p className="mt-4 rounded-2xl border border-red-300/60 bg-red-100/80 px-4 py-3 text-sm text-red-900 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200">
          {state.error}
        </p>
      ) : null}
      {state.success ? (
        <p className="mt-4 rounded-2xl border border-lime-300/60 bg-lime-100/80 px-4 py-3 text-sm text-lime-900 dark:border-lime-400/20 dark:bg-lime-400/10 dark:text-lime-200">
          {state.success}
        </p>
      ) : null}
    </form>
  );
}
