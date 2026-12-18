import type { Metadata } from "next";
import { noIndex, pageMeta, pageSeo } from "@/lib/seo";
import { withSeo } from "@/lib/seo-overrides";

// Authentication route: titled per the SEO plan, but kept out of search results.
export const generateMetadata = (): Promise<Metadata> => withSeo("/login", pageMeta("/login", pageSeo["/login"], noIndex));

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
