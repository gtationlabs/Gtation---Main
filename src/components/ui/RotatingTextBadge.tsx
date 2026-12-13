import { cn } from "@/lib/cn";

/** Circular text that rotates slowly around its centre (decorative). */
export function RotatingTextBadge({
  text,
  size = 160,
  className,
  children,
  tone = "glass",
}: {
  text: string;
  size?: number;
  className?: string;
  children?: React.ReactNode;
  tone?: "glass" | "dark";
}) {
  const id = `circle-${text.replace(/[^a-z0-9]/gi, "").slice(0, 12)}-${size}`;
  return (
    <div
      className={cn(
        "relative grid place-items-center rounded-full backdrop-blur-[16px]",
        tone === "glass" ? "bg-white/10" : "bg-ink/90",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <svg
        aria-hidden
        viewBox="0 0 160 160"
        className="absolute inset-0 size-full animate-rotate text-white"
      >
        <defs>
          <path id={id} d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
        </defs>
        <text className="fill-current font-heading text-[12px] font-semibold uppercase">
          <textPath href={`#${id}`} startOffset="0" textLength="386" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
