import type { Metadata } from "next";
import { noIndex, pageMeta } from "@/lib/seo";
import { withSeo } from "@/lib/seo-overrides";

// Account creation flow: not a landing page, so keep it out of search results.
export const generateMetadata = (): Promise<Metadata> => withSeo("/signup", pageMeta(
  "/signup",
  { title: "Create Your Account | Fintoz", description: "Create your Fintoz account to get started with Petrozz or Amigozz." },
  noIndex,
));

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
