import { TrendingUp } from "lucide-react";

import { cn } from "@/lib/utils";

export function Outcome({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-sm font-medium text-foreground",
        className,
      )}
    >
      <TrendingUp
        className="mt-0.5 size-4 shrink-0 text-success"
        strokeWidth={2}
        aria-hidden
      />
      <span>
        <span className="sr-only">Outcome: </span>
        {children}
      </span>
    </p>
  );
}
