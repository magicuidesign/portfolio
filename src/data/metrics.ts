import type { Metric } from "@/types/portfolio";

export const metrics: readonly Metric[] = [
  {
    value: "4+",
    label: "Years",
    context: "Professional DevOps experience",
  },
  {
    value: "70%",
    label: "Shorter deploys",
    context: "Reduction in infrastructure deployment time",
  },
  {
    value: "50%",
    label: "Lower MTTR",
    context: "Reduction in mean time to recovery",
  },
  {
    value: "70%",
    label: "Less drift",
    context: "Reduction in configuration drift errors",
  },
];
