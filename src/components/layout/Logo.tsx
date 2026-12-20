import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

/**
 * Gtation logo (traced from the official logo file). Both versions are rendered and CSS picks
 * one (see `.logo-light` / `.logo-dark` in globals.css): the white-and-green version on dark
 * backgrounds, the full-colour version on light ones in the light theme.
 * Files: public/brand/gtation-logo.svg and gtation-logo-white.svg.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny SVG, no optimisation needed */}
      <img
        src="/brand/gtation-logo-white.svg"
        alt=""
        width={918}
        height={354}
        className="logo-light h-11 w-auto sm:h-12"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny SVG, no optimisation needed */}
      <img
        src="/brand/gtation-logo.svg"
        alt=""
        width={918}
        height={354}
        className="logo-dark h-11 w-auto sm:h-12"
      />
    </Link>
  );
}
