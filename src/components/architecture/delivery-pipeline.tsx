import {
  Activity,
  Boxes,
  FlaskConical,
  GitBranch,
  Hammer,
  type LucideIcon,
  Package,
  ShieldCheck,
  Undo2,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface Stage {
  name: string;
  detail: string;
  tools: string;
  icon: LucideIcon;
}

const STAGES: readonly Stage[] = [
  { name: "Source", detail: "Commit or pull request", tools: "Git", icon: GitBranch },
  {
    name: "Build",
    detail: "Compile and resolve dependencies",
    tools: "GitHub Actions · Jenkins · Azure DevOps",
    icon: Hammer,
  },
  {
    name: "Test",
    detail: "Automated test gates",
    tools: "CI runners",
    icon: FlaskConical,
  },
  {
    name: "Security scan",
    detail: "Static code analysis gate",
    tools: "SonarQube",
    icon: ShieldCheck,
  },
  {
    name: "Package",
    detail: "Immutable, versioned image",
    tools: "Docker · registry",
    icon: Package,
  },
  { name: "Deploy", detail: "Promote DEV → UAT → PROD", tools: "Argo CD", icon: Boxes },
  {
    name: "Monitor",
    detail: "Verify release health",
    tools: "Metrics · logs · alerts",
    icon: Activity,
  },
];

/**
 * Delivery lifecycle rendered as responsive HTML rather than SVG so that it
 * reflows from a horizontal pipeline (desktop) to a vertical list (mobile)
 * without shrinking text.
 */
export function DeliveryPipelineDiagram({ className }: { className?: string }) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-diagram-canvas",
        className,
      )}
      aria-labelledby="delivery-pipeline-title"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-5">
        <p id="delivery-pipeline-title" className="eyebrow truncate">
          GitOps delivery lifecycle
        </p>
        <p className="shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
          Representative
          <span className="hidden sm:inline"> architecture</span>
        </p>
      </div>

      <div className="diagram-grid px-4 py-8 sm:px-6">
        <ol className="relative grid gap-3 lg:grid-cols-7 lg:gap-0">
          {STAGES.map((stage, index) => {
            const Icon = stage.icon;
            const isLast = index === STAGES.length - 1;
            return (
              <li key={stage.name} className="relative flex lg:flex-col">
                {/* connector */}
                {!isLast && (
                  <>
                    <span
                      aria-hidden
                      className="absolute top-12 bottom-[-12px] left-[19px] w-px bg-diagram-edge/60 lg:hidden"
                    />
                    <span
                      aria-hidden
                      className="absolute top-[19px] right-0 left-[calc(50%+22px)] hidden h-px bg-diagram-edge/60 lg:block"
                    >
                      <span className="absolute -top-[3px] -right-px size-0 border-y-[3.5px] border-l-[6px] border-y-transparent border-l-diagram-edge" />
                    </span>
                  </>
                )}
                <div className="flex w-full items-start gap-4 lg:flex-col lg:items-center lg:gap-3 lg:px-2 lg:text-center">
                  <span
                    className={cn(
                      "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-xl border bg-diagram-node",
                      stage.name === "Deploy"
                        ? "border-brand text-brand"
                        : "border-diagram-node-border text-foreground",
                    )}
                  >
                    <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="min-w-0 pb-3 lg:pb-0">
                    <p className="flex items-baseline gap-2 text-sm font-medium lg:justify-center">
                      <span className="font-mono text-[10px] text-subtle-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {stage.name}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-muted-foreground">
                      {stage.detail}
                    </p>
                    <p className="mt-1.5 font-mono text-[10.5px] leading-snug text-subtle-foreground">
                      {stage.tools}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Rollback path: Monitor → previous known-good release */}
        <div className="mt-6 lg:mt-8 lg:grid lg:grid-cols-7">
          <div className="lg:col-span-3 lg:col-start-5 lg:px-2">
            <div className="relative rounded-xl border border-dashed border-diagram-boundary px-4 py-3 lg:mx-[calc(50%/3)]">
              <p className="flex items-center gap-2 text-sm font-medium">
                <Undo2 className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                Rollback path
                <span className="font-mono text-[10.5px] font-normal text-subtle-foreground">
                  07 Monitor → 06 Deploy
                </span>
              </p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">
                If monitoring flags a regression, the deployment reverts to the last
                known-good, already-tested image version in Git.
              </p>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">
        Every change follows the same gated path. The image is built once and promoted
        through environments by Argo CD.{" "}
        <span className="text-subtle-foreground">
          Illustrative of the implementation approach, not an exact production topology.
        </span>
      </figcaption>
    </figure>
  );
}
