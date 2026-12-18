import type { Metadata } from "next";
import { pageMeta, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/features", pageSeo["/features"]);

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
