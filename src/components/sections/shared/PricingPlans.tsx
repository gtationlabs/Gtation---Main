"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import type { PricingPlan } from "@/lib/content-schema";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

type Period = "monthly" | "yearly";

export function PricingPlans({
  plans,
  savingLabel,
  currency,
  locale,
}: {
  plans: PricingPlan[];
  savingLabel: string;
  currency: string;
  locale: string;
}) {
  const [period, setPeriod] = useState<Period>("monthly");
  const hasYearly = plans.some((p) => p.yearly !== undefined);
  const money = (n: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(
      n,
    );
  const tabs: { id: Period; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "yearly", label: "Yearly" },
  ];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = period === "monthly" ? "yearly" : "monthly";
      setPeriod(next);
      document.getElementById(`pricing-tab-${next}`)?.focus();
    }
  };

  return (
    <>
      {hasYearly && (
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Billing period"
            className="inline-flex rounded-pill bg-surface p-1.5"
            onKeyDown={onKeyDown}
          >
            {tabs.map((t) => {
              const selected = period === t.id;
              return (
                <button
                  key={t.id}
                  id={`pricing-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="pricing-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setPeriod(t.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-pill px-7 py-3 font-heading font-semibold transition-colors",
                    selected ? "bg-theme text-on-theme" : "text-header hover:text-theme-strong",
                  )}
                >
                  {t.label}
                  {t.id === "yearly" && (
                    <span
                      className={cn(
                        "rounded-pill px-2 py-0.5 text-xs",
                        selected ? "bg-white/20" : "bg-bg",
                      )}
                    >
                      {savingLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div
        id="pricing-panel"
        role={hasYearly ? "tabpanel" : undefined}
        aria-labelledby={hasYearly ? `pricing-tab-${period}` : undefined}
        className="mt-12 grid items-center gap-6 lg:grid-cols-3"
      >
        {plans.map((plan) => {
          const price =
            period === "yearly" && plan.yearly !== undefined ? plan.yearly : plan.monthly;
          const dark = plan.highlighted;
          return (
            <article
              key={plan.slug}
              className={cn(
                "rounded-md p-[30px] sm:p-10",
                dark ? "bg-dark-glow text-white/80 lg:-translate-y-4 lg:py-14" : "bg-surface",
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className={cn(dark && "text-white")}>{plan.name}</h3>
                {dark && (
                  <span className="rounded-pill bg-theme px-3 py-1 text-xs font-bold text-on-theme uppercase">
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-6 font-heading">
                <span
                  className={cn(
                    "text-[56px] leading-none font-semibold tabular",
                    dark ? "text-white" : "text-header",
                  )}
                >
                  {money(price)}
                </span>
                <span className={cn("ml-1", dark ? "text-white/70" : "")}>
                  /{period === "monthly" ? "month" : "year"}
                </span>
              </p>
              <p className="mt-4">{plan.description}</p>
              <ul
                className={cn(
                  "mt-8 space-y-3 border-t pt-8",
                  dark ? "border-line-dark" : "border-line-light",
                )}
              >
                {plan.features.map((f) => (
                  <li
                    key={f.label}
                    className={cn(
                      "flex items-center gap-3",
                      !f.included && "line-through decoration-current/50",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full",
                        f.included ? "bg-theme text-on-theme" : dark ? "bg-white/10" : "bg-bg",
                      )}
                    >
                      {f.included ? (
                        <Check aria-hidden className="size-3.5" />
                      ) : (
                        <X aria-hidden className="size-3.5" />
                      )}
                    </span>
                    <span>
                      <span className="sr-only">
                        {f.included ? "Included: " : "Not included: "}
                      </span>
                      {f.label}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                href={`/contact?plan=${plan.slug}`}
                variant={dark ? "primary" : "secondary"}
                className="mt-10 w-full"
                aria-label={`Get started with the ${plan.name} plan`}
              >
                Get started today
              </Button>
            </article>
          );
        })}
      </div>
    </>
  );
}
