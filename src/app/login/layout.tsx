import type { Metadata } from "next";
import { noIndex, pageMeta, pageSeo } from "@/lib/seo";

// Authentication route: titled per the SEO plan, but kept out of search results.
export const metadata: Metadata = pageMeta("/login", pageSeo["/login"], noIndex);

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
