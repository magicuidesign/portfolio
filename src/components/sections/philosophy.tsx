import { Section } from "@/components/layout/section";
import { principles } from "@/data/principles";

export function PhilosophySection() {
  return (
    <Section
      id="philosophy"
      index="05"
      eyebrow="Engineering philosophy"
      title="Principles I build by."
    >
      <ol className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle, index) => (
          <li
            key={principle.title}
            className="border-b border-border py-8 sm:pr-10 lg:[&:nth-last-child(-n+3)]:border-b-0"
          >
            <p className="font-mono text-xs text-subtle-foreground tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">
              {principle.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              {principle.statement}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
