import { describe, expect, it } from "vitest";

import { diagrams } from "@/components/architecture/registry";
import { experience } from "@/data/experience";
import { metrics } from "@/data/metrics";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { techCategories } from "@/data/skills";
import { hasTechIcon } from "@/components/shared/tech-icon";
import { getAdjacentProjects, getFeaturedProject, getProjects } from "@/lib/projects";
import { getDemonstratedTechnologies } from "@/lib/skills";

describe("profile", () => {
  it("uses the supplied identity and contact details", () => {
    expect(profile.name).toBe("Haider");
    expect(profile.title).toBe("Senior DevOps & Platform Engineer");
    expect(profile.contact.email).toBe("haiderdevops14@gmail.com");
    expect(profile.contact.phone).toBe("+923266044442");
    expect(profile.contact.whatsapp).toBe("923266044442");
  });
});

describe("metrics", () => {
  it("contains exactly the supplied achievements", () => {
    expect(metrics.map((metric) => [metric.value, metric.context])).toEqual([
      ["4+", "Professional DevOps experience"],
      ["70%", "Reduction in infrastructure deployment time"],
      ["50%", "Reduction in mean time to recovery"],
      ["70%", "Reduction in configuration drift errors"],
    ]);
  });
});

describe("projects", () => {
  it("defines six case studies with unique slugs and indices", () => {
    expect(projects).toHaveLength(6);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(6);
    expect(getProjects().map((p) => p.index)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
    ]);
  });

  it("features the Kubernetes platform", () => {
    expect(getFeaturedProject()?.slug).toBe("production-kubernetes-platform");
  });

  it("references only registered diagrams", () => {
    for (const project of projects) {
      expect(Object.keys(diagrams)).toContain(project.diagram);
    }
  });

  it("states only supplied outcomes", () => {
    const outcomes = Object.fromEntries(projects.map((p) => [p.index, p.outcome]));
    expect(outcomes).toEqual({
      "01": "70% reduction in infrastructure deployment time.",
      "02": "Enabled zero-downtime rolling updates and automated pod autoscaling.",
      "03": "Improved deployment consistency and operational reliability.",
      "04": "50% reduction in mean time to recovery.",
      "05": undefined,
      "06": "70% reduction in configuration drift errors.",
    });
  });

  it("does not ship placeholder repository or documentation links", () => {
    for (const project of projects) {
      expect(project.repositoryUrl).toBeUndefined();
      expect(project.documentationUrl).toBeUndefined();
    }
  });

  it("resolves neighbours in numbered order", () => {
    expect(getAdjacentProjects("multi-cloud-infrastructure-automation")).toEqual({
      previous: undefined,
      next: expect.objectContaining({ index: "02" }),
    });
    expect(getAdjacentProjects("missing")).toEqual({});
  });
});

describe("technology", () => {
  it("has an icon mapping for every listed technology", () => {
    const all = [
      ...techCategories.flatMap((c) => c.items),
      ...projects.flatMap((p) => p.technologies),
    ];
    expect(all.filter((name) => !hasTechIcon(name))).toEqual([]);
  });

  it("derives demonstrated technologies from case studies", () => {
    const demonstrated = getDemonstratedTechnologies();
    expect(demonstrated.has("Kubernetes")).toBe(true);
    expect(demonstrated.has("Terraform")).toBe(true);
    expect(demonstrated.has("Datadog")).toBe(false);
    expect(demonstrated.has("Hetzner")).toBe(false);
  });

  it("only marks technologies that exist in the ecosystem lists", () => {
    const listed = new Set(techCategories.flatMap((c) => c.items));
    for (const tech of getDemonstratedTechnologies()) {
      expect(listed, `${tech} missing from skills`).toContain(tech);
    }
  });
});

describe("experience", () => {
  it("lists the two supplied roles, current role first", () => {
    expect(experience.map((job) => [job.company, job.role, job.start, job.end])).toEqual([
      ["ZAPTA Technologies", "Senior DevOps Engineer", "Oct 2025", undefined],
      ["Code to Kloud", "DevOps Engineer", "Jul 2022", "Oct 2025"],
    ]);
  });
});
