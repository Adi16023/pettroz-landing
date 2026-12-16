"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/lib/icons";

const products = [
  {
    id: "petrozz",
    name: "Petrozz",
    logo: "/petrozz-powered-by.svg",
    theme: "theme-petrozz",
    plans: [
      {
        name: "Single Outlet",
        text: "For one station that wants sales, stock and daily closing in order.",
        scope: ["1", "Outlet"],
        points: ["Fuel and shop billing", "DSR and shift closing", "Tank, dip and stock records", "Credit customers and collections"],
      },
      {
        name: "Multi-Outlet",
        text: "For owners comparing performance across several stations.",
        scope: ["Many", "Outlets"],
        featured: true,
        tag: "For growing groups",
        points: ["Everything in Single Outlet", "Outlet-wise dashboards and reports", "Role-based access per outlet", "Attendance & payroll on eligible plans"],
      },
      {
        name: "Enterprise",
        text: "For large networks with their own requirements.",
        scope: ["Custom", "Setup"],
        points: ["Tally, GST and POS reconciliation workflows", "Custom requirements and integrations", "Dedicated onboarding", "Priority support"],
      },
    ],
  },
  {
    id: "amigozz",
    name: "Amigozz",
    logo: "/amigozz-logo.svg",
    theme: "theme-amigozz",
    plans: [
      {
        name: "Small Business",
        text: "For a small team that needs attendance and pay without spreadsheets.",
        scope: ["Small", "Team"],
        points: ["GPS and selfie attendance", "Shifts and leave", "Salary and payslips", "Employee mobile app"],
      },
      {
        name: "Growing Teams",
        text: "For teams adding shifts, overtime and more locations.",
        scope: ["Growing", "Team"],
        featured: true,
        tag: "For growing teams",
        points: ["Everything in Small Business", "Rosters and overtime", "Approvals and reports", "Geofenced locations"],
      },
      {
        name: "Multi-Branch",
        text: "For companies running policies across branches.",
        scope: ["Multi", "Branch"],
        points: ["Biometric device integration", "Branch managers and role-based access", "Consolidated payroll", "Priority support"],
      },
    ],
  },
] as const;

export function PricingPlans() {
  const [active, setActive] = useState<(typeof products)[number]["id"]>("petrozz");
  const product = products.find((p) => p.id === active)!;

  return (
    <div className={product.theme}>
      <div role="group" aria-label="Choose a product" className="mx-auto flex w-fit gap-1 rounded-full border border-navy/10 bg-white p-1.5">
        {products.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === active}
            onClick={() => setActive(p.id)}
            className={`inline-flex min-h-11 items-center rounded-full px-5 transition-colors ${p.id === active ? "bg-[#f4f3ef] ring-2 ring-primary" : "hover:bg-[#f4f3ef]"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.logo} alt={p.name} className="h-7 w-auto" />
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {product.plans.map((plan) => {
          const featured = "featured" in plan && plan.featured;
          return (
            <div
              key={plan.name}
              className={`flex flex-col rounded-3xl p-7 sm:p-8 ${featured ? "bg-navy text-white lg:-my-3 lg:py-11" : "border border-navy/10 bg-white text-navy"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-2xl font-semibold tracking-tight">{plan.name}</h2>
                {"tag" in plan && plan.tag ? <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy">{plan.tag}</span> : null}
              </div>
              <p className={`mt-6 text-4xl font-semibold tracking-[-0.04em] ${featured ? "text-white" : "text-navy"}`}>
                Talk to us
              </p>
              <p className={`mt-1 text-xs ${featured ? "text-white/60" : "text-muted-foreground"}`}>Pricing confirmed with sales, billed in INR</p>
              <p className={`mt-6 min-h-12 text-sm leading-6 ${featured ? "text-white/75" : "text-muted-foreground"}`}>{plan.text}</p>

              <div className={`mt-6 flex items-center gap-3 border-t pt-6 ${featured ? "border-white/15" : "border-navy/10"}`}>
                <span className={`inline-flex min-w-14 justify-center rounded-lg px-2.5 py-1 text-sm font-semibold ${featured ? "bg-white text-navy" : "bg-navy text-white"}`}>{plan.scope[0]}</span>
                <span className="text-sm">{plan.scope[1]}</span>
              </div>
              <ul className="mt-5 flex-1 space-y-3">
                {plan.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-6">
                    <Check aria-hidden="true" className={`mt-1 size-3.5 shrink-0 ${featured ? "text-white" : "text-primary"}`} />
                    <span className={featured ? "text-white/85" : "text-navy/80"}>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/book-demo"
                className={`mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors ${featured ? "bg-primary text-white hover:bg-primary/90" : "border border-primary text-primary hover:bg-primary hover:text-white"}`}
              >
                Book a demo <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
