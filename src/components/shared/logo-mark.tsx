import { cn } from "@/lib/utils";

/** Monogram used in the header and favicon. Decorative; pair with visible text. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("size-7 shrink-0", className)}
    >
      <rect width="32" height="32" rx="8" className="fill-foreground" />
      <path
        d="M10 9v14M22 9v14M10 16h12"
        className="stroke-background"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
