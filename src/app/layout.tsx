import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RouteScroll } from "@/components/route-scroll";
import { SiteFooter } from "@/components/site-footer";
import { FintozHeader } from "@/components/fintoz-header";
// import { SiteHeader } from "@/components/site-header"; // previous header, replaced by FintozHeader
import { brand } from "@/lib/content";
import { jsonLd, organizationLd, pageSeo, SITE_NAME, SITE_URL, websiteLd } from "@/lib/seo";
import "./globals.css";
import "./home-fintoz.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: pageSeo["/"].title,
    template: `%s | ${brand.name}`,
  },
  description: pageSeo["/"].description,
  applicationName: SITE_NAME,
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    title: pageSeo["/"].title,
    description: pageSeo["/"].description,
  },
  twitter: { card: "summary", title: pageSeo["/"].title, description: pageSeo["/"].description },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${inter.className}`}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(websiteLd) }} />
        <RouteScroll />
        <a href="#main-content" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-navy px-5 py-3 text-sm text-white focus:translate-y-0">
          Skip to content
        </a>
        {/* <SiteHeader /> (previous header) */}
        <FintozHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
