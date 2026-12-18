import type { Metadata } from "next";
import { jsonLd, pageMeta, pageSeo, productLd } from "@/lib/seo";
import { withSeo } from "@/lib/seo-overrides";
import Link from "next/link";
import { ArrowUpRight, Building2, Check, MapPin, Wallet } from "@/lib/icons";
import { AttendanceCapabilities } from "@/components/attendance-capabilities";
import { AttendancePreview } from "@/components/product-preview";
import { ButtonLink, CtaBand, H1, Kicker, Lead, Section } from "@/components/ui";
import { products, solutions } from "@/lib/content";

export const generateMetadata = (): Promise<Metadata> => withSeo("/products/amigozz", pageMeta("/products/amigozz", pageSeo["/products/amigozz"]));

const people = [
  {
    Icon: MapPin,
    title: "Attendance you can verify.",
    description: "Check-ins carry GPS, geofencing and selfie or face verification, so attendance reflects who was where.",
    links: [{ slug: "gps-geofencing", label: "GPS & geofencing" }, { slug: "selfie-face", label: "Selfie & face" }],
  },
  {
    Icon: Wallet,
    title: "Pay that follows the work.",
    description: "Salaries, payslips, advances and overtime are built from attendance and leave, so month-end is a review, not a rebuild.",
    links: [{ slug: "payroll", label: "Payroll" }, { slug: "overtime", label: "Overtime" }],
  },
  {
    Icon: Building2,
    title: "One branch or many.",
    description: "Run company-wide policies with branch managers, separate locations and role-based access to the records each person needs.",
    links: [{ slug: "employee-management", label: "Employee records" }, { slug: "employee-app", label: "Employee app" }],
  },
];

export default function AttendanceProductPage() {
  const audiences = solutions.filter((s) => s.product === "attendance");
  return (
    <div className="theme-amigozz">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            productLd({
              name: "Amigozz",
              path: "/products/amigozz",
              category: "BusinessApplication",
              description: pageSeo["/products/amigozz"].description,
            }),
          ),
        }}
      />
      <Section className="grid items-center gap-10 pt-16 lg:grid-cols-2 lg:gap-16">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/amigozz-logo.svg" alt="Amigozz, attendance and payroll by Fintoz" className="mb-6 h-14 w-auto" />
          <Kicker>{products.attendance.heroKicker}</Kicker>
          <H1>{products.attendance.hero}</H1>
          <Lead>{products.attendance.description}</Lead>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/book-demo">Book Free Demo</ButtonLink>
            <ButtonLink href="/features" variant="navy">
              Explore Features
            </ButtonLink>
          </div>
        </div>
        <div id="showcase" className="min-w-0 rounded-3xl bg-[linear-gradient(135deg,#dbe8fd_0%,#eaf1fd_55%,#f3f6fb_100%)] p-4 sm:p-6">
          <AttendancePreview animated />
        </div>
      </Section>
      <Section id="workforce">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="section-title max-w-2xl">Every punch, shift<br />and payslip. In one place.</h2>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">Attendance, scheduling, leave and pay share one record, so the numbers match from the first check-in to the last payslip.</p>
        </div>
        <AttendanceCapabilities />
      </Section>
      <Section className="pt-0">
        <h2 className="section-title max-w-2xl">Keep the people side<br />just as clear.</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-[4vw]">
          {people.map(({ Icon, title, description, links }) => (
            <div key={title} className="border-t border-navy/15 pt-6">
              <Icon aria-hidden="true" className="mb-5 size-7 text-primary" />
              <h3 className="text-xl font-semibold tracking-tight text-navy">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
              <div className="mt-5 flex flex-wrap gap-x-5">
                {links.map(({ slug, label }) => (
                  <Link key={slug} href={`/features/${slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary">
                    {label}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section className="bg-[#e7effc]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[8vw]">
          <div>
            <h2 className="section-title max-w-xl">Built for any team,<br />not just petrol pumps.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">Amigozz is a standalone workforce platform. Use it for an office, shop, factory, restaurant, warehouse or petrol pump. No Petrozz subscription is required.</p>
            <p className="mt-4 max-w-lg text-xs leading-6 text-muted-foreground">Location and biometric data are collected with appropriate permissions, consent and retention controls. Statutory payroll follows current regulations and your configured rules.</p>
            <ButtonLink href="/pricing" variant="navy" className="mt-6">
              See plans
            </ButtonLink>
          </div>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:content-center">
            {audiences.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="group flex items-start gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                  <span>
                    <span className="block text-base font-semibold text-navy group-hover:text-primary">{s.name}</span>
                    <span className="mt-1 block text-sm leading-6 text-navy/65">{s.blurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBand
        title="Stop managing attendance manually."
        text="See check-ins, shifts, leave and payroll working together with our team."
        primary={{ href: "/book-demo", label: "Book Attendance Demo" }}
        secondary={{ href: "/contact", label: "Contact Sales" }}
      />
    </div>
  );
}
