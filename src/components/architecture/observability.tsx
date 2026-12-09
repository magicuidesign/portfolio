import { BellRing, Boxes, Cloud, Server } from "lucide-react";

import { Boundary, DiagramFrame, Edge, Node } from "./primitives";

export function ObservabilityDiagram({ className }: { className?: string }) {
  return (
    <DiagramFrame
      className={className}
      title="Centralized observability"
      description="Workloads, Kubernetes nodes, and managed cloud services emit telemetry. Metrics flow to Prometheus and CloudWatch and are visualized in Grafana, which drives alerting. Logs flow through Logstash into Elasticsearch and are explored in Kibana."
      components={[
        "Applications",
        "Kubernetes nodes",
        "Managed cloud services",
        "Prometheus",
        "AWS CloudWatch",
        "Grafana dashboards",
        "Alerting with incident response runbooks",
        "Logstash",
        "Elasticsearch",
        "Kibana",
      ]}
      viewBox={{ width: 960, height: 440 }}
    >
      <Boundary x={20} y={24} width={190} height={392} label="Workloads" />
      <Boundary x={250} y={24} width={690} height={206} label="Metrics" />
      <Boundary x={250} y={250} width={690} height={166} label="Logs" />

      {/* telemetry bus */}
      <Edge
        points={[
          [195, 98],
          [232, 98],
        ]}
        arrow="none"
      />
      <Edge
        points={[
          [195, 208],
          [232, 208],
        ]}
        arrow="none"
      />
      <Edge
        points={[
          [195, 318],
          [232, 318],
        ]}
        arrow="none"
      />
      <Edge
        points={[
          [232, 92],
          [232, 352],
        ]}
        arrow="none"
      />
      <Edge
        points={[
          [232, 100],
          [270, 100],
        ]}
        flow
      />
      <Edge
        points={[
          [232, 176],
          [270, 176],
        ]}
        flow
      />
      <Edge
        points={[
          [232, 336],
          [270, 336],
        ]}
        flow
      />

      <Edge
        points={[
          [420, 100],
          [457, 100],
          [457, 138],
          [495, 138],
        ]}
        flow
      />
      <Edge
        points={[
          [420, 176],
          [457, 176],
          [457, 138],
          [495, 138],
        ]}
        flow
      />
      <Edge
        points={[
          [645, 138],
          [715, 138],
        ]}
        flow
        label="alert rules"
        labelAt={[680, 116]}
      />
      <Edge
        points={[
          [420, 336],
          [495, 336],
        ]}
        flow
      />
      <Edge
        points={[
          [645, 336],
          [715, 336],
        ]}
        flow
      />

      <Node
        x={35}
        y={72}
        width={160}
        label="Applications"
        sublabel="pods · services"
        glyph={Boxes}
      />
      <Node
        x={35}
        y={182}
        width={160}
        label="Kubernetes nodes"
        sublabel="hosts · containers"
        glyph={Server}
      />
      <Node
        x={35}
        y={292}
        width={160}
        label="Cloud services"
        sublabel="managed resources"
        glyph={Cloud}
      />

      <Node
        x={270}
        y={74}
        width={150}
        label="Prometheus"
        sublabel="scrape · store"
        icon="Prometheus"
      />
      <Node
        x={270}
        y={150}
        width={150}
        label="CloudWatch"
        sublabel="cloud metrics"
        icon="AWS CloudWatch"
      />
      <Node
        x={495}
        y={112}
        width={150}
        label="Grafana"
        sublabel="dashboards"
        icon="Grafana"
        emphasis
      />
      <Node
        x={715}
        y={112}
        width={200}
        label="Alerting"
        sublabel="on-call · runbooks · RCA"
        glyph={BellRing}
      />

      <Node
        x={270}
        y={310}
        width={150}
        label="Logstash"
        sublabel="ingest · parse"
        icon="Logstash"
      />
      <Node
        x={495}
        y={310}
        width={150}
        label="Elasticsearch"
        sublabel="index · search"
        icon="Elasticsearch"
      />
      <Node
        x={715}
        y={310}
        width={200}
        label="Kibana"
        sublabel="log exploration"
        icon="Kibana"
      />
    </DiagramFrame>
  );
}
