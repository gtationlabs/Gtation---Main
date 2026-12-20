"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Integration } from "@/lib/content-schema";
import { cn } from "@/lib/cn";
import { IntegrationIcon } from "@/components/ui/IntegrationIcon";

function Row({ items, reverse }: { items: Integration[]; reverse?: boolean }) {
  // Two identical halves (each long enough to fill wide screens) so translateX(-50%) loops seamlessly.
  const half = [...items, ...items];
  const loop = [...half, ...half];
  return (
    <div className="overflow-hidden">
      <ul
        className={cn(
          "marquee-track flex w-max gap-5",
          reverse ? "animate-marquee-right" : "animate-marquee-left",
        )}
      >
        {loop.map((item, i) => (
          <li
            key={`${item.name}-${i}`}
            aria-hidden={i >= items.length || undefined}
            className="flex size-[120px] shrink-0 flex-col items-center justify-center gap-2 rounded-sm border border-white/10 bg-white/[0.06] text-white backdrop-blur-md"
          >
            <IntegrationIcon name={item.icon} className="size-8 text-theme-ink" />
            <span className="px-2 text-center text-xs text-white/70">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of tool tiles scrolling in opposite directions. Pauses on hover/focus or via the button. */
export function LogoMarquee({ items }: { items: Integration[] }) {
  const [paused, setPaused] = useState(false);
  const half = Math.ceil(items.length / 2);
  return (
    <div className={cn("marquee-hover relative space-y-5", paused && "marquee-paused")}>
      <Row items={items.slice(0, half)} />
      <Row items={items.slice(half)} reverse />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="mx-auto flex items-center gap-2 rounded-pill bg-white/10 px-4 py-2 text-sm text-white hover:bg-theme hover:text-on-theme"
      >
        {paused ? (
          <Play aria-hidden className="size-4" />
        ) : (
          <Pause aria-hidden className="size-4" />
        )}
        {paused ? "Play animation" : "Pause animation"}
      </button>
    </div>
  );
}
