import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  /** Section number shown in the eyebrow, e.g. "02". */
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Renders on a subtle tinted surface to separate adjacent sections. */
  tinted?: boolean;
}

/**
 * Consistent section shell: eyebrow, heading, optional lede, then content.
 * Headings are linked via aria-labelledby for landmark navigation.
 */
export function Section({
  id,
  index,
  eyebrow,
  title,
  lede,
  children,
  className,
  tinted = false,
}: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "border-t border-border py-20 sm:py-28",
        tinted && "bg-surface",
        className,
      )}
    >
      <Container>
        <header className="mb-12 max-w-3xl sm:mb-16">
          <p className="eyebrow">
            {index && <span className="text-foreground/70">{index}</span>}
            {index && <span aria-hidden> — </span>}
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem] sm:leading-[1.08]"
          >
            {title}
          </h2>
          {lede && (
            <p className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {lede}
            </p>
          )}
        </header>
        {children}
      </Container>
    </section>
  );
}
