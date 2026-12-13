import { cn } from "@/lib/cn";

export function SidebarWidget({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-md bg-surface p-[30px]", className)}>
      <h2 className="relative mb-6 pb-4 text-2xl after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-12 after:bg-theme">
        {title}
      </h2>
      {children}
    </section>
  );
}
