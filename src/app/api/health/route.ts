/**
 * Liveness endpoint for container orchestrators and load balancers.
 * Intentionally dependency-free: it reports that the Node process is serving.
 */
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    { status: "ok", uptime: Math.round(process.uptime()) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
