import { FileCode2, FileText, GitPullRequest } from "lucide-react";

import { Boundary, DiagramFrame, Edge, Node } from "./primitives";

export function IacStandardizationDiagram({ className }: { className?: string }) {
  return (
    <DiagramFrame
      className={className}
      title="Infrastructure standardization"
      description="Legacy configuration is refactored into reusable Terraform modules, changes pass through reviewed pull requests, and environments are provisioned consistently from the same modules, supported by documentation and runbooks."
      components={[
        "Legacy configuration",
        "Reusable Terraform modules",
        "Pull request review",
        "Documentation and runbooks",
        "DEV, UAT and PROD environments",
      ]}
      viewBox={{ width: 960, height: 320 }}
    >
      <Boundary x={20} y={24} width={190} height={272} label="Before" variant="dashed" />
      <Boundary
        x={250}
        y={24}
        width={200}
        height={272}
        label="Terraform modules"
        icon="Terraform"
      />
      <Boundary x={730} y={24} width={210} height={272} label="Environments" />

      <Edge
        points={[
          [195, 160],
          [270, 160],
        ]}
        flow
        label="refactor"
        labelAt={[232, 138]}
      />
      <Edge
        points={[
          [430, 160],
          [500, 160],
        ]}
        flow
      />
      <Edge
        points={[
          [680, 160],
          [750, 160],
        ]}
        flow
        label="apply"
        labelAt={[715, 138]}
      />
      <Edge
        points={[
          [590, 232],
          [590, 188],
        ]}
        dashed
      />

      {[0, 1, 2].map((i) => (
        <Node
          key={i}
          x={35 + i * 4}
          y={78 + i * 56}
          width={152}
          height={44}
          label="Legacy config"
          sublabel="manual · inconsistent"
          glyph={FileCode2}
        />
      ))}
      {["network", "compute", "access"].map((name, i) => (
        <Node
          key={name}
          x={270}
          y={72 + i * 64}
          width={160}
          height={48}
          label={name}
          sublabel="terraform module"
          icon="Reusable Infrastructure Modules"
        />
      ))}
      <Node
        x={500}
        y={132}
        width={180}
        height={56}
        label="Pull request"
        sublabel="review standards"
        glyph={GitPullRequest}
        emphasis
      />
      <Node
        x={500}
        y={232}
        width={180}
        height={52}
        label="Documentation"
        sublabel="modules · runbooks"
        glyph={FileText}
      />
      {["DEV", "UAT", "PROD"].map((env, i) => (
        <Node
          key={env}
          x={750}
          y={72 + i * 64}
          width={170}
          height={48}
          label={env}
          sublabel="from shared modules"
        />
      ))}
    </DiagramFrame>
  );
}
