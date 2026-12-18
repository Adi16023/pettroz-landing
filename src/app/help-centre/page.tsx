import type { Metadata } from "next";
import { pageMeta, pageSeo } from "@/lib/seo";
import { Suspense } from "react";
import { ResourcesBrowse } from "@/components/resources-browse";
import { Section } from "@/components/ui";
import { fetchBlogPosts } from "@/lib/blog";

export const metadata: Metadata = pageMeta("/help-centre", pageSeo["/help-centre"]);
export const revalidate = 60;

export default async function HelpCentrePage() {
  const posts = await fetchBlogPosts("article");

  return (
    <Section className="pt-16 lg:pt-20">
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading articles…</p>}>
        <ResourcesBrowse posts={posts} basePath="/help-centre" title="Help Centre" />
      </Suspense>
    </Section>
  );
}
