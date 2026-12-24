"use client";

import { useActionState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { subscribeNewsletter, type NewsletterState } from "@/app/actions/newsletter";
import { cn } from "@/lib/cn";

const initial: NewsletterState = { status: "idle", message: "" };

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribeNewsletter, initial);
  return (
    <form action={action} className="space-y-4" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="Email address"
        aria-describedby="newsletter-status"
        className="h-[54px] w-full rounded-sm border border-white/10 bg-white/10 px-5 text-white placeholder:text-white/60 focus:border-theme focus:outline-none"
      />
      <button
        type="submit"
        disabled={pending}
        className="btn-fill inline-flex h-[54px] w-full items-center justify-center gap-1.5 rounded-sm bg-theme font-heading font-bold text-on-theme [--btn-hover-bg:var(--white)] [--btn-hover-tint:rgba(255,255,255,0.3)] hover:text-ink disabled:opacity-60"
      >
        {pending ? (
          <>
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
            Subscribing…
          </>
        ) : (
          <>
            Subscribe Now
            <ArrowUpRight aria-hidden className="size-4" />
          </>
        )}
      </button>
      <p
        id="newsletter-status"
        aria-live="polite"
        className={cn(
          "min-h-5 text-sm",
          state.status === "error" ? "text-[#ffb08a]" : "text-white/80",
        )}
      >
        {state.message}
      </p>
    </form>
  );
}
