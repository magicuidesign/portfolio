import { Section } from "@/components/layout/section";
import { TechIcon } from "@/components/shared/tech-icon";
import { techCategories } from "@/data/skills";
import { classifyCategory, getDemonstratedTechnologies } from "@/lib/skills";
import { cn } from "@/lib/utils";

export function TechnologySection() {
  const demonstrated = getDemonstratedTechnologies();
  return (
    <Section
      id="technology"
      index="04"
      eyebrow="Technology"
      title="The technical ecosystem."
      lede="Tools and practices I work with across cloud, Kubernetes, delivery, observability, and security."
      tinted
    >
      <p className="mb-10 flex items-center gap-2 text-sm text-muted-foreground">
        <span className="size-1.5 rounded-full bg-brand" aria-hidden />
        Highlighted items are demonstrated in the case studies above.
      </p>
      <div className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {techCategories.map((category) => (
          <section key={category.id} aria-labelledby={`tech-${category.id}`}>
            <h3
              id={`tech-${category.id}`}
              className="text-base font-semibold tracking-tight"
            >
              {category.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
            <ul className="mt-5 border-t border-border">
              {classifyCategory(category, demonstrated).map((tech) => (
                <li
                  key={tech.name}
                  className="flex items-center gap-3 border-b border-border py-2.5 text-sm"
                >
                  <TechIcon name={tech.name} />
                  <span
                    className={cn(
                      tech.demonstrated
                        ? "font-medium text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {tech.name}
                  </span>
                  {tech.demonstrated && (
                    <span
                      className="ml-auto flex items-center"
                      title="Demonstrated in case studies"
                    >
                      <span className="size-1.5 rounded-full bg-brand" aria-hidden />
                      <span className="sr-only">(demonstrated in case studies)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
