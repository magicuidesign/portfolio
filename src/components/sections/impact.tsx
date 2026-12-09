import { Container } from "@/components/layout/container";
import { metrics } from "@/data/metrics";

export function ImpactSection() {
  return (
    <section
      aria-labelledby="impact-heading"
      className="border-t border-border bg-surface"
    >
      <Container className="py-14 sm:py-16">
        <h2 id="impact-heading" className="eyebrow">
          Engineering impact
        </h2>
        <dl className="mt-8 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <div
              key={metric.context}
              className="border-border pr-4 max-lg:odd:border-r max-lg:odd:pr-6 max-lg:even:pl-6 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0"
              data-index={index}
            >
              <dt className="sr-only">{metric.context}</dt>
              <dd>
                <p className="text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-medium">{metric.label}</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">
                  {metric.context}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
