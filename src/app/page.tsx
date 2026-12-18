import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/lib/icons";
import { HomeFaq } from "@/components/home-faq";
import { HomeHero } from "@/components/home-hero";
import { HomeStories } from "@/components/home-stories";
import { Section } from "@/components/ui";
import { pageMeta, pageSeo } from "@/lib/seo";
import { withSeo } from "@/lib/seo-overrides";

export const generateMetadata = (): Promise<Metadata> => withSeo("/", pageMeta("/", pageSeo["/"]));

/*
const pumpFeatures = [
  { title: "Sales to daily closing", description: "Bill fuel sales across cash, UPI, card and credit. Reconcile collections and close each shift with a clear DSR.", Icon: Fuel },
  { title: "Stock, from delivery to sale", description: "Track purchases, tank levels, dip readings and stock variation, alongside lubricants and shop inventory.", Icon: Droplets },
  { title: "Customers, credit & loyalty", description: "Manage credit limits, outstanding balances and collections. Reward repeat customers with points and redemptions.", Icon: BookOpen },
  { title: "A clear view of your business", description: "Follow investments, expenses and profit, then compare sales, stock and financial reports across outlets.", Icon: BarChart3 },
];

const attendanceFeatures = [
  { title: "Know who’s at work", description: "Mobile check-ins with GPS, geofencing and selfie or face verification. Connect supported biometric devices too.", Icon: MapPin },
  { title: "Keep every shift covered", description: "Plan rosters, manage leave and holidays, and track overtime without separate registers.", Icon: CalendarDays },
  { title: "Turn hours into accurate pay", description: "Calculate salaries from attendance, leave and overtime. Give employees access to payslips, records and leave requests.", Icon: Wallet },
  { title: "Bring every branch together", description: "Manage teams across locations and review attendance patterns, working hours and payroll reports in one workspace.", Icon: Building2 },
];
*/

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeStories />

      <Section id="faq" className="fz-faq scroll-mt-28 py-14 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-14">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Frequently asked questions</p>
            <h2 className="section-title mt-3">A few things you might be wondering.</h2>
            <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-navy hover:text-primary">
              View all FAQs<ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <HomeFaq />
        </div>
      </Section>
    </>
  );
}
