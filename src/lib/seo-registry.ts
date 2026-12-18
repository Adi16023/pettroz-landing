import { fetchBlogPosts } from "@/lib/blog";
import { allFeatures, fuelStationBrands, solutions } from "@/lib/content";
import { brandSeo, featureSeo, pageSeo, solutionSeo } from "@/lib/seo";

export type SeoRegistryPage = {
  path: string;
  label: string;
  group: string;
  title: string;
  description: string;
  /** Hidden from search by default (sign-in and sign-up). */
  noindex?: boolean;
};

const FIXED: { path: keyof typeof pageSeo | "/signup"; label: string; group: string; noindex?: boolean }[] = [
  { path: "/", label: "Home", group: "Main" },
  { path: "/products", label: "Products", group: "Main" },
  { path: "/products/petrozz", label: "Petrozz", group: "Main" },
  { path: "/products/amigozz", label: "Amigozz", group: "Main" },
  { path: "/features", label: "Features", group: "Main" },
  { path: "/solutions", label: "Solutions", group: "Main" },
  { path: "/pricing", label: "Pricing", group: "Main" },
  { path: "/about", label: "About", group: "Main" },
  { path: "/book-demo", label: "Book a demo", group: "Main" },
  { path: "/contact", label: "Contact", group: "Main" },
  { path: "/faq", label: "FAQ", group: "Help" },
  { path: "/resources", label: "Resources (blog)", group: "Help" },
  { path: "/help-centre", label: "Help centre", group: "Help" },
  { path: "/video-tutorials", label: "Video tutorials", group: "Help" },
  { path: "/privacy-policy", label: "Privacy policy", group: "Legal and account" },
  { path: "/terms", label: "Terms", group: "Legal and account" },
  { path: "/refund-policy", label: "Refund policy", group: "Legal and account" },
  { path: "/cookie-policy", label: "Cookie policy", group: "Legal and account" },
  { path: "/login", label: "Log in", group: "Legal and account", noindex: true },
  { path: "/signup", label: "Sign up", group: "Legal and account", noindex: true },
];

const SIGNUP_DEFAULT = {
  title: "Create Your Account | Fintoz",
  description: "Create your Fintoz account to get started with Petrozz or Amigozz.",
};

/** Every public page of fintoz.co with the title and description it ships with today. */
export async function seoRegistry(): Promise<SeoRegistryPage[]> {
  const pages: SeoRegistryPage[] = FIXED.map(({ path, label, group, noindex }) => {
    const entry = path === "/signup" ? SIGNUP_DEFAULT : pageSeo[path as keyof typeof pageSeo];
    return { path, label, group, title: entry.title, description: entry.description, ...(noindex ? { noindex } : {}) };
  });

  for (const feature of allFeatures) {
    const seo = featureSeo[feature.slug];
    const brandName = feature.product === "pump" ? "Petrozz" : "Amigozz";
    pages.push({
      path: `/features/${feature.slug}`,
      label: feature.name,
      group: feature.product === "pump" ? "Petrozz features" : "Amigozz features",
      title: seo?.title ?? `${feature.name} | ${brandName}`,
      description: seo?.description ?? feature.intro,
    });
  }

  for (const solution of solutions) {
    const seo = solutionSeo[solution.slug];
    pages.push({
      path: `/solutions/${solution.slug}`,
      label: solution.name,
      group: "Solutions",
      title: seo?.title ?? solution.name,
      description: seo?.description ?? solution.blurb,
    });
  }

  for (const brand of fuelStationBrands) {
    const seo = brandSeo(brand.name);
    pages.push({ path: `/solutions/${brand.slug}`, label: brand.name, group: "Fuel brand pages", title: seo.title, description: seo.description });
  }

  const [articles, blogs] = await Promise.all([fetchBlogPosts("article"), fetchBlogPosts("blog")]);
  for (const post of articles) {
    pages.push({ path: `/help-centre/${post.slug}`, label: post.title, group: "Help centre articles", title: post.title, description: post.excerpt?.trim() ?? "" });
  }
  for (const post of blogs) {
    pages.push({ path: `/resources/${post.slug}`, label: post.title, group: "Blog posts", title: post.title, description: post.excerpt?.trim() ?? "" });
  }

  const seen = new Set<string>();
  return pages.filter((page) => (seen.has(page.path) ? false : (seen.add(page.path), true)));
}
