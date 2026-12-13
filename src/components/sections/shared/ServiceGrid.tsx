"use client";

import { useState } from "react";
import type { Service } from "@/lib/content-schema";
import { ServiceCard } from "@/components/ui/ServiceCard";

/** 3-column grid of service cards; the hovered/focused card becomes the active one. */
export function ServiceGrid({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, i) => (
        <li
          key={service.slug}
          onMouseEnter={() => setActive(i)}
          onFocusCapture={() => setActive(i)}
        >
          <ServiceCard service={service} active={active === i} />
        </li>
      ))}
    </ul>
  );
}
