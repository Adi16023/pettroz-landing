"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Fuel,
  LayoutGrid,
  MapPin,
  Store,
  Users,
  Wallet,
  type IconComponent,
} from "@/lib/icons";
import { BlogMegaPanel, BlogMobileLinks } from "@/components/blog-mega-menu";
import {
  allFeatures,
  featureThemes,
  fuelStationBrands,
  petrolPumpSolutions,
  products,
  solutions,
} from "@/lib/content";
import { getFeatureIcon } from "@/lib/feature-icons";
import { scrollToIdWithRetry } from "@/lib/scroll-to-id";
import { cn } from "@/lib/utils";

function navigateToHashHref(href: string) {
  const id = href.includes("#") ? decodeURIComponent(href.split("#")[1] ?? "") : "";
  if (!id) return;
  window.setTimeout(() => scrollToIdWithRetry(id), 0);
}

export type NavItem = {
  label: string;
  href: string;
  mega?: boolean;
};

export const mainNavItems: NavItem[] = [
  { href: "/products", label: "Products", mega: true },
  { href: "/features", label: "Features", mega: true },
  { href: "/resources", label: "Resources", mega: true },
  { href: "/solutions", label: "Solutions", mega: true },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const productLinks = [
  {
    href: products.pump.href,
    label: "Petrozz",
    logo: "/petrozz-powered-by.svg",
    theme: "theme-petrozz",
    text: products.pump.short,
    Icon: Fuel,
  },
  {
    href: products.attendance.href,
    label: "Amigozz",
    logo: "/amigozz-logo.svg",
    theme: "theme-amigozz",
    text: products.attendance.short,
    Icon: Users,
  },
] as const;

const themeIconMap: Record<string, IconComponent> = {
  "station-operations": Fuel,
  "money-accounts": Wallet,
  "customers-automation": Store,
  visibility: LayoutGrid,
  "attendance-capture": MapPin,
  "scheduling-leave": CalendarDays,
  "people-pay": Users,
};

const featureBySlug = Object.fromEntries(allFeatures.map((feature) => [feature.slug, feature]));

const featureMegaGroups = [
  {
    title: "Petrol Pump",
    href: "/features",
    Icon: Fuel,
    columns: featureThemes.pump.map((theme) => ({
      id: theme.id,
      title: theme.title,
      href: `/features#${theme.id}`,
      Icon: themeIconMap[theme.id] ?? LayoutGrid,
      features: theme.slugs
        .map((slug) => featureBySlug[slug])
        .filter((feature): feature is (typeof allFeatures)[number] => Boolean(feature))
        .map((feature) => ({
          href: `/features/${feature.slug}`,
          label: feature.name,
          Icon: getFeatureIcon(feature.slug),
        })),
    })),
  },
  {
    title: "Amigozz Attendance & Payroll",
    href: "/features",
    Icon: Users,
    columns: featureThemes.attendance.map((theme) => ({
      id: theme.id,
      title: theme.title,
      href: `/features#${theme.id}`,
      Icon: themeIconMap[theme.id] ?? LayoutGrid,
      features: theme.slugs
        .map((slug) => featureBySlug[slug])
        .filter((feature): feature is (typeof allFeatures)[number] => Boolean(feature))
        .map((feature) => ({
          href: `/features/${feature.slug}`,
          label: feature.name,
          Icon: getFeatureIcon(feature.slug),
        })),
    })),
  },
];

const businessIcons: IconComponent[] = [Store, Users, Building2, LayoutGrid, Fuel];

const featureCategoryCardClass =
  "group inline-flex w-full items-center gap-2 rounded-xl border border-navy/10 bg-white px-3.5 py-2.5 text-sm font-medium text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary hover:shadow-[0_16px_40px_-28px_#1a1c2950]";

function FeatureMegaColumn({
  column,
  onNavigate,
  delay,
  extra = [],
}: {
  column: (typeof featureMegaGroups)[number]["columns"][number];
  onNavigate: () => void;
  delay: number;
  extra?: (typeof featureMegaGroups)[number]["columns"];
}) {
  return (
    <div style={{ animationDelay: `${delay}ms` }} className="pettroz-mega-item">
      <Link
        href={column.href}
        scroll={false}
        onClick={() => {
          onNavigate();
          navigateToHashHref(column.href);
        }}
        className={featureCategoryCardClass}
      >
        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
          <column.Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
        </span>
        {column.title}
      </Link>
      <ul className="mt-3 space-y-0.5">
        {column.features.map((feature) => (
          <li key={feature.href}>
            <Link
              href={feature.href}
              onClick={onNavigate}
              className="group flex min-h-9 items-center gap-2 rounded-lg px-1.5 text-[13px] leading-5 text-muted-foreground transition-colors hover:text-primary"
            >
              <feature.Icon
                aria-hidden="true"
                className="size-3.5 shrink-0 text-navy/35 transition-colors group-hover:text-primary"
                strokeWidth={1.8}
              />
              <span className="line-clamp-2">{feature.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      {extra.map((block) => (
        <div key={block.id} className="mt-5">
          <Link
            href={block.href}
            scroll={false}
            onClick={() => {
              onNavigate();
              navigateToHashHref(block.href);
            }}
            className={featureCategoryCardClass}
          >
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
              <block.Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </span>
            {block.title}
          </Link>
          <ul className="mt-3 space-y-0.5">
            {block.features.map((feature) => (
              <li key={feature.href}>
                <Link
                  href={feature.href}
                  onClick={onNavigate}
                  className="group flex min-h-9 items-center gap-2 rounded-lg px-1.5 text-[13px] leading-5 text-muted-foreground transition-colors hover:text-primary"
                >
                  <feature.Icon
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-navy/35 transition-colors group-hover:text-primary"
                    strokeWidth={1.8}
                  />
                  <span className="line-clamp-2">{feature.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function MegaPanel({
  openHref,
  onNavigate,
}: {
  openHref: string | null;
  onNavigate: () => void;
}) {
  if (openHref === "/products") {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {productLinks.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            style={{ animationDelay: `${index * 60}ms` }}
            className={cn("pettroz-mega-item group flex gap-4 rounded-2xl border border-navy/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_16px_40px_-28px_#1a1c2950]", item.theme)}
          >
            <div className="min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.logo} alt={item.label} className="h-11 w-auto max-w-full transition-transform duration-300 group-hover:scale-[1.03]" />
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-all group-hover:gap-2.5 group-hover:text-primary">
                Learn more <ArrowUpRight className="size-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    );
  }

  if (openHref === "/features") {
    const pumpGroup = featureMegaGroups[0];
    const attendanceGroup = featureMegaGroups[1];
    const pumpColumns = pumpGroup.columns.filter((column) => column.id !== "visibility");
    const visibilityColumn = pumpGroup.columns.find((column) => column.id === "visibility");
    const attendanceMain = attendanceGroup.columns.slice(0, 2);
    const attendancePeople = attendanceGroup.columns.slice(2);

    return (
      <div className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
          <section
            style={{ animationDelay: "40ms" }}
            className="pettroz-mega-item theme-petrozz overflow-hidden rounded-2xl border border-navy/10 bg-white"
          >
            <div className="flex justify-center border-b border-navy/10 px-5 py-4">
              <Link
                href={products.pump.href}
                onClick={onNavigate}
                className="inline-flex items-center justify-center gap-2.5 text-center text-lg font-bold tracking-tight text-navy transition-colors hover:text-primary"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/petrozz-powered-by.svg" alt="Petrozz" className="h-9 w-auto" />
              </Link>
            </div>
            <div className="grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">
              {pumpColumns.map((column, columnIndex) => (
                <FeatureMegaColumn
                  key={column.id}
                  column={column}
                  onNavigate={onNavigate}
                  delay={80 + columnIndex * 40}
                />
              ))}
            </div>
          </section>

          <section
            style={{ animationDelay: "90ms" }}
            className="pettroz-mega-item theme-amigozz overflow-hidden rounded-2xl border border-navy/10 bg-white"
          >
            <div className="flex justify-center border-b border-navy/10 px-5 py-4">
              <Link
                href={products.attendance.href}
                onClick={onNavigate}
                className="inline-flex items-center justify-center gap-2.5 text-center text-lg font-bold tracking-tight text-navy transition-colors hover:text-primary"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/amigozz-logo.svg" alt="Amigozz" className="h-11 w-auto" />
              </Link>
            </div>
            <div className="grid gap-5 p-5 sm:grid-cols-2">
              {attendanceMain.map((column, columnIndex) => (
                <FeatureMegaColumn
                  key={column.id}
                  column={column}
                  onNavigate={onNavigate}
                  delay={120 + columnIndex * 40}
                  extra={columnIndex === 1 ? attendancePeople : undefined}
                />
              ))}
            </div>
          </section>
        </div>

        {visibilityColumn ? (
          <section
            style={{ animationDelay: "160ms" }}
            className="pettroz-mega-item flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="theme-petrozz flex min-w-0 flex-1 flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
              <Link
                href={visibilityColumn.href}
                scroll={false}
                onClick={() => {
                  onNavigate();
                  navigateToHashHref(visibilityColumn.href);
                }}
                className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold text-navy transition-colors hover:text-primary"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <LayoutGrid aria-hidden="true" className="size-4" strokeWidth={1.8} />
                </span>
                {visibilityColumn.title}
              </Link>
              <ul className="flex flex-wrap items-center gap-2">
                {visibilityColumn.features.map((feature) => (
                  <li key={feature.href}>
                    <Link
                      href={feature.href}
                      onClick={onNavigate}
                      className="group inline-flex items-center gap-2 rounded-xl border border-navy/10 bg-white px-3.5 py-2.5 text-sm font-medium text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary hover:shadow-[0_16px_40px_-28px_#1a1c2950]"
                    >
                      <span className="inline-flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                        <feature.Icon
                          aria-hidden="true"
                          className="size-3.5"
                          strokeWidth={1.8}
                        />
                      </span>
                      {feature.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/features"
              onClick={onNavigate}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            >
              Explore All Features
              <ArrowUpRight className="size-4" />
            </Link>
          </section>
        ) : null}
      </div>
    );
  }

  if (openHref === "/resources") {
    return <BlogMegaPanel onNavigate={onNavigate} />;
  }

  if (openHref === "/solutions") {
    return (
      <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.3fr_0.85fr]">
        <div className="pettroz-mega-item theme-petrozz flex h-full flex-col" style={{ animationDelay: "40ms" }}>
          <Link href="/products/petrozz" onClick={onNavigate} aria-label="Petrozz" className="inline-flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/petrozz-powered-by.svg" alt="Petrozz" className="h-9 w-auto" />
          </Link>
          <ul className="mt-4 flex flex-1 flex-col justify-between">
            {petrolPumpSolutions.map((item, index) => {
              const Icon = businessIcons[index % businessIcons.length];
              return (
                <li
                  key={item.name}
                  style={{ animationDelay: `${100 + index * 40}ms` }}
                  className="pettroz-mega-item"
                >
                  <Link
                    href="/solutions"
                    onClick={onNavigate}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-navy transition-all duration-200 hover:bg-navy/[0.04] hover:text-primary"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                      <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                    </span>
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="pettroz-mega-item" style={{ animationDelay: "80ms" }}>
          <Link
            href="/solutions"
            onClick={onNavigate}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-primary uppercase"
          >
            <Fuel className="size-3.5" aria-hidden="true" />
            Fuel brands
          </Link>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {fuelStationBrands.map((brand, index) => (
              <li
                key={brand.slug}
                style={{ animationDelay: `${120 + index * 35}ms` }}
                className="pettroz-mega-item w-[calc(50%-0.25rem)] sm:w-[calc(33.333%-0.34rem)]"
              >
                <Link
                  href={`/solutions/${brand.slug}`}
                  onClick={onNavigate}
                  className="group flex min-h-14 w-full flex-col items-center justify-center gap-2 rounded-xl border border-navy/10 bg-white px-3 py-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_28px_-20px_#1a1c2945]"
                >
                  <span className="flex h-8 w-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={brand.image}
                      alt=""
                      width={72}
                      height={32}
                      className="max-h-7 w-auto object-contain"
                    />
                  </span>
                  <span className="text-xs font-semibold text-navy transition-colors group-hover:text-primary">
                    {brand.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="pettroz-mega-item theme-amigozz flex h-full flex-col" style={{ animationDelay: "120ms" }}>
          <Link href="/products/amigozz" onClick={onNavigate} aria-label="Amigozz" className="inline-flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/amigozz-logo.svg" alt="Amigozz" className="h-11 w-auto" />
          </Link>
          <ul className="mt-4 flex flex-1 flex-col justify-between">
            {solutions.filter((x) => x.product === "attendance").map((item, index) => {
              const Icon = businessIcons[index % businessIcons.length];
              return (
                <li key={item.slug} style={{ animationDelay: `${160 + index * 40}ms` }} className="pettroz-mega-item">
                  <Link
                    href={`/solutions/${item.slug}`}
                    onClick={onNavigate}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-navy transition-all duration-200 hover:bg-navy/[0.04] hover:text-primary"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                      <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                    </span>
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  return null;
}

const MEGA_COLLAPSE_MS = 320;

export function DesktopNav({ activeHref }: { activeHref: string }) {
  const track = useRef<HTMLUListElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const [megaHref, setMegaHref] = useState<string | null>(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaHost, setMegaHost] = useState<HTMLElement | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const highlightedHref = focused ?? hovered ?? activeHref;
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMegaHost(document.getElementById("pettroz-header-mega"));
  }, []);

  useLayoutEffect(() => {
    const list = track.current;
    const pill = highlight.current;
    if (!list || !pill) return;
    function update() {
      if (!list || !pill) return;
      const index = mainNavItems.findIndex((item) => item.href === highlightedHref);
      const item = index >= 0 ? list.children.item(index) : null;
      if (!(item instanceof HTMLElement)) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.width = `${item.offsetWidth}px`;
      pill.style.transform = `translateX(${item.offsetLeft}px)`;
      pill.style.opacity = "1";
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => observer.disconnect();
  }, [highlightedHref]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
    };
  }, []);

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function clearCollapseTimer() {
    if (collapseTimer.current) {
      clearTimeout(collapseTimer.current);
      collapseTimer.current = null;
    }
  }

  function openMega(href: string) {
    clearCloseTimer();
    clearCollapseTimer();
    setMegaHref(href);
    requestAnimationFrame(() => setMegaOpen(true));
  }

  function closeMegaNow() {
    clearCloseTimer();
    clearCollapseTimer();
    setMegaOpen(false);
    collapseTimer.current = setTimeout(() => {
      setMegaHref(null);
      collapseTimer.current = null;
    }, MEGA_COLLAPSE_MS);
  }

  function scheduleCloseMega() {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      closeMegaNow();
    }, 140);
  }

  function navigate() {
    closeMegaNow();
    setHovered(null);
    setFocused(null);
  }

  const itemClass =
    "inline-flex min-h-11 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full px-4 text-[13px] font-medium";

  const megaPanel =
    megaHref && megaHost
      ? createPortal(
          <div
            className="pettroz-mega-shell hidden xl:grid"
            data-open={megaOpen ? "true" : "false"}
            onPointerEnter={clearCloseTimer}
            onPointerLeave={scheduleCloseMega}
          >
            <div className="pettroz-mega-clip">
              <div className="pettroz-mega mx-[max(1.25rem,4vw)] overflow-hidden rounded-b-[16px] border border-navy/10 border-t-0 bg-white shadow-[0_24px_48px_-28px_#1a1c2948]">
                <div className="site-container py-8">
                  <MegaPanel openHref={megaHref} onNavigate={navigate} />
                  {megaHref !== "/features" ? (
                    <div
                      className="pettroz-mega-item mt-6 flex justify-end"
                      style={{ animationDelay: "220ms" }}
                    >
                      <Link
                        href={megaHref}
                        onClick={navigate}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-all hover:gap-3 hover:text-primary"
                      >
                        View all{" "}
                        {mainNavItems.find((item) => item.href === megaHref)?.label.toLowerCase()}
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>,
          megaHost,
        )
      : null;

  return (
    <>
      <nav
        aria-label="Main navigation"
        className="absolute top-1/2 left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center xl:flex"
        onPointerLeave={() => {
          setHovered(null);
          scheduleCloseMega();
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(null);
            closeMegaNow();
          }
        }}
      >
        <div
          className="pettroz-pill-surface relative rounded-full p-1"
          onPointerEnter={() => {
            clearCloseTimer();
            if (megaHref) {
              clearCollapseTimer();
              setMegaOpen(true);
            }
          }}
        >
          <div className="relative">
            <span
              ref={highlight}
              aria-hidden="true"
              className="pettroz-nav-glide pointer-events-none absolute inset-y-0 left-0 rounded-full bg-primary opacity-0 shadow-[inset_0_1px_0_#ffffff30,0_4px_12px_-4px_#00000040]"
            />
            <ul ref={track} className="relative flex gap-0.5">
              {mainNavItems.map((item) => (
                <li
                  key={item.href}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "touch") return;
                    setHovered(item.href);
                    if (item.mega) openMega(item.href);
                    else closeMegaNow();
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={navigate}
                    onFocus={(event) => {
                      const visible = event.currentTarget.matches(":focus-visible");
                      setFocused(visible ? item.href : null);
                      if (visible && item.mega) openMega(item.href);
                    }}
                    onBlur={() => setFocused(null)}
                    aria-current={activeHref === item.href ? "page" : undefined}
                    aria-expanded={item.mega ? megaOpen && megaHref === item.href : undefined}
                    className={cn(
                      itemClass,
                      "relative transition-colors duration-200 focus-visible:outline-white",
                      highlightedHref === item.href ? "text-white" : "text-white/75",
                    )}
                  >
                    {item.label}
                    {item.mega ? (
                      <ChevronDown
                        className={cn(
                          "size-3.5 opacity-70 transition-transform duration-300",
                          megaOpen && megaHref === item.href && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {megaPanel}
    </>
  );
}

export function MobileNav({ activeHref }: { activeHref: string }) {
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [headerOffset, setHeaderOffset] = useState(64);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const bar = document.getElementById("pettroz-header-bar");
    if (!bar) return;
    const headerBar = bar;

    function measure() {
      const next = Math.ceil(headerBar.getBoundingClientRect().bottom);
      setHeaderOffset(next > 0 ? next : headerBar.offsetHeight);
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(headerBar);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const { body } = document;
    const scrollY = window.scrollY;
    // Keep header in view: lock scroll without shifting the document
    // (position:fixed + negative top was dragging the header off-screen).
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyOverscroll: body.style.overscrollBehavior,
      htmlOverscroll: html.style.overscrollBehavior,
    };

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      setSection(null);
      toggle.current?.focus();
    }

    function blockTouchMove(event: TouchEvent) {
      const target = event.target as Element | null;
      if (target?.closest?.(`#${CSS.escape(panelId)}`)) return;
      event.preventDefault();
    }

    function blockWheel(event: WheelEvent) {
      const target = event.target as Element | null;
      if (target?.closest?.(`#${CSS.escape(panelId)}`)) return;
      event.preventDefault();
    }

    document.addEventListener("keydown", escape);
    document.addEventListener("touchmove", blockTouchMove, { passive: false });
    document.addEventListener("wheel", blockWheel, { passive: false });
    return () => {
      html.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
      html.style.overscrollBehavior = previous.htmlOverscroll;
      body.style.overscrollBehavior = previous.bodyOverscroll;
      document.removeEventListener("keydown", escape);
      document.removeEventListener("touchmove", blockTouchMove);
      document.removeEventListener("wheel", blockWheel);
      window.scrollTo(0, scrollY);
    };
  }, [open, panelId]);

  function close() {
    setOpen(false);
    setSection(null);
  }

  function navigate() {
    close();
  }

  const drawer =
    mounted &&
    createPortal(
      <div
        className={cn("fixed inset-x-0 bottom-0 z-[45] xl:hidden", !open && "pointer-events-none")}
        style={{ top: headerOffset }}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
          className={cn(
            "pettroz-mobile-drawer-backdrop absolute inset-0 bg-navy/40 transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={close}
        />

        <aside
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={cn(
            "pettroz-mobile-drawer-panel absolute inset-y-0 right-0 flex w-full max-w-full flex-col bg-[#faf9f6] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "translate-x-0 shadow-[-24px_0_48px_-20px_#1a1c2960]" : "translate-x-full",
          )}
        >
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-3">
            <p className="px-1 text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
              Products
            </p>
            <ul className="mt-3 space-y-2">
              {productLinks.map((product) => {
                return (
                  <li key={product.href}>
                    <Link
                      href={product.href}
                      onClick={navigate}
                      className="group flex items-start gap-3 rounded-2xl border border-navy/10 bg-white px-3.5 py-3.5 transition-colors hover:border-primary/30"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={product.logo} alt={product.label} className="h-8 w-auto max-w-[70%]" />
                          <ChevronRight
                            className="size-4 shrink-0 text-navy/30 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                          {product.text}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="my-4 h-px bg-navy/10" />

            <ul className="space-y-1">
              {mainNavItems
                .filter((item) => item.href !== "/products")
                .map((item) => {
                  const isActive = activeHref === item.href;
                  if (!item.mega) {
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={navigate}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "flex min-h-11 items-center justify-between rounded-2xl px-3.5 text-sm font-semibold transition-colors",
                            isActive
                              ? "bg-primary text-white"
                              : "text-navy hover:bg-navy/[0.04]",
                          )}
                        >
                          {item.label}
                          <ChevronRight
                            className={cn("size-4", isActive ? "text-white/80" : "text-navy/25")}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  }

                  const expanded = section === item.href;
                  return (
                    <li key={item.href}>
                      <button
                        type="button"
                        onClick={() =>
                          setSection((current) => (current === item.href ? null : item.href))
                        }
                        aria-expanded={expanded}
                        className={cn(
                          "flex min-h-11 w-full items-center justify-between rounded-2xl px-3.5 text-sm font-semibold transition-colors",
                          isActive || expanded
                            ? "bg-navy text-white"
                            : "text-navy hover:bg-navy/[0.04]",
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "size-4 transition-transform duration-300",
                            expanded && "rotate-180",
                            isActive || expanded ? "text-white/80" : "text-navy/25",
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        className="pettroz-mobile-accordion"
                        data-open={expanded ? "true" : "false"}
                      >
                        <div
                          className="pettroz-mobile-accordion-clip"
                          inert={expanded ? undefined : true}
                        >
                          <div className="mt-1 mb-2 space-y-1 rounded-2xl bg-white px-2 py-2 ring-1 ring-navy/8">
                            <Link
                              href={item.href}
                              onClick={navigate}
                              className="flex min-h-10 items-center justify-between rounded-xl px-3 text-sm font-semibold text-navy hover:bg-navy/[0.04]"
                            >
                              Overview
                              <ArrowUpRight className="size-3.5 text-primary" aria-hidden="true" />
                            </Link>

                            {item.href === "/features"
                              ? featureMegaGroups.map((group) => (
                                  <div key={group.title} className="pt-1">
                                    <p className="px-3 pb-1 text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                      {group.title}
                                    </p>
                                    {group.columns.map((column) => {
                                      const ColumnIcon = column.Icon;
                                      return (
                                        <Link
                                          key={column.id}
                                          href={column.href}
                                          scroll={false}
                                          onClick={() => {
                                            navigate();
                                            navigateToHashHref(column.href);
                                          }}
                                          className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm text-navy/80 hover:bg-navy/[0.04] hover:text-navy"
                                        >
                                          <ColumnIcon
                                            className="size-4 shrink-0 text-primary"
                                            aria-hidden="true"
                                          />
                                          <span className="min-w-0 flex-1">{column.title}</span>
                                          <span className="text-[0.65rem] font-medium text-muted-foreground">
                                            {column.features.length}
                                          </span>
                                        </Link>
                                      );
                                    })}
                                  </div>
                                ))
                              : null}

                            {item.href === "/resources" ? (
                              <BlogMobileLinks onNavigate={navigate} />
                            ) : null}

                            {item.href === "/solutions" ? (
                              <>
                                <p className="px-3 pt-1 pb-1 text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                  Business types
                                </p>
                                {petrolPumpSolutions.slice(0, 5).map((solution, index) => {
                                  const Icon = businessIcons[index % businessIcons.length];
                                  return (
                                    <Link
                                      key={solution.name}
                                      href="/solutions"
                                      onClick={navigate}
                                      className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm text-navy/80 hover:bg-navy/[0.04]"
                                    >
                                      <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                                      {solution.name}
                                    </Link>
                                  );
                                })}
                                <p className="px-3 pt-2 pb-1 text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                  Amigozz teams
                                </p>
                                {solutions.filter((x) => x.product === "attendance").map((solution) => (
                                  <Link
                                    key={solution.slug}
                                    href={`/solutions/${solution.slug}`}
                                    onClick={navigate}
                                    className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm text-navy/80 hover:bg-navy/[0.04]"
                                  >
                                    {solution.name}
                                  </Link>
                                ))}
                                <p className="px-3 pt-2 pb-1 text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                  Fuel brands
                                </p>
                                <div className="grid grid-cols-2 gap-1 px-1 pb-1">
                                  {fuelStationBrands.map((brand) => (
                                    <Link
                                      key={brand.slug}
                                      href={`/solutions/${brand.slug}`}
                                      onClick={navigate}
                                      className="flex min-h-10 items-center justify-center rounded-xl bg-navy/[0.03] px-2 text-center text-xs font-medium text-navy hover:bg-primary/10 hover:text-primary"
                                    >
                                      {brand.name}
                                    </Link>
                                  ))}
                                </div>
                              </>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </div>

          <div className="border-t border-navy/10 bg-white px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:hidden">
            <div className="mb-2 grid grid-cols-2 gap-2">
              <a href="https://petrozz.fintoz.co/login" className="theme-petrozz flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy/15 text-sm font-semibold text-navy">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/petrozz-mark.svg" alt="" className="size-5" />Petrozz login
              </a>
              <a href="https://amigozz.fintoz.co/login" className="theme-amigozz flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy/15 text-sm font-semibold text-navy">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/amigozz-mark.svg" alt="" className="size-5" />Amigozz login
              </a>
            </div>
            <Link
              href="/book-demo"
              onClick={navigate}
              className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            >
              Book a free demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>,
      document.body,
    );

  return (
    <div ref={root} className="relative xl:hidden">
      <button
        ref={toggle}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() =>
          setOpen((value) => {
            const next = !value;
            if (!next) setSection(null);
            return next;
          })
        }
        className="pettroz-pill-surface relative z-10 grid size-11 shrink-0 place-items-center rounded-full text-white focus-visible:outline-navy sm:size-[52px]"
      >
        <span className="relative h-2.5 w-3.5 sm:h-3 sm:w-[18px]" aria-hidden="true">
          <span
            className={cn(
              "absolute left-0 h-0.5 w-full rounded-full bg-current transition-[top,rotate] duration-300",
              open ? "top-[4px] rotate-45 sm:top-[5px]" : "top-[1px] sm:top-[2px]",
            )}
          />
          <span
            className={cn(
              "absolute left-0 h-0.5 w-full rounded-full bg-current transition-[top,rotate] duration-300",
              open ? "top-[4px] -rotate-45 sm:top-[5px]" : "top-[8px] sm:top-[10px]",
            )}
          />
        </span>
      </button>
      {drawer}
    </div>
  );
}

export const headerNavItems: NavItem[] = [
  { href: "/products", label: "Products", mega: true },
  { href: "/features", label: "Features", mega: true },
  { href: "/solutions", label: "Solutions", mega: true },
  { href: "/resources", label: "Resources", mega: true },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "Company" },
];

/** Plain header links (transparent header) with the same mega panels as the original desktop nav. */
export function HeaderLinks({ activeHref }: { activeHref: string }) {
  const [megaHref, setMegaHref] = useState<string | null>(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaHost, setMegaHost] = useState<HTMLElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
    };
  }, []);

  function clearTimers() {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
    if (collapseTimer.current) { clearTimeout(collapseTimer.current); collapseTimer.current = null; }
  }
  function openMega(href: string) {
    clearTimers();
    setMegaHost(document.getElementById("pettroz-header-mega"));
    setMegaHref(href);
    requestAnimationFrame(() => setMegaOpen(true));
  }
  function closeMegaNow() {
    clearTimers();
    setMegaOpen(false);
    collapseTimer.current = setTimeout(() => { setMegaHref(null); collapseTimer.current = null; }, MEGA_COLLAPSE_MS);
  }
  function scheduleCloseMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(closeMegaNow, 140);
  }

  const panel =
    megaHref && megaHost
      ? createPortal(
          <div
            className="pettroz-mega-shell hidden xl:grid"
            data-open={megaOpen ? "true" : "false"}
            onPointerEnter={clearTimers}
            onPointerLeave={scheduleCloseMega}
          >
            <div className="pettroz-mega-clip">
              <div className="pettroz-mega mx-[max(1.25rem,4vw)] overflow-hidden rounded-b-[16px] border border-navy/10 border-t-0 bg-white text-navy shadow-[0_24px_48px_-28px_#1a1c2948]">
                <div className="site-container py-8">
                  <MegaPanel openHref={megaHref} onNavigate={closeMegaNow} />
                  {megaHref !== "/features" ? (
                    <div className="pettroz-mega-item mt-6 flex justify-end" style={{ animationDelay: "220ms" }}>
                      <Link
                        href={megaHref}
                        onClick={closeMegaNow}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-all hover:gap-3 hover:text-primary"
                      >
                        View all {headerNavItems.find((item) => item.href === megaHref)?.label.toLowerCase()}
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>,
          megaHost,
        )
      : null;

  return (
    <>
      <nav
        aria-label="Main"
        className="fz-links"
        onPointerLeave={scheduleCloseMega}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeMegaNow(); }}
      >
        {headerNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={closeMegaNow}
            onPointerEnter={(event) => {
              if (event.pointerType === "touch") return;
              if (item.mega) openMega(item.href); else closeMegaNow();
            }}
            onFocus={(event) => { if (item.mega && event.currentTarget.matches(":focus-visible")) openMega(item.href); }}
            aria-current={activeHref === item.href ? "page" : undefined}
            aria-expanded={item.mega ? megaOpen && megaHref === item.href : undefined}
          >
            {item.label}
            {item.mega ? (
              <ChevronDown
                aria-hidden="true"
                className={cn("transition-transform duration-300", megaOpen && megaHref === item.href && "rotate-180")}
              />
            ) : null}
          </Link>
        ))}
      </nav>
      {panel}
    </>
  );
}
