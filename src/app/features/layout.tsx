import type { Metadata } from "next";
import { pageMeta, pageSeo } from "@/lib/seo";
import { withSeo } from "@/lib/seo-overrides";

export const generateMetadata = (): Promise<Metadata> => withSeo("/features", pageMeta("/features", pageSeo["/features"]));

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
