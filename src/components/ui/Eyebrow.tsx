import { Settings } from "lucide-react";
import { cn } from "@/lib/cn";

export type EyebrowTone = "white" | "glass" | "bg";

const tones: Record<EyebrowTone, string> = {
  white: "border border-theme/25 bg-theme/10 text-header",
  glass: "border border-white/15 bg-glass text-white backdrop-blur-[16px]",
  bg: "border border-theme/25 bg-bg text-header",
};

export function Eyebrow({
  children,
  tone = "white",
  className,
}: {
  children: React.ReactNode;
  tone?: EyebrowTone;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-3 py-[7px] font-heading text-[13px] leading-none font-bold tracking-[0.08em] uppercase",
        tones[tone],
        className,
      )}
    >
      <Settings aria-hidden className="size-3.5 text-theme-ink" strokeWidth={2.5} />
      <span className="opacity-90">{children}</span>
    </p>
  );
}
