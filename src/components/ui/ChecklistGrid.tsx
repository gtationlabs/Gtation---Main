import { CircleCheck } from "lucide-react";

export function ChecklistGrid({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 font-medium text-header">
          <CircleCheck aria-hidden className="mt-1 size-5 shrink-0 text-theme-ink" />
          {item}
        </li>
      ))}
    </ul>
  );
}
