import { TechIcon } from "@/components/shared/tech-icon";

const NODES = [0, 1, 2] as const;
/** Pod states per worker node: true = newly rolled-out replica. */
const PODS: readonly (readonly boolean[])[] = [
  [true, true, false],
  [true, false, false],
  [true, true, true],
];

function Icon({
  name,
  x,
  y,
  size = 16,
}: {
  name: string;
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <svg x={x} y={y} width={size} height={size}>
      <TechIcon name={name} className="size-full" />
    </svg>
  );
}

/**
 * Compact, decorative Kubernetes illustration for the hero: ingress fans out
 * to pods across worker nodes while Argo CD reconciles from Git.
 */
export function HeroIllustration() {
  return (
    <figure className="relative">
      <svg
        viewBox="0 0 440 420"
        role="img"
        aria-labelledby="hero-illustration-title"
        className="h-auto w-full font-sans"
      >
        <title id="hero-illustration-title">
          Representative Kubernetes architecture: an ingress routes traffic to pods on
          three worker nodes, while Argo CD reconciles cluster state from Git.
        </title>

        {/* Ingress */}
        <rect
          x={150}
          y={8}
          width={140}
          height={40}
          rx={20}
          className="fill-diagram-node stroke-brand"
          strokeWidth={1.25}
        />
        <Icon name="Nginx" x={168} y={20} />
        <text x={192} y={32.5} className="fill-foreground text-[12.5px] font-medium">
          Ingress
        </text>

        {/* Cluster boundary */}
        <rect
          x={10}
          y={80}
          width={420}
          height={236}
          rx={18}
          className="fill-background/50 stroke-diagram-boundary"
          strokeWidth={1}
        />
        <Icon name="Kubernetes" x={236} y={94} size={15} />
        <text
          x={257}
          y={106}
          className="fill-diagram-label text-[10.5px] font-medium tracking-[0.06em] uppercase"
        >
          Cluster
        </text>

        {NODES.map((n) => {
          const x = 30 + n * 134;
          const cx = x + 57;
          return (
            <g key={n}>
              {/* traffic from ingress */}
              <path
                d={`M220,48 L220,64 Q220,68 ${cx > 220 ? 224 : cx < 220 ? 216 : 220},68 L${cx},68 L${cx},128`}
                fill="none"
                className="stroke-diagram-edge"
                strokeWidth={1.1}
              />
              <path
                d={`M220,48 L220,64 Q220,68 ${cx > 220 ? 224 : cx < 220 ? 216 : 220},68 L${cx},68 L${cx},128`}
                fill="none"
                className="diagram-flow stroke-brand"
                strokeWidth={1.4}
              />
              <rect
                x={x}
                y={128}
                width={114}
                height={168}
                rx={12}
                className="fill-diagram-node stroke-diagram-node-border"
                strokeWidth={1}
              />
              <text
                x={x + 12}
                y={148}
                className="fill-diagram-label font-mono text-[9.5px]"
              >{`node-${n + 1}`}</text>
              {PODS[n].map((updated, p) => (
                <g key={p}>
                  <rect
                    x={x + 12}
                    y={160 + p * 42}
                    width={90}
                    height={32}
                    rx={8}
                    className={
                      updated
                        ? "fill-brand/10 stroke-brand/60"
                        : "fill-diagram-canvas stroke-diagram-node-border"
                    }
                    strokeWidth={1}
                  />
                  <Icon name="Docker" x={x + 20} y={168 + p * 42} size={14} />
                  <text
                    x={x + 40}
                    y={180 + p * 42}
                    className="fill-foreground text-[10.5px]"
                  >
                    {updated ? "pod · v2" : "pod · v1"}
                  </text>
                </g>
              ))}
            </g>
          );
        })}

        {/* GitOps loop */}
        <path
          d="M110,368 L110,330 L220,330 L220,316"
          fill="none"
          className="stroke-diagram-edge"
          strokeWidth={1.1}
          strokeDasharray="4 4"
        />
        <path
          d="M216.5,322 L220,316 L223.5,322"
          fill="none"
          className="stroke-diagram-edge"
          strokeWidth={1.1}
        />
        <path
          d="M262,388 L178,388"
          fill="none"
          className="stroke-diagram-edge"
          strokeWidth={1.1}
          strokeDasharray="4 4"
        />
        <path
          d="M184,384.5 L178,388 L184,391.5"
          fill="none"
          className="stroke-diagram-edge"
          strokeWidth={1.1}
        />

        <rect
          x={40}
          y={368}
          width={138}
          height={40}
          rx={12}
          className="fill-diagram-node stroke-brand"
          strokeWidth={1.25}
        />
        <Icon name="Argo CD" x={54} y={380} />
        <text x={78} y={392.5} className="fill-foreground text-[12px] font-medium">
          Argo CD
        </text>

        <rect
          x={262}
          y={368}
          width={138}
          height={40}
          rx={12}
          className="fill-diagram-node stroke-diagram-node-border"
          strokeWidth={1}
        />
        <Icon name="Git" x={276} y={380} />
        <text x={300} y={392.5} className="fill-foreground text-[12px] font-medium">
          Git · Helm
        </text>
      </svg>
      <figcaption className="mt-3 text-center font-mono text-[10.5px] tracking-wide text-subtle-foreground">
        Representative architecture · rolling update in progress
      </figcaption>
    </figure>
  );
}
