import type { MetadataRoute } from "next";
import { allFeatures, solutions } from "@/lib/content";
import { fetchBlogPosts } from "@/lib/blog";
import { fetchSeoOverrides, publicPath } from "@/lib/seo-overrides";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://fintoz.co";
  const [blogs, articles, overrides] = await Promise.all([
    fetchBlogPosts("blog"),
    fetchBlogPosts("article"),
    fetchSeoOverrides(),
  ]);
  const paths = [
    "",
    "/products",
    "/products/petrozz",
    "/products/amigozz",
    "/features",
    "/solutions",
    "/pricing",
    "/about",
    "/book-demo",
    "/contact",
    "/faq",
    "/help-centre",
    "/video-tutorials",
    "/resources",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/cookie-policy",
    ...allFeatures.map((f) => `/features/${f.slug}`),
    ...solutions.map((s) => `/solutions/${s.slug}`),
    ...articles.map((a) => `/help-centre/${a.slug}`),
    ...blogs.map((p) => `/resources/${p.slug}`),
  ];
  // Pages hidden from search leave the sitemap; pages with a custom address list that address.
  return paths
    .filter((path) => !overrides[path || "/"]?.noindex)
    .map((path) => ({ url: `${base}${path ? publicPath(overrides, path) : ""}` }));
}
