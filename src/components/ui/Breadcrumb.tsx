import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import { breadcrumbJsonLd, type Crumb } from "@/lib/jsonld";
import { JsonLd } from "./JsonLd";
import { SplitReveal } from "@/components/motion/SplitReveal";

/** Dark page banner with H1 and "Home › Page" trail (+ BreadcrumbList JSON-LD). */
export function Breadcrumb({ title, trail }: { title: string; trail: Crumb[] }) {
  const items: Crumb[] = [{ label: "Home", href: "/" }, ...trail];
  return (
    <section className="relative z-[1] overflow-hidden rounded-b-2xl bg-dark-glow">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,6,10,0)_0%,#02060A_90%)] opacity-60"
      />
      <div className="relative container-site pt-[150px] pb-[100px] text-center md:pt-[200px] md:pb-[120px]">
        <SplitReveal>
          <h1 className="text-[40px] font-semibold tracking-[-0.03em] text-white xs:text-[50px] sm:text-[60px] md:text-[72px]">
            {title}
          </h1>
        </SplitReveal>
        <nav aria-label="Breadcrumb" className="mt-4 sm:mt-5">
          <ol className="flex flex-wrap items-center justify-center gap-2.5 text-white">
            {items.map((c, i) => {
              const last = i === items.length - 1;
              return (
                <li key={`${c.label}-${i}`} className="flex items-center gap-2.5">
                  {last ? (
                    <span aria-current="page">{c.label}</span>
                  ) : (
                    <Link
                      href={c.href}
                      className="inline-flex items-center gap-1.5 hover:text-theme-strong"
                    >
                      {i === 0 && <House aria-hidden className="size-4 text-theme-ink" />}
                      {c.label}
                    </Link>
                  )}
                  {!last && <ChevronRight aria-hidden className="size-4" />}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </section>
  );
}
