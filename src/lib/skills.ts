import { projects } from "@/data/projects";
import type { CaseStudy, TechCategory } from "@/types/portfolio";

/**
 * Technologies that appear in at least one case study. Derived rather than
 * maintained by hand so the "demonstrated" marker can never drift from the
 * case studies themselves.
 */
export function getDemonstratedTechnologies(
  source: readonly CaseStudy[] = projects,
): Set<string> {
  return new Set(source.flatMap((project) => project.technologies));
}

export interface ClassifiedTech {
  name: string;
  demonstrated: boolean;
}

export function classifyCategory(
  category: TechCategory,
  demonstrated: Set<string>,
): ClassifiedTech[] {
  return category.items.map((name) => ({
    name,
    demonstrated: demonstrated.has(name),
  }));
}
