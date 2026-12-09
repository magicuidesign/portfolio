import { TechIcon } from "@/components/shared/tech-icon";
import { cn } from "@/lib/utils";

export function TechList({
  items,
  limit,
  className,
}: {
  items: readonly string[];
  limit?: number;
  className?: string;
}) {
  const visible = limit ? items.slice(0, limit) : items;
  const hidden = items.length - visible.length;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Technologies">
      {visible.map((name) => (
        <li
          key={name}
          className="inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-background px-2.5 text-xs font-medium text-foreground/85"
        >
          <TechIcon name={name} className="size-3.5" />
          {name}
        </li>
      ))}
      {hidden > 0 && (
        <li className="inline-flex h-7 items-center px-1.5 text-xs text-subtle-foreground">
          +{hidden} more
        </li>
      )}
    </ul>
  );
}
