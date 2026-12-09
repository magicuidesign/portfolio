import type { CaseStudy } from "@/types/portfolio";

/**
 * Engineering case studies.
 *
 * Content guidelines:
 * - Describe approach and reasoning; do not invent client names, infrastructure
 *   scale, repository links, or production data.
 * - Only state measurable outcomes that have been supplied and verified.
 * - Diagrams are representative architectures, not exact production topologies.
 */
export const projects: readonly CaseStudy[] = [
  {
    slug: "production-kubernetes-platform",
    index: "02",
    title: "Production Kubernetes Platform",
    discipline: "Platform Engineering",
    featured: true,
    overview:
      "Management and orchestration of production Kubernetes workloads using managed cloud Kubernetes services, Helm, and Argo CD.",
    challenge:
      "Production workloads needed to run across managed Kubernetes on two cloud providers with a consistent delivery model. Releases had to roll out without downtime, capacity had to follow demand automatically, and traffic entering the cluster had to be secured at the edge.",
    focus: [
      "Amazon EKS and Azure AKS",
      "Kubernetes workload orchestration",
      "Helm-based deployment management",
      "Argo CD GitOps synchronization",
      "Rolling deployments",
      "Automated pod scaling",
      "Container registry management",
      "Container image optimization",
      "Nginx ingress",
      "Secure application delivery",
    ],
    technologies: [
      "Kubernetes",
      "Docker",
      "Helm",
      "Argo CD",
      "Amazon EKS",
      "Azure AKS",
      "Nginx",
    ],
    approach: [
      "Packaged each workload as a Helm chart so that deployment configuration is parameterized, versioned, and identical in shape across environments and clusters.",
      "Used Argo CD to continuously reconcile cluster state against Git, making the repository the single source of truth for what runs in production.",
      "Configured rolling update strategies with readiness checks so new replicas receive traffic only once healthy, and previous replicas drain gracefully.",
      "Enabled horizontal pod autoscaling so replica counts respond to observed load rather than static capacity estimates.",
      "Optimized container images and managed them through container registries to keep builds reproducible and deployments fast.",
      "Routed external traffic through an Nginx ingress layer that terminates TLS and applies hardening, rate limiting, and bot mitigation.",
    ],
    decisions: [
      {
        title: "Managed Kubernetes over self-managed control planes",
        body: "EKS and AKS remove control plane operations from the team’s responsibilities, so engineering effort goes into workloads, delivery, and reliability instead of cluster maintenance.",
      },
      {
        title: "Pull-based GitOps over push-based deployment",
        body: "Argo CD pulls desired state from Git and detects drift. Cluster credentials stay inside the cluster rather than in CI systems, and every change is auditable through version control.",
      },
      {
        title: "Helm charts as the deployment contract",
        body: "Templated charts trade some indirection for consistency: one chart serves every environment, with differences isolated to reviewed values files.",
      },
    ],
    securityReliability: [
      "Zero-downtime rolling updates gated on readiness.",
      "Automated pod autoscaling to absorb load changes.",
      "TLS termination and ingress hardening at the cluster edge.",
      "Rate limiting and bot mitigation in front of application workloads.",
      "Declarative, reviewable cluster state with drift detection.",
    ],
    outcome:
      "Enabled zero-downtime rolling updates and automated pod autoscaling.",
    diagram: "kubernetes-platform",
  },
  {
    slug: "multi-cloud-infrastructure-automation",
    index: "01",
    title: "Multi-Cloud Infrastructure Automation",
    discipline: "Infrastructure as Code",
    overview:
      "Standardization of cloud infrastructure provisioning across AWS and Azure using modular, reusable Terraform infrastructure.",
    challenge:
      "Provisioning infrastructure on two cloud providers by hand or with inconsistent configuration made deployments slow and environments difficult to reproduce. The goal was a single, reviewable way to provision every environment on either cloud.",
    focus: [
      "Infrastructure as Code",
      "Reusable Terraform modules",
      "Infrastructure configuration standardization",
      "Environment-specific infrastructure",
      "Version-controlled infrastructure",
      "Configuration drift prevention",
      "Automated provisioning",
    ],
    technologies: ["Terraform", "AWS", "Microsoft Azure", "Linux"],
    approach: [
      "Designed reusable Terraform modules that encapsulate common infrastructure building blocks behind a small, documented set of inputs.",
      "Composed environments from those modules, isolating environment-specific values so that DEV, UAT, and PROD share the same structure.",
      "Kept all infrastructure definitions in version control so that every change is reviewed, traceable, and reversible.",
      "Automated provisioning so environments are created from code rather than through manual console changes, which also prevents configuration drift.",
    ],
    decisions: [
      {
        title: "Provider-specific modules behind a consistent interface",
        body: "AWS and Azure resources differ substantially. Rather than forcing a lowest-common-denominator abstraction, modules stay provider-native while following the same conventions for naming, inputs, and outputs.",
      },
      {
        title: "Environment configuration as data",
        body: "Separating environment values from module logic keeps environments structurally identical and makes differences explicit during review.",
      },
    ],
    securityReliability: [
      "All infrastructure changes pass through version control and review.",
      "Reproducible environments reduce the risk of untracked manual changes.",
      "Standardized modules apply consistent configuration across clouds.",
    ],
    outcome: "70% reduction in infrastructure deployment time.",
    diagram: "terraform-multicloud",
  },
  {
    slug: "multi-environment-cicd-platform",
    index: "03",
    title: "Multi-Environment CI/CD Platform",
    discipline: "Delivery Engineering",
    overview:
      "Automated application delivery pipelines across development, UAT, and production environments.",
    challenge:
      "Applications needed a dependable path from commit to production across three environments, with quality and security gates applied consistently and a clear way to recover from a bad release.",
    focus: [
      "Continuous integration",
      "Automated build and testing gates",
      "Container packaging",
      "Static code analysis",
      "Release management",
      "Deployment automation",
      "Rollback mechanisms",
      "Environment-specific delivery",
      "GitOps",
    ],
    technologies: [
      "GitHub Actions",
      "Jenkins",
      "Azure DevOps Pipelines",
      "SonarQube",
      "Docker",
      "Argo CD",
    ],
    approach: [
      "Built pipelines that run on every change: build, automated tests, and static code analysis with SonarQube act as gates before an artifact can progress.",
      "Packaged applications as Docker images so the same artifact is promoted through DEV, UAT, and PROD.",
      "Separated environment-specific configuration from the artifact so promotion changes configuration, not code.",
      "Delivered to Kubernetes environments through Argo CD, keeping deployment state declarative and version-controlled.",
      "Designed rollback mechanisms so a release can be reverted to a known-good version quickly.",
    ],
    decisions: [
      {
        title: "Build once, promote everywhere",
        body: "Rebuilding per environment risks shipping something different from what was tested. Promoting a single immutable image keeps what was verified identical to what runs in production.",
      },
      {
        title: "Quality gates before packaging",
        body: "Failing fast on tests and static analysis keeps defective builds from ever producing a deployable artifact.",
      },
      {
        title: "Rollback as a first-class path",
        body: "Rollback is designed into the pipeline rather than improvised during an incident, which shortens recovery when a release misbehaves.",
      },
    ],
    securityReliability: [
      "Static code analysis integrated into the delivery path.",
      "Automated test gates before artifacts are produced.",
      "Immutable, versioned container artifacts.",
      "Defined rollback path for failed releases.",
    ],
    outcome: "Improved deployment consistency and operational reliability.",
    diagram: "delivery-pipeline",
  },
  {
    slug: "production-observability-reliability",
    index: "04",
    title: "Production Observability & Reliability",
    discipline: "Site Reliability",
    overview:
      "Centralized observability infrastructure providing visibility into application and infrastructure performance.",
    challenge:
      "Without centralized metrics and logs, diagnosing production issues meant gathering evidence from many places during an incident. Recovery depended on how quickly engineers could find the signal.",
    focus: [
      "Prometheus metric collection",
      "Grafana dashboards",
      "Centralized logging",
      "ELK Stack",
      "CloudWatch monitoring",
      "Production alerting",
      "Incident response",
      "Root-cause analysis",
      "Operational runbooks",
    ],
    technologies: [
      "Prometheus",
      "Grafana",
      "Elasticsearch",
      "Logstash",
      "Kibana",
      "AWS CloudWatch",
    ],
    approach: [
      "Collected application and infrastructure metrics with Prometheus, complemented by CloudWatch for managed cloud services.",
      "Built Grafana dashboards that present service health in one place for engineers and on-call responders.",
      "Centralized logs through Logstash into Elasticsearch, searchable in Kibana, so that logs and metrics can be correlated during investigation.",
      "Defined production alerting so issues are surfaced proactively rather than reported by users.",
      "Wrote operational runbooks and practiced root-cause analysis so incidents feed back into lasting improvements.",
    ],
    decisions: [
      {
        title: "Separate pipelines for metrics and logs",
        body: "Metrics answer “is something wrong?” cheaply and quickly, while logs answer “why?”. Keeping them in purpose-built systems lets each be tuned for its job.",
      },
      {
        title: "Runbooks alongside alerts",
        body: "An alert is only actionable if responders know what to do next. Pairing alerts with runbooks shortens the path from detection to recovery.",
      },
    ],
    securityReliability: [
      "Proactive alerting on production signals.",
      "Centralized, searchable logs for investigation.",
      "Documented incident response and runbooks.",
      "Root-cause analysis after production incidents.",
    ],
    outcome: "50% reduction in mean time to recovery.",
    diagram: "observability",
  },
  {
    slug: "secure-hybrid-cloud-networking",
    index: "05",
    title: "Secure Hybrid Cloud Networking",
    discipline: "Network Security",
    overview:
      "Secure communication between private cloud environments and remote data centers through encrypted site-to-site connectivity.",
    challenge:
      "Workloads in private cloud networks needed to communicate with systems in remote data centers without exposing traffic to the public internet in clear text, while keeping access tightly controlled.",
    focus: [
      "IPsec VPN tunnels",
      "strongSwan",
      "Cloud networking",
      "Private network connectivity",
      "Role-based access controls",
      "IAM",
      "Encryption in transit",
      "Network security boundaries",
    ],
    technologies: ["strongSwan", "IPsec", "Amazon VPC", "Linux", "IAM"],
    approach: [
      "Configured encrypted IPsec site-to-site tunnels using strongSwan on Linux gateways.",
      "Connected private cloud networks to remote environments so that traffic flows over encrypted tunnels rather than public endpoints.",
      "Defined network security boundaries so only intended subnets and services can communicate across the tunnel.",
      "Applied IAM and role-based access controls to restrict who can change network and gateway configuration.",
    ],
    decisions: [
      {
        title: "Open-source IPsec with strongSwan",
        body: "strongSwan provides standards-based IPsec on Linux with full control over configuration, which suits connectivity to remote environments with varied equipment.",
      },
      {
        title: "Least-privilege network boundaries",
        body: "Encrypting traffic is not enough on its own. Restricting which networks can reach each other limits the impact of a compromised endpoint.",
      },
    ],
    securityReliability: [
      "Encryption in transit for all cross-site traffic.",
      "Private connectivity without public service exposure.",
      "Role-based access to network configuration.",
      "Explicit network security boundaries.",
    ],
    diagram: "hybrid-network",
  },
  {
    slug: "infrastructure-standardization",
    index: "06",
    title: "Infrastructure Standardization",
    discipline: "Infrastructure as Code",
    overview:
      "Refactoring legacy infrastructure configurations into reusable, version-controlled Terraform modules.",
    challenge:
      "Legacy infrastructure configuration had accumulated inconsistencies, and environments drifted from their intended state. Changes were hard to review and their impact hard to predict.",
    focus: [
      "Infrastructure modularization",
      "Configuration consistency",
      "Infrastructure lifecycle management",
      "Linux environments",
      "Code review standards",
      "Infrastructure documentation",
      "Operational automation",
    ],
    technologies: ["Terraform", "Linux", "Git", "Bash"],
    approach: [
      "Refactored legacy configuration into reusable Terraform modules with clear inputs and outputs.",
      "Moved infrastructure definitions into Git so every change follows a reviewed workflow.",
      "Established code review standards for infrastructure changes.",
      "Automated repetitive operational tasks on Linux environments with Bash.",
      "Documented modules and operational procedures so knowledge is shared rather than held by individuals.",
    ],
    decisions: [
      {
        title: "Incremental refactoring over a rewrite",
        body: "Migrating legacy configuration step by step into modules keeps existing infrastructure stable while consistency improves with each change.",
      },
      {
        title: "Review standards as part of the system",
        body: "Modules prevent drift only if changes are reviewed. Code review guidelines make consistency a process property, not an individual habit.",
      },
    ],
    securityReliability: [
      "Reviewed, version-controlled infrastructure changes.",
      "Consistent configuration reduces misconfiguration risk.",
      "Documented lifecycle and operational procedures.",
    ],
    outcome: "70% reduction in configuration drift errors.",
    diagram: "iac-standardization",
  },
];
