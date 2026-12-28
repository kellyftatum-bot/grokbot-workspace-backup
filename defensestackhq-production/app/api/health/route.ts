export function GET() {
  return Response.json(
    { ok: true, service: "defensestack" },
    { status: 200, headers: { "cache-control": "no-store" } },
  );
}
