"use client";

import Image from "next/image";
import { useActionState } from "react";

import { login, type LoginState } from "@/server/actions/auth";

const initialState: LoginState = {};

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b2e2a] px-4">
      <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-8 flex flex-col items-center gap-4">
          <Image
            src="/brand/gtation-logo-white.svg"
            alt="GTATION"
            width={160}
            height={40}
            priority
          />
          <p className="text-sm text-white/70">Admin panel sign in</p>
        </div>

        <form action={formAction} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm text-white/80">
            Email
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-white placeholder-white/40 outline-none focus:border-lime-300/60"
              placeholder="you@gtation.com"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-white/80">
            Password
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-white placeholder-white/40 outline-none focus:border-lime-300/60"
              placeholder="••••••••"
            />
          </label>

          {state.error ? (
            <p className="rounded-xl bg-red-500/15 px-4 py-2.5 text-sm text-red-200">
              {state.error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 rounded-xl bg-lime-400 px-4 py-2.5 font-semibold text-[#0b2e2a] transition hover:bg-lime-300 disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
