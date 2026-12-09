import type { Experience } from "@/types/portfolio";

export const experience: readonly Experience[] = [
  {
    company: "ZAPTA Technologies",
    role: "Senior DevOps Engineer",
    start: "Oct 2025",
    location: "Lahore, Pakistan",
    summary:
      "Leading multi-cloud infrastructure delivery, Kubernetes operations, and production observability across AWS and Azure.",
    highlights: [
      "Standardized multi-cloud infrastructure delivery across AWS and Azure using modular Terraform code, reducing infrastructure deployment time by 70%.",
      "Orchestrated production Kubernetes workloads using EKS, AKS, Helm, and Argo CD, enabling zero-downtime rolling updates and automated pod autoscaling.",
      "Built centralized telemetry and monitoring with Prometheus, Grafana, CloudWatch, and ELK, reducing mean time to recovery by 50%.",
    ],
    details: [
      "Configured encrypted IPsec site-to-site VPN connectivity using strongSwan.",
      "Engineered multi-environment CI/CD release pipelines using GitHub Actions.",
      "Automated build, testing, and deployment workflows across DEV, UAT, and PROD.",
      "Integrated SonarQube, SSL/TLS, Nginx ingress hardening, rate limiting, and bot mitigation.",
      "Established IaC code review guidelines and operational runbooks.",
      "Mentored junior engineers in cloud reliability engineering practices.",
    ],
  },
  {
    company: "Code to Kloud",
    role: "DevOps Engineer",
    start: "Jul 2022",
    end: "Oct 2025",
    location: "Lahore, Pakistan",
    summary:
      "Built release automation, infrastructure-as-code foundations, and security standards across AWS infrastructure.",
    highlights: [
      "Designed automated release pipelines with rollback mechanisms.",
      "Refactored legacy infrastructure configurations into version-controlled Terraform modules, reducing configuration drift errors by 70%.",
      "Implemented IAM role-based access policies across AWS infrastructure.",
    ],
    details: [
      "Established encryption standards for data at rest and in transit.",
      "Configured centralized metrics and log aggregation using Prometheus and ELK, improving engineering visibility into application performance.",
      "Conducted root-cause analysis during production incidents.",
      "Documented disaster recovery procedures.",
    ],
  },
];
