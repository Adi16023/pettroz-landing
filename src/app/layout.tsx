import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RouteScroll } from "@/components/route-scroll";
import { SiteFooter } from "@/components/site-footer";
import { FintozHeader } from "@/components/fintoz-header";
// import { SiteHeader } from "@/components/site-header"; // previous header, replaced by FintozHeader
import { brand } from "@/lib/content";
import "./globals.css";
import "./home-fintoz.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Fintoz builds business software with two products: Petrozz for petrol pump management, and Amigozz Attendance & Payroll for any business.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${inter.className}`}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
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
