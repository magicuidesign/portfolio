import { Boxes, Database, Server } from "lucide-react";

import { Boundary, DiagramFrame, Edge, EdgeLabel, Node } from "./primitives";

export function HybridNetworkDiagram({ className }: { className?: string }) {
  return (
    <DiagramFrame
      className={className}
      title="Secure hybrid connectivity"
      description="Private subnets in an Amazon VPC reach systems in a remote data center through an encrypted IPsec site-to-site tunnel terminated by a strongSwan gateway on Linux. IAM and role-based access control who can change network configuration."
      components={[
        "Amazon VPC private subnets",
        "Application workloads",
        "Internal services",
        "strongSwan gateway on Linux",
        "IAM and RBAC",
        "IPsec site-to-site tunnel",
        "Remote VPN peer",
        "Remote data center systems",
      ]}
      viewBox={{ width: 960, height: 380 }}
    >
      <Boundary
        x={20}
        y={24}
        width={420}
        height={332}
        label="Amazon VPC"
        sublabel="cloud"
        icon="Amazon VPC"
      />
      <Boundary
        x={40}
        y={70}
        width={210}
        height={210}
        label="Private subnets"
        variant="dashed"
      />
      <Boundary x={540} y={24} width={400} height={332} label="Remote data center" />
      <Boundary
        x={720}
        y={70}
        width={200}
        height={210}
        label="Private network"
        variant="dashed"
      />

      <Edge
        points={[
          [230, 134],
          [260, 134],
          [260, 175],
          [290, 175],
        ]}
        flow
      />
      <Edge
        points={[
          [230, 224],
          [260, 224],
          [260, 175],
          [290, 175],
        ]}
        flow
      />
      <Edge
        points={[
          [355, 268],
          [355, 205],
        ]}
        dashed
        label="least privilege"
        labelAt={[355, 238]}
      />

      {/* Encrypted tunnel */}
      <rect
        x={420}
        y={158}
        width={140}
        height={34}
        rx={17}
        className="fill-brand/8 stroke-brand/50"
        strokeWidth={1}
      />
      <Edge
        points={[
          [420, 168],
          [560, 168],
        ]}
        flow
      />
      <Edge
        points={[
          [560, 182],
          [420, 182],
        ]}
        flow
      />
      <EdgeLabel point={[490, 212]} text="IPsec · encrypted" />

      <Edge
        points={[
          [690, 175],
          [710, 175],
          [710, 134],
          [740, 134],
        ]}
        flow
      />
      <Edge
        points={[
          [690, 175],
          [710, 175],
          [710, 224],
          [740, 224],
        ]}
        flow
      />

      <Node
        x={55}
        y={108}
        width={175}
        label="Application workloads"
        sublabel="no public exposure"
        glyph={Boxes}
      />
      <Node
        x={55}
        y={198}
        width={175}
        label="Internal services"
        sublabel="private endpoints"
        glyph={Server}
      />
      <Node
        x={290}
        y={145}
        width={130}
        height={60}
        label="strongSwan"
        sublabel="Linux gateway"
        icon="strongSwan"
        emphasis
      />
      <Node
        x={290}
        y={268}
        width={130}
        label="IAM · RBAC"
        sublabel="access policies"
        icon="IAM"
      />

      <Node
        x={560}
        y={145}
        width={130}
        height={60}
        label="VPN peer"
        sublabel="IPsec endpoint"
        icon="IPsec"
        emphasis
      />
      <Node
        x={740}
        y={108}
        width={165}
        label="Internal applications"
        sublabel="on-premises"
        glyph={Server}
      />
      <Node
        x={740}
        y={198}
        width={165}
        label="Data services"
        sublabel="on-premises"
        glyph={Database}
      />
      <text x={560} y={318} className="fill-diagram-label text-[11px]">
        Only intended subnets and services are routed across the tunnel.
      </text>
      <text x={40} y={318} className="fill-diagram-label text-[11px]">
        No addressing or credentials are shown.
      </text>
    </DiagramFrame>
  );
}
