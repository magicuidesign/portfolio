import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Outcome } from "@/components/projects/outcome";
import { TechList } from "@/components/projects/tech-list";
import type { CaseStudy } from "@/types/portfolio";

export function CaseStudyCard({ project }: { project: CaseStudy }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-[0_8px_30px_-12px_rgb(0_0_0/0.12)] sm:p-7 dark:hover:shadow-[0_8px_30px_-12px_rgb(0_0_0/0.6)]">
      <div className="flex items-center justify-between">
        <p className="eyebrow">
          <span className="text-foreground/70">{project.index}</span>
          <span aria-hidden> — </span>
          {project.discipline}
        </p>
        <ArrowUpRight
          className="size-4 text-subtle-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
          aria-hidden
        />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-2xl"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
        {project.overview}
      </p>
      {project.outcome && <Outcome className="mt-5">{project.outcome}</Outcome>}
      <TechList items={project.technologies} limit={4} className="mt-6" />
    </article>
  );
}
