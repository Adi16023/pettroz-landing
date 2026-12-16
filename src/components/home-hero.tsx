"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { fuelBrandLogos } from "@/lib/content";

/* Microsoft Fluent Emoji 3D (MIT), 256px PNGs, linked from the jsDelivr CDN. */
const FE = "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets";

const WORDS = [
  { word: "Sales", icon: "Label/3D/label_3d" },
  { word: "Stock", icon: "Fuel%20pump/3D/fuel_pump_3d" },
  { word: "Shifts", icon: "Tear-off%20calendar/3D/tear-off_calendar_3d" },
  { word: "Payroll", icon: "Dollar%20banknote/3D/dollar_banknote_3d" },
] as const;

/* Transparent logos for the brands whose originals ship with a white box. */
const CLEAN: Record<string, string> = {
  Shell: "/brands/shell-clean.png",
  "Nayara Energy": "/brands/nayara-clean.png",
  MRPL: "/brands/mrpl-clean.png",
};

const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M3 9 9 3M4 3h5v5" />
  </svg>
);

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  /* On refresh the browser restores a stale scroll offset, which leaves the hero sitting a little
     above the fold. This page is a pinned, scroll-driven story, so start a reload from the top. */
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type !== "reload" || window.location.hash) return;
    const prev = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const top = () => window.scrollTo(0, 0);
    top();
    const t = window.setTimeout(top, 120);
    window.addEventListener("load", top, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", top);
      history.scrollRestoration = prev;
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = [...el.querySelectorAll<HTMLElement>(".fz-word")];
    const bgs = [...el.querySelectorAll<HTMLElement>(".fz-bg")];
    const h1 = el.querySelector<HTMLElement>(".fz-h1")!;
    const names = WORDS.map((w) => w.word);
    const clock = el.querySelector<HTMLElement>("#fz-clk")!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1e9 });
    const now = () => Number(clock.currentTime || 0) / 1000;
    const SLOT = 1.9, IN = 0.5, OUT = 0.42;
    const ease = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeIn = (x: number) => x * x * x;
    const sstep = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
    let raf = 0;

    function frame() {
      const t = now(), k = Math.floor(t / SLOT), r = t - k * SLOT;
      const cur = k % 4, prev = (k + 3) % 4;
      words.forEach((w, i) => {
        let o = 0, y = 0, b = 0, s = 1;
        if (i === cur) {
          const e = ease(Math.min(1, r / IN));
          o = e; y = (1 - e) * 0.32; b = (1 - e) * 10; s = 0.96 + 0.04 * e;
          if (r > SLOT - OUT) { const q = easeIn((r - (SLOT - OUT)) / OUT); o *= 1 - q; y -= q * 0.16; b += q * 8; }
          if (k === 0) o *= ease(Math.min(1, t / IN));
        }
        w.style.opacity = o.toFixed(3);
        w.style.transform = `translateY(${y.toFixed(3)}em) scale(${s.toFixed(4)})`;
        w.style.filter = b > 0.05 ? `blur(${b.toFixed(2)}px)` : "none";
        if (i === cur) {
          const p = ease(Math.min(1, Math.max(0, (r - 0.06) / IN)));
          const bob = Math.sin(t * 2.1) * 0.028, tilt = Math.sin(t * 1.4 + 1) * 3;
          (w.firstElementChild as HTMLElement).style.transform =
            `translateY(${bob.toFixed(4)}em) scale(${(0.7 + 0.3 * p).toFixed(3)}) rotate(${((1 - p) * -14 + tilt).toFixed(2)}deg)`;
        }
      });
      const W = OUT + 0.35;
      let from = cur, to = cur, p = 0;
      if (r < 0.35 && k > 0) { from = prev; to = cur; p = sstep((OUT + r) / W); }
      else if (r > SLOT - OUT) { from = cur; to = (cur + 1) % 4; p = sstep((r - (SLOT - OUT)) / W); }
      bgs.forEach((bg, i) => {
        const o = i === to && i === from ? 1 : i === to ? p : i === from ? 1 - p : 0;
        bg.style.opacity = o.toFixed(3);
        bg.style.transform = `translate(${(Math.sin(t * 0.55 + i) * 2.2).toFixed(3)}%,${(Math.cos(t * 0.45 + i) * 1.6).toFixed(3)}%) scale(1.08)`;
      });
      h1.setAttribute("aria-label", `${names[cur]} made simple`);
      raf = requestAnimationFrame(frame);
    }

    if (RM) {
      words.forEach((w, i) => (w.style.opacity = i === 1 ? "1" : "0"));
      bgs.forEach((bg, i) => (bg.style.opacity = i === 1 ? "1" : "0"));
    } else {
      raf = requestAnimationFrame(frame);
    }

    const vis = () => (document.hidden ? clock.pause() : clock.play());
    document.addEventListener("visibilitychange", vis);
    return () => {
      cancelAnimationFrame(raf);
      clock.cancel();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const brands = fuelBrandLogos.map((b) => ({ ...b, image: CLEAN[b.name] ?? b.image }));

  return (
    <section ref={root} className="fz" aria-label="Fintoz">
      {[0, 1, 2, 3].map((i) => <div key={i} className="fz-bg" data-w={i} />)}
      <div className="fz-grain" />

      <div className="fz-hero">
        <h1 className="fz-h1" aria-label="Sales made simple">
          <span className="fz-l1" aria-hidden="true">
            {WORDS.map((w, i) => (
              <span key={w.word} className="fz-word" data-w={i}>
                <span className="fz-ic">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${FE}/${w.icon}.png`} alt="" />
                </span>
                {w.word}
              </span>
            ))}
          </span>
          <span className="fz-l2">made simple</span>
        </h1>
      </div>

      <div className="fz-row">
        <Link className="fz-btn" id="fz-pet" href="/products/petrozz">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/petrozz-mark.svg" alt="" />Explore Petrozz <Arrow />
        </Link>
        <Link className="fz-btn" id="fz-ami" href="/products/amigozz">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/amigozz-mark.svg" alt="" />Explore Amigozz <Arrow />
        </Link>
        <p className="fz-cap">
          Fintoz builds the software that runs fuel stations <br />and the teams behind them. Two products, one company.
        </p>
      </div>

      <div className="fz-band">
        <div className="fz-band-l">
          <b>Built for fuel stations across India</b>
          <span>Independent software, not affiliated with or endorsed by the fuel brands shown.</span>
        </div>
        <div className="fz-marq" aria-hidden="true">
          <div className="fz-marq-track">
            {[0, 1].map((n) => (
              <div className="fz-marq-set" key={n}>
                {brands.map((b) => (
                  <div key={b.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.image} alt={b.name} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="fz-clk" />
    </section>
  );
}
