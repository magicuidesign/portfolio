import type { Principle } from "@/types/portfolio";

export const principles: readonly Principle[] = [
  {
    title: "Automation first",
    statement: "Eliminate repetitive operational work.",
  },
  {
    title: "Infrastructure as Code",
    statement:
      "Infrastructure must be versioned, reviewed, and reproducible.",
  },
  {
    title: "GitOps",
    statement:
      "Version control should define the desired state of infrastructure.",
  },
  {
    title: "Security by design",
    statement: "Security belongs throughout the delivery lifecycle.",
  },
  {
    title: "Reliability",
    statement: "Design systems for failure, recovery, and availability.",
  },
  {
    title: "Observability",
    statement: "Make system behavior measurable and understandable.",
  },
  {
    title: "Least privilege",
    statement: "Keep access explicit, controlled, and minimal.",
  },
  {
    title: "Simplicity",
    statement:
      "Reduce operational complexity without sacrificing capability.",
  },
  {
    title: "Documentation",
    statement: "Operational knowledge should be shared and maintainable.",
  },
];
