import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "light" | "glass" | "link";

type CommonProps = {
  variant?: Variant;
  icon?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className" | "children"
  >;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "btn-fill inline-flex items-center justify-center gap-1.5 rounded-pill px-10 pt-4 pb-3.5 font-heading text-base leading-[1.6] font-bold capitalize transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-theme text-on-theme hover:text-white",
  secondary:
    "bg-ink text-white hover:text-on-theme [--btn-hover-bg:var(--theme)] [--btn-hover-tint:var(--theme-glow)]",
  light:
    "bg-surface text-header hover:text-on-theme [--btn-hover-bg:var(--theme)] [--btn-hover-tint:var(--theme-glow)]",
  glass:
    "bg-white/10 text-white backdrop-blur-md hover:text-on-theme [--btn-hover-bg:var(--theme)] [--btn-hover-tint:var(--theme-glow)]",
  link: "",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  if (variant === "link") {
    return cn(
      "inline-flex items-center gap-1.5 font-heading text-base font-semibold text-theme-strong hover:text-header",
      className,
    );
  }
  return cn(base, variants[variant], className);
}

export function Button(props: ButtonProps) {
  const { variant = "primary", icon = true, className, children } = props;
  const content = (
    <>
      <span className="relative">{children}</span>
      {icon && <ArrowUpRight aria-hidden className="size-4 shrink-0" strokeWidth={2.5} />}
    </>
  );

  if (props.href !== undefined) {
    const { variant: _v, icon: _i, className: _c, children: _ch, href, ...rest } = props;
    void _v;
    void _i;
    void _c;
    void _ch;
    const isExternal = /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a href={href} className={buttonClasses(variant, className)} {...rest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={buttonClasses(variant, className)} {...rest}>
        {content}
      </Link>
    );
  }

  const { variant: _v, icon: _i, className: _c, children: _ch, type = "button", ...rest } = props;
  void _v;
  void _i;
  void _c;
  void _ch;
  return (
    <button type={type} className={buttonClasses(variant, className)} {...rest}>
      {content}
    </button>
  );
}
