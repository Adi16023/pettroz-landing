import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Custom page addresses set in Admin > Website SEO.
 * - A custom address (/pricing-plans) shows the page that lives at its real path (/pricing).
 * - The real path redirects to the custom address, so there is one public address per page.
 */
const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? process.env.PETROZZ_API_URL ?? "https://petroz-backend.onrender.com").replace(/\/+$/, "");
const FRESH_MS = 30_000;

type Aliases = { at: number; byCustom: Map<string, string>; byPath: Map<string, string> };
let aliases: Aliases | null = null;

async function loadAliases(): Promise<Aliases> {
  if (aliases && Date.now() - aliases.at < FRESH_MS) return aliases;
  try {
    const response = await fetch(`${API_BASE}/api/public/seo`, { cache: "no-store", signal: AbortSignal.timeout(1500) });
    if (!response.ok) throw new Error("seo lookup failed");
    const data = (await response.json()) as { pages?: Record<string, { url?: string }> };
    const byCustom = new Map<string, string>();
    const byPath = new Map<string, string>();
    for (const [path, page] of Object.entries(data.pages ?? {})) {
      if (page.url) {
        byCustom.set(page.url, path);
        byPath.set(path, page.url);
      }
    }
    aliases = { at: Date.now(), byCustom, byPath };
  } catch {
    aliases = { at: Date.now() - FRESH_MS + 5_000, byCustom: aliases?.byCustom ?? new Map(), byPath: aliases?.byPath ?? new Map() };
  }
  return aliases;
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  if (pathname === "/") return NextResponse.next();
  const { byCustom, byPath } = await loadAliases();

  const real = byCustom.get(pathname);
  if (real) {
    const url = request.nextUrl.clone();
    url.pathname = real;
    return NextResponse.rewrite(url);
  }
  const custom = byPath.get(pathname);
  if (custom) {
    const url = request.nextUrl.clone();
    url.pathname = custom;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  // Pages only: skip framework files, the API and anything with a file extension.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
