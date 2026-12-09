import {
  Activity,
  ArrowUpDown,
  Blocks,
  Boxes,
  Cloud,
  Container,
  Database,
  FileCheck2,
  GitBranch,
  GitMerge,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  LockKeyhole,
  type LucideIcon,
  Network,
  Package,
  RefreshCw,
  Rocket,
  Send,
  Server,
  ServerCog,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Undo2,
  UserCheck,
} from "lucide-react";
import {
  siArgo,
  siDatadog,
  siDigitalocean,
  siDocker,
  siElastic,
  siElasticsearch,
  siGit,
  siGithubactions,
  siGnubash,
  siGooglecloud,
  siGrafana,
  siHelm,
  siHetzner,
  siJenkins,
  siKibana,
  siKubernetes,
  siLinux,
  siLogstash,
  siNginx,
  siPrometheus,
  siPython,
  siSonarqubeserver,
  siStrongswan,
  siTerraform,
  type SimpleIcon,
} from "simple-icons";

import { cn } from "@/lib/utils";

const AWS = "#FF9900";
const AZURE = "#0078D4";
const GCP = "#4285F4";

type IconSource =
  | { kind: "brand"; icon: SimpleIcon }
  | { kind: "glyph"; icon: LucideIcon; color?: string };

const brand = (icon: SimpleIcon): IconSource => ({ kind: "brand", icon });
const glyph = (icon: LucideIcon, color?: string): IconSource => ({
  kind: "glyph",
  icon,
  color,
});

/**
 * Technology name → icon. Official marks come from simple-icons (CC0).
 * AWS and Azure marks are not redistributable there, so their services use a
 * neutral glyph tinted with the provider color instead of an imitation logo.
 */
const ICONS: Record<string, IconSource> = {
  // Cloud
  AWS: glyph(Cloud, AWS),
  "Amazon EC2": glyph(Server, AWS),
  "Amazon EKS": glyph(Boxes, AWS),
  "Amazon ECS": glyph(Container, AWS),
  "Amazon S3": glyph(HardDrive, AWS),
  "Amazon RDS": glyph(Database, AWS),
  "Amazon VPC": glyph(Network, AWS),
  "AWS IAM": glyph(KeyRound, AWS),
  "AWS Amplify": glyph(Layers, AWS),
  "AWS CloudWatch": glyph(Activity, AWS),
  "Microsoft Azure": glyph(Cloud, AZURE),
  "Azure AKS": glyph(Boxes, AZURE),
  "Azure Virtual Machines": glyph(Server, AZURE),
  "Azure DevOps Pipelines": glyph(GitMerge, AZURE),
  "Google Cloud Platform": brand(siGooglecloud),
  "Google Kubernetes Engine": glyph(Boxes, GCP),
  DigitalOcean: brand(siDigitalocean),
  Hetzner: brand(siHetzner),
  // Kubernetes & containers
  Kubernetes: brand(siKubernetes),
  Docker: brand(siDocker),
  Helm: brand(siHelm),
  "Argo CD": brand(siArgo),
  GitOps: glyph(GitBranch),
  "Container Registries": glyph(Package),
  "Container Image Optimization": glyph(Layers),
  "Workload Orchestration": glyph(Boxes),
  "Pod Autoscaling": glyph(ArrowUpDown),
  "Rolling Deployments": glyph(RefreshCw),
  "Nginx Ingress": brand(siNginx),
  // IaC & automation
  Terraform: brand(siTerraform),
  Bash: brand(siGnubash),
  Python: brand(siPython),
  Linux: brand(siLinux),
  Git: brand(siGit),
  "Reusable Infrastructure Modules": glyph(Blocks),
  "Infrastructure Provisioning": glyph(ServerCog),
  "Configuration Management": glyph(SlidersHorizontal),
  // Delivery
  "GitHub Actions": brand(siGithubactions),
  Jenkins: brand(siJenkins),
  "Automated Release Management": glyph(Rocket),
  "Deployment Rollbacks": glyph(Undo2),
  "Continuous Integration": glyph(GitMerge),
  "Continuous Delivery": glyph(Send),
  // Observability
  Prometheus: brand(siPrometheus),
  Grafana: brand(siGrafana),
  Elasticsearch: brand(siElasticsearch),
  Logstash: brand(siLogstash),
  Kibana: brand(siKibana),
  "ELK Stack": brand(siElastic),
  Datadog: brand(siDatadog),
  // Networking & security
  strongSwan: brand(siStrongswan),
  IPsec: glyph(LockKeyhole),
  Nginx: brand(siNginx),
  "SSL/TLS": glyph(Lock),
  IAM: glyph(KeyRound),
  RBAC: glyph(UserCheck),
  SonarQube: brand(siSonarqubeserver),
  "PCI-DSS": glyph(FileCheck2),
  "Network Security": glyph(Shield),
  Encryption: glyph(LockKeyhole),
  DevSecOps: glyph(ShieldCheck),
};

/** Relative luminance of a hex color, 0 (black) to 1 (white). */
function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((offset) => {
    const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Brand colors too dark to read on the dark background fall back to foreground. */
function darkModeColor(hex: string): string {
  return luminance(hex) < 0.08 ? "var(--foreground)" : `#${hex}`;
}

export function hasTechIcon(name: string): boolean {
  return name in ICONS;
}

interface TechIconProps {
  name: string;
  className?: string;
  /** Render in the current text color rather than brand color. */
  monochrome?: boolean;
  /**
   * Absolute placement inside a parent <svg> (architecture diagrams). Uses SVG
   * geometry attributes, because CSS sizing is unreliable on nested <svg>.
   */
  position?: { x: number; y: number; size: number };
}

export function TechIcon({
  name,
  className,
  monochrome = false,
  position,
}: TechIconProps) {
  const source = ICONS[name] ?? glyph(Blocks);
  const sizing = position ? className : cn("size-4 shrink-0", className);
  const geometry = position
    ? { x: position.x, y: position.y, width: position.size, height: position.size }
    : {};

  if (source.kind === "glyph") {
    const Icon = source.icon;
    return (
      <Icon
        {...geometry}
        aria-hidden
        strokeWidth={1.75}
        className={cn(sizing, !source.color && "text-muted-foreground")}
        style={!monochrome && source.color ? { color: source.color } : undefined}
      />
    );
  }

  const { hex, slug } = source.icon;
  return (
    <svg
      {...geometry}
      viewBox="0 0 24 24"
      aria-hidden
      className={cn(sizing, !monochrome && "text-(--icon-light) dark:text-(--icon-dark)")}
      style={
        monochrome
          ? undefined
          : ({
              "--icon-light": `#${hex}`,
              "--icon-dark": darkModeColor(hex),
            } as React.CSSProperties)
      }
    >
      <use href={`#${symbolId(slug)}`} />
    </svg>
  );
}

function symbolId(slug: string): string {
  return `tech-icon-${slug}`;
}

/**
 * Every brand mark rendered once as an SVG <symbol>. TechIcon references these
 * with <use>, so a logo repeated across sections and diagrams ships once per
 * page instead of once per occurrence. Rendered once in the root layout.
 */
export function TechIconSprite() {
  const brands = new Map<string, SimpleIcon>();
  for (const source of Object.values(ICONS)) {
    if (source.kind === "brand") brands.set(source.icon.slug, source.icon);
  }
  return (
    <svg aria-hidden width="0" height="0" className="absolute size-0 overflow-hidden">
      {[...brands.values()].map((icon) => (
        <symbol key={icon.slug} id={symbolId(icon.slug)} viewBox="0 0 24 24">
          <path fill="currentColor" d={icon.path} />
        </symbol>
      ))}
    </svg>
  );
}
