import { projects } from "@/data/projects";
import type { CaseStudy } from "@/types/portfolio";

/** Case studies in their numbered order. */
export function getProjects(): CaseStudy[] {
  return [...projects].sort((a, b) => a.index.localeCompare(b.index));
}

export function getFeaturedProject(): CaseStudy | undefined {
  return projects.find((project) => project.featured);
}

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous?: CaseStudy;
  next?: CaseStudy;
} {
  const ordered = getProjects();
  const index = ordered.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return { previous: ordered[index - 1], next: ordered[index + 1] };
}
