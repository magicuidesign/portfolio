import type { DiagramKey } from "@/types/portfolio";

import { DeliveryPipelineDiagram } from "./delivery-pipeline";
import { HybridNetworkDiagram } from "./hybrid-network";
import { IacStandardizationDiagram } from "./iac-standardization";
import { KubernetesPlatformDiagram } from "./kubernetes-platform";
import { ObservabilityDiagram } from "./observability";
import { TerraformMultiCloudDiagram } from "./terraform-multicloud";

type DiagramComponent = (props: { className?: string }) => React.ReactElement;

/** Maps serializable diagram keys (stored in project data) to components. */
export const diagrams: Record<DiagramKey, DiagramComponent> = {
  "kubernetes-platform": KubernetesPlatformDiagram,
  "terraform-multicloud": TerraformMultiCloudDiagram,
  "delivery-pipeline": DeliveryPipelineDiagram,
  observability: ObservabilityDiagram,
  "hybrid-network": HybridNetworkDiagram,
  "iac-standardization": IacStandardizationDiagram,
};

export function ArchitectureDiagram({
  diagram,
  className,
}: {
  diagram: DiagramKey;
  className?: string;
}) {
  const Diagram = diagrams[diagram];
  return <Diagram className={className} />;
}
