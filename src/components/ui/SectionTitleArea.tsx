import { cn } from "@/lib/cn";

export function SectionTitleArea({
  title,
  aside,
  className,
}: {
  title: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mb-[30px] flex flex-wrap items-end justify-between gap-[30px] lg:flex-nowrap",
        className,
      )}
    >
      <div className="min-w-0 lg:max-w-[60%]">{title}</div>
      {aside && (
        <div className="flex min-w-0 flex-wrap items-center gap-6 lg:shrink-0">{aside}</div>
      )}
    </div>
  );
}
