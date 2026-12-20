"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, ChevronDown, LoaderCircle } from "lucide-react";
import { sendContact } from "@/app/actions/contact";
import {
  contactSchema,
  type ContactInput,
  type ContactResult,
  type ContactValues,
} from "@/lib/contact-schema";
import { cn } from "@/lib/cn";
import { Turnstile } from "./Turnstile";

type Props = {
  services?: string[];
  type?: ContactValues["type"];
  context?: string;
  defaultService?: string;
  tone?: "light" | "dark";
  submitLabel?: string;
  showPhone?: boolean;
  showService?: boolean;
  messageLabel?: string;
  idPrefix?: string;
};

export function ContactForm({
  services = [],
  type = "contact",
  context,
  defaultService,
  tone = "light",
  submitLabel = "Send now",
  showPhone = true,
  showService = true,
  messageLabel = "Message",
  idPrefix = "contact",
}: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  // Marks the form as interactive (used by the e2e tests to avoid typing before hydration).
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const [result, setResult] = useState<ContactResult | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      type,
      context,
      service: defaultService ?? "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setResult(null);
    const token =
      (formRef.current?.querySelector('[name="cf-turnstile-response"]') as HTMLInputElement | null)
        ?.value ?? undefined;
    const res = await sendContact(values, token);
    setResult(res);
    if (res.ok) {
      reset({ type, context, service: defaultService ?? "", website: "" });
    } else if (res.fieldErrors) {
      for (const [field, message] of Object.entries(res.fieldErrors)) {
        setError(field as keyof ContactInput, { message });
      }
    }
  });

  const id = (name: string) => `${idPrefix}-${name}`;
  const field = cn(
    "h-[56px] w-full rounded-sm border px-5 transition-colors focus:border-theme focus:outline-none aria-[invalid=true]:border-[#f97066]",
    tone === "light"
      ? "border-transparent bg-bg text-header placeholder:text-text"
      : "border-white/10 bg-white/10 text-white placeholder:text-white/60",
  );
  const label = cn(
    "mb-2 block text-sm font-semibold",
    tone === "light" ? "text-header" : "text-white",
  );
  const errorText = "mt-1.5 text-sm text-[#ffb08a]";

  const Error = ({ name }: { name: keyof ContactInput }) =>
    errors[name]?.message ? (
      <p id={id(`${name}-error`)} className={errorText}>
        {String(errors[name]?.message)}
      </p>
    ) : null;

  const a11y = (name: keyof ContactInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-error`) : undefined,
  });

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      data-hydrated={hydrated || undefined}
      className="grid gap-5 sm:grid-cols-2"
    >
      <input type="hidden" {...register("type")} />
      <input type="hidden" {...register("context")} />
      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input id={id("website")} tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div>
        <label htmlFor={id("name")} className={label}>
          Full name <span aria-hidden>*</span>
        </label>
        <input
          id={id("name")}
          autoComplete="name"
          placeholder="Your full name"
          className={field}
          {...register("name")}
          {...a11y("name")}
        />
        <Error name="name" />
      </div>
      <div>
        <label htmlFor={id("email")} className={label}>
          Email <span aria-hidden>*</span>
        </label>
        <input
          id={id("email")}
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          className={field}
          {...register("email")}
          {...a11y("email")}
        />
        <Error name="email" />
      </div>
      {showPhone && (
        <div className={cn(!showService && "sm:col-span-2")}>
          <label htmlFor={id("phone")} className={label}>
            Phone
          </label>
          <input
            id={id("phone")}
            type="tel"
            autoComplete="tel"
            placeholder="+00 000 000 0000"
            className={field}
            {...register("phone")}
            {...a11y("phone")}
          />
          <Error name="phone" />
        </div>
      )}
      {showService && services.length > 0 && (
        <div className={cn(!showPhone && "sm:col-span-2")}>
          <label htmlFor={id("service")} className={label}>
            Service
          </label>
          <div className="relative">
            <select
              id={id("service")}
              className={cn(field, "appearance-none pr-12")}
              {...register("service")}
            >
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-5 size-4 -translate-y-1/2 text-theme-ink"
            />
          </div>
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor={id("message")} className={label}>
          {messageLabel} <span aria-hidden>*</span>
        </label>
        <textarea
          id={id("message")}
          rows={5}
          placeholder="How can we help?"
          className={cn(field, "h-auto py-4")}
          {...register("message")}
          {...a11y("message")}
        />
        <Error name="message" />
      </div>
      <div className="sm:col-span-2">
        <label
          className={cn(
            "flex items-start gap-3 text-sm",
            tone === "light" ? "text-text" : "text-white/80",
          )}
        >
          <input
            type="checkbox"
            className="mt-1 size-4 shrink-0 accent-[var(--theme)]"
            {...register("consent")}
            {...a11y("consent")}
          />
          <span>
            I agree that Gtation may use these details to reply to my enquiry, as described in the{" "}
            <a href="/privacy" className="underline underline-offset-2 hover:text-theme-strong">
              privacy policy
            </a>
            .
          </span>
        </label>
        <Error name="consent" />
      </div>
      <div className="sm:col-span-2">
        <Turnstile />
      </div>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-fill inline-flex items-center justify-center gap-1.5 rounded-pill bg-theme px-10 pt-4 pb-3.5 font-heading font-bold text-on-theme hover:text-white disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              {submitLabel} <ArrowUpRight aria-hidden className="size-4" />
            </>
          )}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "text-sm font-medium",
            result?.ok === false ? "text-[#ffb08a]" : "text-[#75e0a7]",
          )}
        >
          {result?.message}
        </p>
      </div>
    </form>
  );
}
