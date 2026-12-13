import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

/**
 * Gtation logo (traced from the official logo file). `tone="light"` is the white-and-green
 * version for dark backgrounds; `tone="dark"` is the full-colour version for light backgrounds.
 * Files: public/brand/gtation-logo.svg and gtation-logo-white.svg.
 */
export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny SVG, no optimisation needed */}
      <img
        src={tone === "light" ? "/brand/gtation-logo-white.svg" : "/brand/gtation-logo.svg"}
        alt=""
        width={918}
        height={354}
        className="h-11 w-auto sm:h-12"
      />
    </Link>
  );
}
