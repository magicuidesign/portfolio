import { GitBranch, Package, Users } from "lucide-react";

import { Boundary, DiagramFrame, Edge, Node } from "./primitives";

/**
 * Representative production Kubernetes platform: ingress, services, workloads,
 * autoscaling, GitOps delivery, and observability on managed Kubernetes.
 */
export function KubernetesPlatformDiagram({ className }: { className?: string }) {
  return (
    <DiagramFrame
      className={className}
      title="Production Kubernetes platform"
      description="Traffic enters through an Nginx ingress controller, reaches a Service, and is balanced across Deployment pods scaled by a HorizontalPodAutoscaler. Argo CD pulls Helm-based desired state from Git; images come from a container registry; Prometheus scrapes workloads and Grafana visualizes metrics."
      components={[
        "Users",
        "Nginx ingress controller",
        "Service",
        "Deployment pods",
        "HorizontalPodAutoscaler",
        "Argo CD",
        "Git repository with Helm charts",
        "Container registry",
        "Prometheus",
        "Grafana",
        "Managed Kubernetes on Amazon EKS or Azure AKS",
      ]}
      viewBox={{ width: 960, height: 500 }}
      minWidth={760}
    >
      <Boundary
        x={170}
        y={24}
        width={560}
        height={456}
        label="Managed Kubernetes"
        sublabel="Amazon EKS / Azure AKS"
        icon="Kubernetes"
      />
      <Boundary
        x={375}
        y={110}
        width={340}
        height={325}
        label="Application namespace"
        variant="dashed"
      />
      <Boundary
        x={525}
        y={140}
        width={170}
        height={200}
        label="Deployment"
        sublabel="rolling"
        variant="dashed"
      />

      {/* Edge layer (drawn beneath nodes) */}
      <Edge
        points={[
          [140, 248],
          [195, 248],
        ]}
        flow
        label="HTTPS"
        labelAt={[167, 226]}
      />
      <Edge
        points={[
          [345, 248],
          [395, 248],
        ]}
        flow
      />
      <Edge
        points={[
          [505, 248],
          [540, 248],
        ]}
        flow
      />
      <Edge
        points={[
          [505, 248],
          [522, 248],
          [522, 198],
          [540, 198],
        ]}
        flow
      />
      <Edge
        points={[
          [505, 248],
          [522, 248],
          [522, 298],
          [540, 298],
        ]}
        flow
      />
      <Edge
        points={[
          [610, 384],
          [610, 340],
        ]}
        dashed
        label="scale replicas"
        labelAt={[610, 362]}
      />
      <Edge
        points={[
          [610, 140],
          [610, 86],
          [345, 86],
        ]}
        dashed
        label="scrape /metrics"
        labelAt={[478, 86]}
      />
      <Edge
        points={[
          [270, 112],
          [270, 140],
        ]}
      />
      <Edge
        points={[
          [760, 456],
          [345, 456],
        ]}
        dashed
        label="pull desired state"
        labelAt={[560, 456]}
      />
      <Edge
        points={[
          [300, 420],
          [300, 405],
          [375, 405],
        ]}
        label="sync"
        labelAt={[338, 405]}
      />
      <Edge
        points={[
          [760, 298],
          [680, 298],
        ]}
        dashed
        label="pull"
        labelAt={[722, 298]}
      />

      {/* Nodes */}
      <Node x={20} y={222} width={120} label="Users" sublabel="clients" glyph={Users} />
      <Node
        x={195}
        y={60}
        width={150}
        label="Prometheus"
        sublabel="metrics"
        icon="Prometheus"
      />
      <Node
        x={195}
        y={140}
        width={150}
        height={48}
        label="Grafana"
        sublabel="dashboards"
        icon="Grafana"
      />
      <Node
        x={195}
        y={222}
        width={150}
        label="Nginx Ingress"
        sublabel="TLS · rate limits"
        icon="Nginx"
        emphasis
      />
      <Node
        x={395}
        y={222}
        width={110}
        label="Service"
        sublabel="ClusterIP"
        icon="Kubernetes"
      />
      <Node
        x={540}
        y={176}
        width={140}
        height={44}
        label="Pod"
        sublabel="replica"
        icon="Docker"
      />
      <Node
        x={540}
        y={226}
        width={140}
        height={44}
        label="Pod"
        sublabel="replica"
        icon="Docker"
      />
      <Node
        x={540}
        y={276}
        width={140}
        height={44}
        label="Pod"
        sublabel="replica"
        icon="Docker"
      />
      <Node
        x={540}
        y={384}
        width={140}
        height={48}
        label="HPA"
        sublabel="autoscaling"
        icon="Pod Autoscaling"
      />
      <Node
        x={195}
        y={420}
        width={150}
        height={52}
        label="Argo CD"
        sublabel="GitOps · Helm"
        icon="Argo CD"
        emphasis
      />
      <Node
        x={760}
        y={430}
        width={180}
        label="Git repository"
        sublabel="Helm charts · values"
        glyph={GitBranch}
      />
      <Node
        x={760}
        y={272}
        width={180}
        label="Container registry"
        sublabel="versioned images"
        glyph={Package}
      />
    </DiagramFrame>
  );
}
