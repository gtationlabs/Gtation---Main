import Link from "next/link";
import type { Service } from "@/lib/content-schema";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { ServiceIcon } from "./ServiceIcon";

/** Service card. `active` gives the highlighted dark style (hover-active behaviour). */
export function ServiceCard({
  service,
  active = false,
  className,
}: {
  service: Service;
  active?: boolean;
  className?: string;
}) {
  const href = `/services/${service.slug}`;
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-sm p-[30px] transition-colors duration-500",
        active ? "bg-ink text-white/80 on-dark" : "bg-bg text-text",
        className,
      )}
    >
      <span className="grid size-[60px] place-items-center rounded-full bg-theme text-on-theme">
        <ServiceIcon name={service.icon} className="size-7" />
      </span>
      <h3 className="mt-[30px] mb-4">
        <Link
          href={href}
          className={cn(
            "transition-colors hover:text-theme-strong",
            active ? "text-white" : "text-header",
          )}
        >
          {service.title}
        </Link>
      </h3>
      <p className="mb-[50px]">{service.excerpt}</p>
      <Button href={href} variant="light" className="mt-auto w-full py-3">
        Learn more<span className="sr-only"> about {service.title}</span>
      </Button>
    </article>
  );
}
