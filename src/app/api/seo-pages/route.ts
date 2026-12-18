import { seoRegistry } from "@/lib/seo-registry";

export const revalidate = 60;

// Read by the Fintoz admin (Website SEO) so its list always matches the pages that are really live.
const ALLOWED_ORIGINS = new Set([
  "https://admin.fintoz.co",
  "https://petrozz.fintoz.co",
  "http://localhost:3000",
  "http://localhost:3001",
]);

export async function GET(request: Request) {
  const origin = request.headers.get("origin") ?? "";
  const headers: Record<string, string> = { "Cache-Control": "public, max-age=30, stale-while-revalidate=120", Vary: "Origin" };
  if (ALLOWED_ORIGINS.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return Response.json({ pages: await seoRegistry() }, { headers });
}
