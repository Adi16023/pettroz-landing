import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "@/lib/icons";
import { AttendancePreview, PumpPreview } from "@/components/product-preview";
import { ButtonLink, CtaBand, Section } from "@/components/ui";
import { fuelBrandPageContent, fuelStationBrands, products, solutions } from "@/lib/content";
import { brandSeo, pageMeta, solutionSeo } from "@/lib/seo";
import { withSeo } from "@/lib/seo-overrides";

export function generateStaticParams() {
  return [
    ...fuelStationBrands.map((brand) => ({ slug: brand.slug })),
    ...solutions.map((s) => ({ slug: s.slug })),
  ];
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return withSeo(`/solutions/${slug}`, baseMetadata(slug));
}

async function baseMetadata(slug: string): Promise<Metadata> {
  const brand = fuelStationBrands.find((b) => b.slug === slug);
  const path = `/solutions/${slug}`;
  if (brand) return pageMeta(path, brandSeo(brand.name));
  const seo = solutionSeo[slug];
  if (seo) return pageMeta(path, seo);
  return { title: solutions.find((s) => s.slug === slug)?.name ?? "Solution" };
}

const Back = () => (
  <Link href="/solutions" className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-primary">
    <ArrowLeft aria-hidden="true" className="size-4" />
    All solutions
  </Link>
);

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const brand = fuelStationBrands.find((b) => b.slug === slug);

  if (brand) {
    const article = fuelBrandPageContent;
    return (
      <div className="theme-petrozz">
        <Section className="pt-12 lg:pt-16">
          <Back />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="inline-flex h-20 items-center rounded-2xl border border-navy/10 bg-white px-7">
                <Image src={brand.image} alt={`${brand.name} logo`} width={180} height={72} className="max-h-12 w-auto object-contain" />
              </div>
              <p className="mt-7 text-sm font-medium text-muted-foreground">Petrozz for {brand.name} dealers</p>
              <h1 className="mt-3 text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-balance text-navy sm:text-5xl">
                {brand.name} Petrol Pump Management Software
              </h1>
              <p className="mt-5 max-w-xl text-base leading-[1.8] text-muted-foreground">{article.dek}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/book-demo">
                  Book a free demo <ArrowUpRight className="size-4" />
                </ButtonLink>
                <ButtonLink href={products.pump.href} variant="navy">
                  Explore Petrozz
                </ButtonLink>
              </div>
            </div>
            <div className="hero-wash min-w-0 rounded-3xl p-4 sm:p-6">
              <PumpPreview screen="DSR" />
            </div>
          </div>
        </Section>

        <Section className="pt-0">
          <div className="grid gap-5 md:grid-cols-2">
            {article.sections.map((section, index) => (
              <section key={section.heading} className={`rounded-3xl border border-navy/10 bg-white p-7 sm:p-8 ${index === article.sections.length - 1 && article.sections.length % 2 === 1 ? "md:col-span-2" : ""}`}>
                <span className="text-xs font-semibold tracking-[0.14em] text-primary">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-navy">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <blockquote className="mt-12 max-w-4xl border-l-2 border-primary pl-6 text-2xl leading-snug font-semibold tracking-[-0.025em] text-navy sm:text-3xl">
            {article.pullQuote}
          </blockquote>
          <p className="mt-10 max-w-3xl text-base leading-[1.85] text-muted-foreground">{article.closing}</p>
          <aside className="mt-8 rounded-2xl border border-navy/10 bg-[#f4f3ef] p-5 text-xs leading-6 text-muted-foreground sm:p-6">{article.disclaimer}</aside>
        </Section>

        <CtaBand
          title={`Run your ${brand.name} station with Petrozz.`}
          text="Walk through sales, stock, closing and staff management with our team."
          primary={{ href: "/book-demo", label: "Book a free demo" }}
          secondary={{ href: "/pricing", label: "Explore plans" }}
        />
      </div>
    );
  }

  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  const pump = s.product === "pump";
  const rec = pump ? products.pump : products.attendance;

  return (
    <div className={pump ? "theme-petrozz" : "theme-amigozz"}>
      <Section className="pt-12 lg:pt-16">
        <Back />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pump ? "/petrozz-powered-by.svg" : "/amigozz-logo.svg"} alt={pump ? "Petrozz" : "Amigozz"} className="h-12 w-auto" />
            <p className="mt-7 text-sm font-medium text-muted-foreground">Solutions</p>
            <h1 className="mt-3 text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-balance text-navy sm:text-5xl">{s.name}</h1>
            <p className="mt-5 max-w-xl text-base leading-[1.8] text-muted-foreground">{s.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book-demo">Book a demo</ButtonLink>
              <ButtonLink href={rec.href} variant="navy">
                Explore {pump ? "Petrozz" : "Amigozz"}
              </ButtonLink>
            </div>
          </div>
          <div className={`min-w-0 rounded-3xl p-4 sm:p-6 ${pump ? "hero-wash" : "bg-[linear-gradient(135deg,#dbe8fd_0%,#eaf1fd_55%,#f3f6fb_100%)]"}`}>
            {pump ? <PumpPreview screen="Sales" /> : <AttendancePreview screen="Attendance" />}
          </div>
        </div>
      </Section>
      <Section className="pt-0">
        <h2 className="section-title max-w-xl">What you get with {pump ? "Petrozz" : "Amigozz"}.</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {rec.highlights.slice(0, 8).map((h) => (
            <li key={h} className="flex items-start gap-3 border-t border-navy/10 pt-4 text-sm leading-6 text-navy">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              {h}
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand
        title={`See ${pump ? "Petrozz" : "Amigozz"} working for ${s.name.toLowerCase()}.`}
        text="Book a short walkthrough and we will set it up around how you work."
        primary={{ href: "/book-demo", label: "Book a free demo" }}
        secondary={{ href: rec.href, label: `Explore ${pump ? "Petrozz" : "Amigozz"}` }}
      />
    </div>
  );
}
