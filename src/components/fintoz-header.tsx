"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { HeaderLinks, MobileNav, headerNavItems } from "@/components/main-nav";

export const LOGIN_URLS = {
  petrozz: "https://petrozz.fintoz.co/login",
  amigozz: "https://amigozz.fintoz.co/login",
} as const;

/** Site-wide header: transparent over the page, solid once you scroll. On the home page the
 *  hero sits underneath it; on every other page a spacer keeps content clear of it. */
export function FintozHeader() {
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);
  const home = pathname === "/";

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const solid = () => el.classList.toggle("solid", window.scrollY > 40);
    solid();
    window.addEventListener("scroll", solid, { passive: true });
    return () => window.removeEventListener("scroll", solid);
  }, []);

  const activeHref = headerNavItems.find((n) => pathname === n.href || pathname.startsWith(`${n.href}/`))?.href ?? "";

  return (
    <>
      <header ref={bar} className="fz-nav" id="pettroz-header-bar">
        <Link className="fz-brand" href="/" aria-label="Fintoz home">
          {/* White-text logo on dark sections: only the wordmark flips, the orange badge stays. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fz-logo-l" src="/pettroz-bl.svg" alt="Fintoz" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fz-logo-d" src="/pettroz-wh.svg" alt="" aria-hidden="true" />
        </Link>
        <HeaderLinks activeHref={activeHref} />
        <div className="fz-right">
          <div className="fz-login-wrap">
            <Link className="fz-login" href="/login" aria-haspopup="menu">Log in</Link>
            <div className="fz-login-menu" role="menu" aria-label="Choose your app">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <a role="menuitem" className="theme-petrozz" href={LOGIN_URLS.petrozz}><img src="/petrozz-mark.svg" alt="" /><span><b>Petrozz</b><small>Petrol pump management</small></span></a>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <a role="menuitem" className="theme-amigozz" href={LOGIN_URLS.amigozz}><img src="/amigozz-mark.svg" alt="" /><span><b>Amigozz</b><small>Attendance &amp; payroll</small></span></a>
            </div>
          </div>
          <Link className="fz-join" href="/book-demo">Book a demo</Link>
          <div className="fz-mob"><MobileNav activeHref={activeHref} /></div>
        </div>
        <div id="pettroz-header-mega" />
      </header>
      {home ? null : <div className="fz-nav-spacer" aria-hidden="true" />}
    </>
  );
}
