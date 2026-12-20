import { cn } from "@/lib/cn";
import { Eyebrow, type EyebrowTone } from "./Eyebrow";
import { SplitReveal } from "@/components/motion/SplitReveal";

export type SectionTitleProps = {
  eyebrow?: string;
  title: React.ReactNode;
  /** Second part of a two-tone heading, rendered muted */
  muted?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  eyebrowTone?: EyebrowTone;
  as?: "h1" | "h2";
  id?: string;
  /** Character reveal on scroll */
  animate?: boolean;
  className?: string;
  titleClassName?: string;
  children?: React.ReactNode;
};

export function SectionTitle({
  eyebrow,
  title,
  muted,
  align = "left",
  tone = "light",
  eyebrowTone,
  as: Heading = "h2",
  id,
  animate = true,
  className,
  titleClassName,
  children,
}: SectionTitleProps) {
  const heading = (
    <Heading
      id={id}
      className={cn(tone === "dark" && "text-white", eyebrow && "mt-5", titleClassName)}
    >
      {title}
      {muted && (
        <>
          {" "}
          <span className="text-theme-ink">{muted}</span>
        </>
      )}
    </Heading>
  );

  return (
    <div className={cn("relative", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow tone={eyebrowTone ?? (tone === "dark" ? "glass" : "white")}>{eyebrow}</Eyebrow>
      )}
      {animate ? <SplitReveal>{heading}</SplitReveal> : heading}
      {children}
    </div>
  );
}
