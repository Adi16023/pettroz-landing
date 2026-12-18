import type { Metadata } from "next";
import { connection } from "next/server";
import { BLOG_API_URL } from "@/lib/blog";

/** What an admin can change for one page of fintoz.co (Admin > Website SEO). Empty fields mean "use the default". */
export type SeoOverride = {
  title?: string;
  description?: string;
  url?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noindex?: boolean;
};

export type SeoOverrides = Record<string, SeoOverride>;

let cache: { at: number; pages: SeoOverrides } | null = null;
const FRESH_MS = 30_000;

/**
 * Server-only: the admin's overrides. Read on every request (so an edit shows within about 30 seconds without a redeploy),
 * kept in memory between requests, and never blocking a page for long: if the lookup fails, the last good copy
 * (or the built-in defaults) is used.
 */
export async function fetchSeoOverrides(): Promise<SeoOverrides> {
  // Always render per request, so an admin edit never waits for a redeploy.
  await connection();
  if (cache && Date.now() - cache.at < FRESH_MS) return cache.pages;
  try {
    const response = await fetch(`${BLOG_API_URL}/api/public/seo`, { cache: "no-store", signal: AbortSignal.timeout(2500) });
    if (!response.ok) throw new Error("seo lookup failed");
    const data = (await response.json()) as { pages?: SeoOverrides };
    const pages = data.pages && typeof data.pages === "object" ? data.pages : {};
    cache = { at: Date.now(), pages };
    return pages;
  } catch {
    // Retry soon, but not on every request while the API is down.
    cache = { at: Date.now() - FRESH_MS + 5_000, pages: cache?.pages ?? {} };
    return cache.pages;
  }
}

/** The address a page is reached at: its custom address when one is set. */
export function publicPath(overrides: SeoOverrides, path: string) {
  return overrides[path]?.url || path;
}

/** Layer the admin's edits for `path` on top of the metadata a page already built. */
export async function withSeo(path: string, base: Metadata | Promise<Metadata>): Promise<Metadata> {
  const [metadata, overrides] = await Promise.all([base, fetchSeoOverrides()]);
  const o = overrides[path];
  if (!o) return metadata;

  const next: Metadata = { ...metadata };
  const address = o.url || path;
  const openGraph = { ...(metadata.openGraph ?? {}) } as Record<string, unknown>;
  const twitter = { ...(metadata.twitter ?? {}) } as Record<string, unknown>;

  if (o.title) {
    next.title = { absolute: o.title };
    openGraph.title = o.title;
    twitter.title = o.title;
  }
  if (o.description) {
    next.description = o.description;
    openGraph.description = o.description;
    twitter.description = o.description;
  }
  if (o.ogTitle) {
    openGraph.title = o.ogTitle;
    twitter.title = o.ogTitle;
  }
  if (o.ogDescription) {
    openGraph.description = o.ogDescription;
    twitter.description = o.ogDescription;
  }
  if (o.ogImage) {
    openGraph.images = [{ url: o.ogImage }];
    twitter.images = [o.ogImage];
    twitter.card = "summary_large_image";
  }
  if (o.url) {
    next.alternates = { ...(metadata.alternates ?? {}), canonical: address };
    openGraph.url = address;
  }
  if (o.noindex) next.robots = { index: false, follow: false };

  next.openGraph = openGraph as Metadata["openGraph"];
  next.twitter = twitter as Metadata["twitter"];
  return next;
}
