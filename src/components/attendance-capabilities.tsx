"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, Check, MapPin, Wallet, CalendarCheck } from "@/lib/icons";
import { AttendancePreview } from "@/components/product-preview";

const workflows = [
  {
    id: "Attendance",
    label: "Attendance",
    Icon: MapPin,
    title: "Know who’s working, wherever they are.",
    description: "See who has checked in, who is late and who is absent as it happens. Punches carry the place and the proof, so the register you review is one you can trust.",
    points: ["GPS, geofencing and selfie or face verification", "Live attendance with late and absent counts", "Missing-punch requests and approvals"],
    links: [{ slug: "advanced-attendance", label: "Attendance" }, { slug: "gps-geofencing", label: "GPS & geofencing" }, { slug: "selfie-face", label: "Selfie & face" }],
  },
  {
    id: "Shifts & Rosters",
    label: "Shifts & rosters",
    Icon: CalendarClock,
    title: "Every shift, covered.",
    description: "Build the roster once and let it run. Assign people to shifts, plan weekly offs and holidays, and keep rotating teams organised across branches.",
    points: ["Shift templates, rotations and weekly offs", "Duties and assignments by person", "Overtime tracked against the schedule"],
    links: [{ slug: "shifts-rosters", label: "Shifts & rosters" }, { slug: "overtime", label: "Overtime" }],
  },
  {
    id: "Leave",
    label: "Leave",
    Icon: CalendarCheck,
    title: "Leave requests without the paperwork.",
    description: "Employees ask on their phone and managers decide in one place. Balances and approvals flow straight into attendance and pay, with no spreadsheet in between.",
    points: ["Requests, approvals and leave balances", "Holidays and leave types set per policy", "Employee self-service on mobile"],
    links: [{ slug: "leave-management", label: "Leave management" }, { slug: "employee-app", label: "Employee app" }],
  },
  {
    id: "Payroll",
    label: "Payroll",
    Icon: Wallet,
    title: "Turn hours into accurate pay.",
    description: "Salaries and payslips are calculated from the attendance you already have. Review the month, send payslips and track what has been paid.",
    points: ["Salary built from attendance, leave and overtime", "Payslips and advances", "Reports and exports for your records"],
    links: [{ slug: "payroll", label: "Payroll" }, { slug: "employee-management", label: "Employee records" }],
  },
] as const;

export function AttendanceCapabilities() {
  const [workflow, setWorkflow] = useState<(typeof workflows)[number]>(workflows[0]);

  return (
    <div className="mt-10 sm:mt-14">
      <div role="group" aria-label="Explore workforce workflows" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-navy/15 sm:gap-x-10">
        {workflows.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={workflow.id === item.id}
            aria-controls="amigozz-workflow-detail"
            onClick={() => setWorkflow(item)}
            className={`flex min-h-14 items-center gap-2.5 border-b-2 px-1 pb-0.5 text-sm font-semibold transition-colors ${workflow.id === item.id ? "border-primary text-navy" : "border-transparent text-muted-foreground hover:text-navy"}`}
          >
            <item.Icon aria-hidden="true" className="size-4" />
            {item.label}
          </button>
        ))}
      </div>
      <div id="amigozz-workflow-detail" className="grid items-center gap-10 pt-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-[5vw]">
        <div>
          <h3 className="max-w-lg text-3xl leading-tight font-semibold tracking-[-0.04em] text-navy sm:text-4xl">{workflow.title}</h3>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">{workflow.description}</p>
          <ul className="mt-7 space-y-4">
            {workflow.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-6 text-navy">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-1">
            {workflow.links.map(({ slug, label }) => (
              <Link key={slug} href={`/features/${slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary">
                {label}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            ))}
          </div>
        </div>
        <div className="min-w-0 rounded-3xl bg-[#e7effc] p-3 sm:p-5 lg:p-7">
          <AttendancePreview screen={workflow.id} />
        </div>
      </div>
    </div>
  );
}
