import type { LucideIcon } from "lucide-react";

import { TechIcon } from "@/components/shared/tech-icon";
import { cn } from "@/lib/utils";

/*
 * Lightweight SVG building blocks for architecture diagrams.
 *
 * - Pure server-rendered SVG; no visualization library.
 * - Colors come from theme tokens (--diagram-*) so diagrams follow light/dark.
 * - Coordinates are in viewBox units; the frame scales responsively.
 */

export type Point = readonly [number, number];

/* ------------------------------------------------------------------ */
/* Frame                                                               */
/* ------------------------------------------------------------------ */

interface DiagramFrameProps {
  title: string;
  description: string;
  /** Plain-text inventory of components, exposed to assistive tech. */
  components: readonly string[];
  viewBox: { width: number; height: number };
  /** Minimum rendered width before the diagram scrolls horizontally. */
  minWidth?: number;
  caption?: string;
  className?: string;
  children: React.ReactNode;
}

export function DiagramFrame({
  title,
  description,
  components,
  viewBox,
  minWidth = 720,
  caption,
  className,
  children,
}: DiagramFrameProps) {
  const id = slugId(title);
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-diagram-canvas",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-5">
        <p className="eyebrow truncate">{title}</p>
        <p className="shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
          Representative
          <span className="hidden sm:inline"> architecture</span>
        </p>
      </div>
      <p className="border-b border-border px-4 py-2 text-[11px] text-subtle-foreground md:hidden" aria-hidden>
        Swipe to explore the full diagram →
      </p>
      <div
        className="diagram-grid overflow-x-auto overscroll-x-contain"
        tabIndex={0}
        role="region"
        aria-label={`${title} diagram, scrollable`}
      >
        <svg
          viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
          role="img"
          aria-labelledby={`${id}-title ${id}-desc`}
          className="block h-auto w-full font-sans"
          style={{ minWidth }}
        >
          <title id={`${id}-title`}>{title}</title>
          <desc id={`${id}-desc`}>
            {description} Components: {components.join(", ")}.
          </desc>
          {children}
        </svg>
      </div>
      <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">
        {caption ?? description}{" "}
        <span className="text-subtle-foreground">
          Illustrative of the implementation approach, not an exact production
          topology.
        </span>
      </figcaption>
    </figure>
  );
}

function slugId(value: string): string {
  return `diagram-${value.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

/* ------------------------------------------------------------------ */
/* Boundary                                                            */
/* ------------------------------------------------------------------ */

interface BoundaryProps {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  sublabel?: string;
  variant?: "solid" | "dashed";
  icon?: string;
}

/** A grouping region such as a cloud account, VPC, cluster or namespace. */
export function Boundary({
  x,
  y,
  width,
  height,
  label,
  sublabel,
  variant = "solid",
  icon,
}: BoundaryProps) {
  const textX = x + (icon ? 34 : 14);
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={14}
        className={cn(
          "stroke-diagram-boundary",
          variant === "solid" ? "fill-background/40" : "fill-none",
        )}
        strokeWidth={1}
        strokeDasharray={variant === "dashed" ? "5 5" : undefined}
      />
      {icon && (
        <svg x={x + 13} y={y + 11} width={15} height={15}>
          <TechIcon name={icon} className="size-full" />
        </svg>
      )}
      <text
        x={textX}
        y={y + 23}
        className="fill-diagram-label text-[11px] font-medium tracking-[0.04em] uppercase"
      >
        {label}
        {sublabel && (
          <tspan className="fill-diagram-label/70 font-normal normal-case">
            {"  ·  "}
            {sublabel}
          </tspan>
        )}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Node                                                                */
/* ------------------------------------------------------------------ */

interface NodeProps {
  x: number;
  y: number;
  width: number;
  height?: number;
  label: string;
  sublabel?: string;
  /** Technology name resolved through TechIcon. */
  icon?: string;
  /** Generic glyph for non-technology nodes (users, repositories, alerts). */
  glyph?: LucideIcon;
  emphasis?: boolean;
}

export function Node({
  x,
  y,
  width,
  height = 52,
  label,
  sublabel,
  icon,
  glyph: Glyph,
  emphasis = false,
}: NodeProps) {
  const hasIcon = Boolean(icon || Glyph);
  const textX = x + (hasIcon ? 38 : 14);
  const cy = y + height / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={10}
        className={cn(
          "fill-diagram-node",
          emphasis ? "stroke-brand" : "stroke-diagram-node-border",
        )}
        strokeWidth={emphasis ? 1.25 : 1}
      />
      {hasIcon && (
        <svg x={x + 12} y={cy - 9} width={18} height={18}>
          {icon ? (
            <TechIcon name={icon} className="size-full" />
          ) : (
            Glyph && (
              <Glyph
                className="size-full text-diagram-label"
                strokeWidth={1.75}
                aria-hidden
              />
            )
          )}
        </svg>
      )}
      <text
        x={textX}
        y={sublabel ? cy - 3 : cy + 4.5}
        className="fill-foreground text-[13px] font-medium"
      >
        {label}
      </text>
      {sublabel && (
        <text
          x={textX}
          y={cy + 13}
          className="fill-diagram-label text-[11px]"
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Edge                                                                */
/* ------------------------------------------------------------------ */

interface EdgeProps {
  points: readonly Point[];
  /** Animated directional flow (request or data path). */
  flow?: boolean;
  /** Dashed control-plane or asynchronous relationship. */
  dashed?: boolean;
  label?: string;
  /** Position of the label; defaults to the midpoint of the longest segment. */
  labelAt?: Point;
  arrow?: "end" | "both" | "none";
}

const CORNER_RADIUS = 8;
const ARROW_SIZE = 6;

/** Orthogonal connector with rounded corners and computed arrowheads. */
export function Edge({
  points,
  flow = false,
  dashed = false,
  label,
  labelAt,
  arrow = "end",
}: EdgeProps) {
  const d = roundedPath(points);
  const end = points[points.length - 1];
  const beforeEnd = points[points.length - 2];
  const start = points[0];
  const afterStart = points[1];
  const labelPoint = labelAt ?? longestSegmentMidpoint(points);

  return (
    <g>
      <path
        d={d}
        fill="none"
        className="stroke-diagram-edge"
        strokeWidth={1.25}
        strokeDasharray={dashed ? "4 4" : undefined}
      />
      {flow && (
        <path
          d={d}
          fill="none"
          className="diagram-flow stroke-brand"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      )}
      {arrow !== "none" && (
        <Arrowhead from={beforeEnd} to={end} highlight={flow} />
      )}
      {arrow === "both" && (
        <Arrowhead from={afterStart} to={start} highlight={flow} />
      )}
      {label && <EdgeLabel point={labelPoint} text={label} />}
    </g>
  );
}

function Arrowhead({
  from,
  to,
  highlight,
}: {
  from: Point;
  to: Point;
  highlight: boolean;
}) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const spread = Math.PI / 7;
  const left: Point = [
    to[0] - ARROW_SIZE * Math.cos(angle - spread),
    to[1] - ARROW_SIZE * Math.sin(angle - spread),
  ];
  const right: Point = [
    to[0] - ARROW_SIZE * Math.cos(angle + spread),
    to[1] - ARROW_SIZE * Math.sin(angle + spread),
  ];
  return (
    <path
      d={`M${left[0]},${left[1]} L${to[0]},${to[1]} L${right[0]},${right[1]} Z`}
      className={highlight ? "fill-brand" : "fill-diagram-edge"}
    />
  );
}

export function EdgeLabel({ point, text }: { point: Point; text: string }) {
  const width = text.length * 6.1 + 14;
  return (
    <g>
      <rect
        x={point[0] - width / 2}
        y={point[1] - 9}
        width={width}
        height={18}
        rx={9}
        className="fill-diagram-canvas stroke-diagram-node-border"
        strokeWidth={0.75}
      />
      <text
        x={point[0]}
        y={point[1] + 3.5}
        textAnchor="middle"
        className="fill-diagram-label font-mono text-[10px]"
      >
        {text}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */

function roundedPath(points: readonly Point[]): string {
  if (points.length < 2) return "";
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    const [nx, ny] = points[i + 1];
    const inLen = Math.hypot(cx - px, cy - py);
    const outLen = Math.hypot(nx - cx, ny - cy);
    const r = Math.min(CORNER_RADIUS, inLen / 2, outLen / 2);
    const ax = cx - ((cx - px) / inLen) * r;
    const ay = cy - ((cy - py) / inLen) * r;
    const bx = cx + ((nx - cx) / outLen) * r;
    const by = cy + ((ny - cy) / outLen) * r;
    d += ` L${ax},${ay} Q${cx},${cy} ${bx},${by}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last[0]},${last[1]}`;
}

function longestSegmentMidpoint(points: readonly Point[]): Point {
  let best: Point = points[0];
  let bestLength = -1;
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[i + 1];
    const length = Math.hypot(bx - ax, by - ay);
    if (length > bestLength) {
      bestLength = length;
      best = [(ax + bx) / 2, (ay + by) / 2];
    }
  }
  return best;
}
