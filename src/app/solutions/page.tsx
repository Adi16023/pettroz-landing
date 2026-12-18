import type { Metadata } from "next";
import { pageMeta, pageSeo } from "@/lib/seo";
import { withSeo } from "@/lib/seo-overrides";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Check, LayoutGrid, Store, Users, Fuel } from "@/lib/icons";
import { CtaBand, Section } from "@/components/ui";
import { fuelStationBrands, petrolPumpSolutions, products, solutions } from "@/lib/content";

export const generateMetadata = (): Promise<Metadata> => withSeo("/solutions", pageMeta("/solutions", pageSeo["/solutions"]));

const pumpIcons = [Store, Users, Building2, LayoutGrid, Fuel];

export default function SolutionsPage() {
  const teams = solutions.filter((s) => s.product === "attendance");
  return (
    <>
      <Section className="pt-16 text-center lg:pt-20">
        <p className="text-sm font-medium text-muted-foreground">Solutions</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl leading-[1.06] font-semibold tracking-[-0.05em] text-balance text-navy sm:text-5xl lg:text-6xl">
          Every business challenge deserves a smarter solution.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-[1.8] text-muted-foreground sm:text-lg">
          Software for the fuel station and the team behind it, built around everyday work.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#petrozz" className="theme-petrozz inline-flex min-h-11 items-center gap-2.5 rounded-full border border-navy/15 bg-white px-5 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/petrozz-mark.svg" alt="" className="size-5" />For petrol pumps
          </a>
          <a href="#amigozz" className="theme-amigozz inline-flex min-h-11 items-center gap-2.5 rounded-full border border-navy/15 bg-white px-5 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/amigozz-mark.svg" alt="" className="size-5" />For every team
          </a>
        </div>
      </Section>

      <Section id="petrozz" className="theme-petrozz pt-6 lg:pt-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/petrozz-powered-by.svg" alt="Petrozz" className="h-11 w-auto" />
            <h2 className="section-title mt-5 max-w-xl">For petrol pump businesses.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">From a single station to a group of outlets, Petrozz keeps sales, stock, cash and people in one place.</p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {petrolPumpSolutions.map((solution, i) => {
            const Icon = pumpIcons[i % pumpIcons.length];
            return (
              <li key={solution.name}>
                <div className="group flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-[0_24px_50px_-30px_#1a1c2955]">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy">{solution.name}</h3>
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {solution.helps.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground">
                        <Check aria-hidden="true" className="mt-1 size-3.5 shrink-0 text-primary" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link href={products.pump.href} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary">
                    Explore Petrozz <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <section className="bg-[#f4f3ef] py-16 lg:py-20">
        <div className="site-container">
          <h2 className="section-title mt-0 text-center text-[clamp(1.75rem,3vw,2.5rem)]">Petrol bunk brands</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-7 text-muted-foreground">
            See how Petrozz supports dealers across the major fuel brands in India.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {fuelStationBrands.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/solutions/${brand.slug}`}
                  className="group flex h-full flex-col items-center rounded-2xl border border-navy/10 bg-white p-5 text-center transition-all hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-[0_18px_40px_-26px_#1a1c2955] sm:p-6"
                >
                  <div className="flex h-20 w-full items-center justify-center">
                    <Image src={brand.image} alt={`${brand.name} logo`} width={160} height={80} className="max-h-16 w-auto object-contain" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-navy">{brand.name}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">
            Petrozz is independent and is not affiliated with or endorsed by the oil marketing companies named above.
          </p>
        </div>
      </section>

      <Section id="amigozz" className="theme-amigozz">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/amigozz-logo.svg" alt="Amigozz" className="h-12 w-auto" />
            <h2 className="section-title mt-5 max-w-xl">For every team that runs on shifts.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">Attendance, rosters, leave and payroll for offices, shops, factories and anywhere people clock in.</p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}`} className="group flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-[0_24px_50px_-30px_#1a1c2955]">
                <h3 className="text-xl font-semibold tracking-tight text-navy group-hover:text-primary">{s.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{s.blurb}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-primary">
                  See how it works <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Find the right solution for your business."
        text="Tell us how your station or team works and we will show you where Fintoz fits."
        primary={{ href: "/book-demo", label: "Book a free demo" }}
        secondary={{ href: "/products", label: "Explore products" }}
      />
    </>
  );
}
