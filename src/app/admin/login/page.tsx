"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { Check, ChevronRight, Eye, EyeOff, LoaderCircle, ShieldCheck } from "lucide-react";

import { login, type LoginState } from "@/server/actions/auth";

const initialState: LoginState = {};

// Matches the Pixso "Login" frame (GTATION Admin Dashboard):
// light glass background with soft colour blobs, dark green brand panel
// on the left, glass sign-in card on the right.
export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
 <main className="relative min-h-screen overflow-hidden bg-[#e8f3ec] p-4 sm:p-6">
      {/* Soft background blobs */}
 <div aria-hidden className="pointer-events-none absolute -left-40 -top-64 h-[640px] w-[760px] rounded-full bg-teal-300/40 blur-3xl" />
 <div aria-hidden className="pointer-events-none absolute -right-52 -top-72 h-[680px] w-[820px] rounded-full bg-lime-300/40 blur-3xl" />
 <div aria-hidden className="pointer-events-none absolute -bottom-72 left-1/3 h-[700px] w-[900px] rounded-full bg-emerald-200/50 blur-3xl" />

 <div className="relative mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        {/* Brand panel */}
 <section className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#06231f] via-[#0b3d33] to-[#14532d] p-8 text-white sm:p-10">
 <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lime-400/20 blur-3xl" />
 <div className="relative">
            <Image
              src="/brand/gtation-logo-white.svg"
              alt="GTATION"
              width={190}
              height={48}
              priority
            />
 <h1 className="mt-16 text-4xl font-extrabold leading-tight sm:text-5xl">
              Creating
              <br />
 <span className="text-lime-300">digital gravity.</span>
            </h1>
 <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Manage the GTATION website, content, leads and growth —
              everything in one calm, modern workspace.
            </p>
 <ul className="mt-8 flex flex-col gap-3 text-sm font-medium">
              {[
                "Website content, A to Z",
                "Leads & messages in one inbox",
                "SEO, analytics & publishing",
              ].map((item) => (
 <li key={item} className="flex items-center gap-2.5">
 <Check className="h-4 w-4 text-lime-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
 <p className="relative mt-16 text-xs text-white/50">
            House 01, Road 20D, Sector 4, Uttara, Dhaka 1230
          </p>
        </section>

        {/* Sign-in card */}
 <section className="flex items-center rounded-[28px] border border-[var(--admin-border)] bg-[var(--admin-chip)] p-8 shadow-xl backdrop-blur-2xl sm:p-12">
 <div className="mx-auto w-full max-w-md">
 <h2 className="text-3xl font-extrabold text-[#0b2e2a]">Welcome back</h2>
 <p className="mt-2 text-sm text-[var(--admin-muted)]">
              Sign in to the GTATION admin panel to continue.
            </p>

 <form action={formAction} className="mt-8 flex flex-col gap-5">
 <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--admin-text)]">
                Email address
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="contact@gtation.com"
 className="rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-3 text-sm outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-400/30"
                />
              </label>

 <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--admin-text)]">
                Password
 <span className="relative">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••"
 className="w-full rounded-xl border border-[var(--admin-divider)] bg-[var(--admin-card-solid)] px-4 py-3 pr-11 text-sm outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-400/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
 className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--admin-faint)] hover:text-[var(--admin-text)]"
                  >
 {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </span>
              </label>

 <div className="flex items-center justify-between text-sm">
 <label className="flex cursor-pointer items-center gap-2 text-[var(--admin-text)]">
                  <input
                    type="checkbox"
                    name="remember"
                    defaultChecked
 className="h-4 w-4 rounded accent-lime-600"
                  />
                  Remember me
                </label>
 <span className="text-right text-xs text-[var(--admin-muted)]">
                  Forgot password? Ask an administrator to reset it.
                </span>
              </div>

              {state.error ? (
 <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700">
                  {state.error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={pending}
 className="flex items-center justify-center gap-1 rounded-2xl bg-lime-400 px-4 py-3.5 font-semibold text-[#0b2e2a] shadow-lg shadow-lime-400/40 transition hover:bg-lime-300 disabled:opacity-60"
              >
                {pending ? (
                  <>
                    <LoaderCircle aria-hidden className="h-4 w-4 animate-spin" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

 <p className="mt-6 flex items-center gap-2 text-xs text-[var(--admin-faint)]">
 <ShieldCheck className="h-4 w-4 text-teal-700" />
              Protected admin access · Only invited team members can sign in
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
