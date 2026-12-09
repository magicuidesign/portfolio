import { GitBranch, SlidersHorizontal } from "lucide-react";

import { Boundary, DiagramFrame, Edge, Node } from "./primitives";

const ENVIRONMENTS = ["DEV", "UAT", "PROD"] as const;

export function TerraformMultiCloudDiagram({ className }: { className?: string }) {
  return (
    <DiagramFrame
      className={className}
      title="Terraform multi-cloud provisioning"
      description="Version-controlled Terraform composes reusable modules with environment-specific configuration to provision separate DEV, UAT, and PROD environments on AWS and Azure."
      components={[
        "Git repository",
        "Terraform plan and apply",
        "Environment configuration",
        "Reusable modules: network, compute, Kubernetes, identity",
        "AWS environments: DEV, UAT, PROD",
        "Azure environments: DEV, UAT, PROD",
      ]}
      viewBox={{ width: 960, height: 420 }}
    >
      <Boundary
        x={395}
        y={24}
        width={180}
        height={372}
        label="Reusable modules"
        icon="Terraform"
      />
      <Boundary
        x={620}
        y={24}
        width={320}
        height={170}
        label="AWS"
        sublabel="per-environment accounts"
        icon="AWS"
      />
      <Boundary
        x={620}
        y={226}
        width={320}
        height={170}
        label="Azure"
        sublabel="per-environment subscriptions"
        icon="Microsoft Azure"
      />

      <Edge
        points={[
          [170, 184],
          [210, 184],
        ]}
        flow
      />
      <Edge
        points={[
          [285, 300],
          [285, 214],
        ]}
        dashed
        label="tfvars"
        labelAt={[285, 257]}
      />
      <Edge
        points={[
          [360, 184],
          [395, 184],
        ]}
        flow
      />
      <Edge
        points={[
          [575, 110],
          [620, 110],
        ]}
        flow
      />
      <Edge
        points={[
          [575, 310],
          [620, 310],
        ]}
        flow
      />

      <Node
        x={20}
        y={158}
        width={150}
        label="Git repository"
        sublabel="reviewed changes"
        glyph={GitBranch}
      />
      <Node
        x={210}
        y={158}
        width={150}
        label="Terraform"
        sublabel="plan · apply"
        icon="Terraform"
        emphasis
      />
      <Node
        x={210}
        y={300}
        width={150}
        label="Environment config"
        sublabel="dev · uat · prod"
        glyph={SlidersHorizontal}
      />

      {["network", "compute", "kubernetes", "identity"].map((name, i) => (
        <Node
          key={name}
          x={415}
          y={64 + i * 78}
          width={140}
          height={48}
          label={`module "${name}"`}
          icon="Reusable Infrastructure Modules"
        />
      ))}

      {ENVIRONMENTS.map((env, i) => (
        <Node
          key={`aws-${env}`}
          x={640 + i * 98}
          y={84}
          width={86}
          height={48}
          label={env}
        />
      ))}
      {ENVIRONMENTS.map((env, i) => (
        <Node
          key={`az-${env}`}
          x={640 + i * 98}
          y={286}
          width={86}
          height={48}
          label={env}
        />
      ))}
      <text x={640} y={166} className="fill-diagram-label text-[11px]">
        Same module versions, environment-specific inputs
      </text>
      <text x={640} y={368} className="fill-diagram-label text-[11px]">
        Same module versions, environment-specific inputs
      </text>
    </DiagramFrame>
  );
}
