import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ArchitectureDiagram } from "@/components/architecture/registry";
import { Outcome } from "@/components/projects/outcome";
import { TechList } from "@/components/projects/tech-list";
import { Button } from "@/components/ui/button";
import type { CaseStudy } from "@/types/portfolio";

export function FeaturedCaseStudy({ project }: { project: CaseStudy }) {
  return (
    <article className="rounded-3xl border border-border bg-card p-5 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="eyebrow">
            <span className="text-foreground/70">{project.index}</span>
            <span aria-hidden> — </span>
            Featured · {project.discipline}
          </p>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-[2rem] sm:leading-tight">
            {project.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {project.overview}
          </p>
        </div>
        <div className="flex flex-col gap-6 lg:pt-10">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            {project.challenge}
          </p>
          {project.outcome && <Outcome>{project.outcome}</Outcome>}
          <TechList items={project.technologies} />
          <div>
            <Button asChild variant="outline">
              <Link href={`/projects/${project.slug}`}>
                Read the case study
                <ArrowRight aria-hidden />
                <span className="sr-only">: {project.title}</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <ArchitectureDiagram diagram={project.diagram} className="mt-10" />
    </article>
  );
}
