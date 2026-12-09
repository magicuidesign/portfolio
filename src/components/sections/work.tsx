import { Section } from "@/components/layout/section";
import { CaseStudyCard } from "@/components/projects/case-study-card";
import { FeaturedCaseStudy } from "@/components/projects/featured-case-study";
import { getFeaturedProject, getProjects } from "@/lib/projects";

export function WorkSection() {
  const featured = getFeaturedProject();
  const others = getProjects().filter((project) => project.slug !== featured?.slug);

  return (
    <Section
      id="work"
      index="02"
      eyebrow="Engineering work"
      title="Infrastructure case studies."
      lede="How I approach platform, delivery, observability, and network engineering problems, with the decisions and trade-offs behind each. Architecture diagrams are representative and contain no confidential details."
      tinted
    >
      {featured && <FeaturedCaseStudy project={featured} />}
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {others.map((project) => (
          <li key={project.slug}>
            <CaseStudyCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
