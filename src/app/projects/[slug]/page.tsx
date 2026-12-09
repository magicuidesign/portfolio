import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArchitectureDiagram } from "@/components/architecture/registry";
import { Container } from "@/components/layout/container";
import { CaseStudySection } from "@/components/projects/case-study-section";
import { OnThisPage } from "@/components/projects/on-this-page";
import { Outcome } from "@/components/projects/outcome";
import { TechList } from "@/components/projects/tech-list";
import { JsonLd } from "@/components/shared/json-ld";
import { SocialIcon } from "@/components/shared/social-icon";
import { profile } from "@/data/profile";
import { getAdjacentProjects, getProjectBySlug, getProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";
import { isValidUrl } from "@/lib/social";

// Only prebuilt slugs exist; anything else is a static 404 with no runtime render.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.overview,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.overview,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.overview,
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const repository = isValidUrl(project.repositoryUrl)
    ? project.repositoryUrl
    : undefined;
  const documentation = isValidUrl(project.documentationUrl)
    ? project.documentationUrl
    : undefined;

  const toc = [
    { id: "challenge", label: "Challenge" },
    { id: "focus", label: "Engineering focus" },
    { id: "approach", label: "Implementation approach" },
    { id: "decisions", label: "Decisions & trade-offs" },
    { id: "security-reliability", label: "Security & reliability" },
    ...(project.outcome ? [{ id: "outcome", label: "Outcome" }] : []),
  ];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: project.title,
          description: project.overview,
          url: absoluteUrl(`/projects/${project.slug}`),
          author: { "@type": "Person", name: profile.name, url: absoluteUrl("/") },
          keywords: project.technologies.join(", "),
        }}
      />

      <header className="border-b border-border">
        <Container className="pt-10 pb-14 sm:pt-14 sm:pb-20">
          <nav aria-label="Breadcrumb">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              All case studies
            </Link>
          </nav>
          <p className="eyebrow mt-12">
            <span className="text-foreground/70">Case study {project.index}</span>
            <span aria-hidden> — </span>
            {project.discipline}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {project.overview}
          </p>
          <dl className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-[1fr_2fr]">
            <div>
              <dt className="eyebrow">Outcome</dt>
              <dd className="mt-3">
                {project.outcome ? (
                  <Outcome>{project.outcome}</Outcome>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Encrypted, private connectivity between cloud and remote environments.
                  </p>
                )}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Technologies</dt>
              <dd className="mt-3">
                <TechList items={project.technologies} />
              </dd>
            </div>
          </dl>
        </Container>
      </header>

      <Container className="py-14 sm:py-20">
        <ArchitectureDiagram diagram={project.diagram} />
      </Container>

      <Container className="grid gap-12 pb-24 lg:grid-cols-[13rem_1fr] lg:gap-20">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <OnThisPage items={toc} />
          </div>
        </aside>
        <div className="max-w-3xl">
          <CaseStudySection id="challenge" title="Challenge">
            <p className="text-[17px] leading-[1.75] text-muted-foreground">
              {project.challenge}
            </p>
          </CaseStudySection>

          <CaseStudySection id="focus" title="Engineering focus">
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {project.focus.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-border py-3 text-[15px]"
                >
                  <span
                    className="size-1 shrink-0 rounded-full bg-foreground/50"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="approach" title="Implementation approach">
            <ol className="space-y-6">
              {project.approach.map((step, index) => (
                <li key={step} className="grid grid-cols-[2.25rem_1fr] gap-2">
                  <span className="pt-0.5 font-mono text-xs text-subtle-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[16px] leading-[1.7] text-muted-foreground">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </CaseStudySection>

          <CaseStudySection id="decisions" title="Decisions & trade-offs">
            <dl className="space-y-8">
              {project.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="border-l-2 border-border-strong pl-5"
                >
                  <dt className="font-medium">{decision.title}</dt>
                  <dd className="mt-2 text-[15px] leading-[1.7] text-muted-foreground">
                    {decision.body}
                  </dd>
                </div>
              ))}
            </dl>
          </CaseStudySection>

          <CaseStudySection id="security-reliability" title="Security & reliability">
            <ul className="space-y-3">
              {project.securityReliability.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 text-[15px] leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden
                    className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </CaseStudySection>

          {project.outcome && (
            <CaseStudySection id="outcome" title="Outcome">
              <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.outcome}
              </p>
            </CaseStudySection>
          )}

          {(repository || documentation) && (
            <div className="flex flex-wrap gap-3 border-t border-border pt-10">
              {repository && (
                <a
                  href={repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border-strong px-5 text-sm font-medium hover:bg-accent"
                >
                  <SocialIcon platform="github" className="size-4" />
                  Repository
                  <ExternalLink className="size-3.5" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {documentation && (
                <a
                  href={documentation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border-strong px-5 text-sm font-medium hover:bg-accent"
                >
                  <BookOpen className="size-4" aria-hidden />
                  Documentation
                  <ExternalLink className="size-3.5" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </div>
      </Container>

      <nav aria-label="More case studies" className="border-t border-border">
        <Container className="grid sm:grid-cols-2">
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group flex flex-col gap-2 border-border py-10 sm:border-r sm:pr-10"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle-foreground">
                <ArrowLeft
                  className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden
                />
                Previous · {previous.index}
              </span>
              <span className="text-lg font-semibold tracking-tight">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col gap-2 border-t border-border py-10 sm:items-end sm:border-t-0 sm:pl-10 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle-foreground">
                Next · {next.index}
                <ArrowRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
              <span className="text-lg font-semibold tracking-tight">{next.title}</span>
            </Link>
          )}
        </Container>
      </nav>
    </article>
  );
}
