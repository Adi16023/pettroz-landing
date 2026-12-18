import type { Metadata } from "next";
import { pageMeta, pageSeo } from "@/lib/seo";
import { withSeo } from "@/lib/seo-overrides";
import Link from "next/link";
import { ArrowUpRight, Cash, ShieldCheck, Headset, Layers } from "@/lib/icons";
import { HomeFaq } from "@/components/home-faq";
import { PricingPlans } from "@/components/pricing-plans";
import { CtaBand, Section } from "@/components/ui";
import { pricingFaqs } from "@/lib/content";

export const generateMetadata = (): Promise<Metadata> => withSeo("/pricing", pageMeta("/pricing", pageSeo["/pricing"]));

const included = [
  { Icon: Cash, title: "Monthly or annual billing", text: "Plans are billed in INR, with monthly and annual options. Billing terms are confirmed before you subscribe." },
  { Icon: ShieldCheck, title: "Role-based access", text: "Decide who sees what, from a station cashier to a branch manager to the owner." },
  { Icon: Headset, title: "Support from our team", text: "Help with setup and everyday questions, with priority support on larger plans." },
  { Icon: Layers, title: "Add-ons and upgrades", text: "Start with what you need and add modules, outlets or teams as you grow." },
];

export default function PricingPage() {
  return (
    <>
      <Section className="pt-16 text-center lg:pt-20">
        <p className="text-sm font-medium text-muted-foreground">Pricing</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl leading-[1.06] font-semibold tracking-[-0.05em] text-balance text-navy sm:text-5xl lg:text-6xl">
          Compare and select a plan that meets your business needs.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-[1.8] text-muted-foreground sm:text-lg">
          Pick the product, then the plan that fits. Final prices and entitlements are confirmed with our team.
        </p>
      </Section>

      <Section className="pt-4 lg:pt-6">
        <PricingPlans />
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Optional add-ons, product-specific comparisons and upgrades are available. Billing terms are confirmed before you subscribe.
        </p>
      </Section>

      <Section className="pt-6">
        <h2 className="section-title">All plans include</h2>
        <ul className="mt-10 grid gap-x-16 gap-y-12 sm:grid-cols-2">
          {included.map(({ Icon, title, text }) => (
            <li key={title}>
              <Icon aria-hidden="true" className="size-7 text-navy" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-navy">{title}</h3>
              <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-6">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-14">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Pricing FAQ</p>
            <h2 className="section-title mt-3">Questions about plans and billing.</h2>
            <Link href="/faq?topic=Pricing" className="mt-6 inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-navy hover:text-primary">
              View all FAQs
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <HomeFaq items={pricingFaqs} name="pricing-faq" />
        </div>
      </Section>

      <CtaBand
        title="Not sure which plan fits?"
        text="Tell us about your station or team and we will recommend a plan."
        primary={{ href: "/book-demo", label: "Book a free demo" }}
        secondary={{ href: "/contact", label: "Contact Sales" }}
      />
    </>
  );
}
