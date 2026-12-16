"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { AttendancePreview, PumpPreview } from "@/components/product-preview";

/* 3D icons by Icons8 (3D Fluency), linked directly. */
const IC = "https://img.icons8.com/3d-fluency/94/";
const icon = (name: string) => `${IC}${name}.png`;

/** Splits "plain *accent* plain" into word spans so they can animate or light up. */
function Words({ text, stagger = false }: { text: string; stagger?: boolean }) {
  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean);
  let k = 0;
  return (
    <>
      {parts.map((part, pi) => {
        const ac = part.startsWith("*");
        const txt = ac ? part.slice(1, -1) : part;
        const ws = txt.split(/\s+/).filter(Boolean);
        const next = (parts[pi + 1] ?? "").replace(/^\*/, "");
        return ws.map((w, i) => {
          const last = i === ws.length - 1;
          const space = last ? (ac ? /^\s/.test(next) : /\s$/.test(txt)) : true;
          const style = stagger ? ({ "--k": k++ } as React.CSSProperties) : undefined;
          return (
            <Fragment key={`${pi}-${i}`}>
              <span className={ac ? "ac" : undefined} style={style}>{w}</span>
              {space ? " " : null}
            </Fragment>
          );
        });
      })}
    </>
  );
}

function Crop({ children }: { children: ReactNode }) {
  return (
    <div className="fz-vis">
      <div className="fz-crop"><div className="fz-crop-fig">{children}</div></div>
    </div>
  );
}

type Card = { icon: string; title: string; text: string; visual: ReactNode; more?: { href: string; label: string } };

function Story({
  id, tone, name, mark, tag, toasts, dash, words, cards,
}: {
  id: string; tone: "pet" | "ami"; name: string; mark: string; tag: string;
  toasts: [{ icon: string; t: string; s: string }, { icon: string; t: string; s: string }];
  dash: ReactNode; words: string; cards: Card[];
}) {
  const dark = tone === "ami";
  return (
    <section id={id} className={`fz-show ${tone}${dark ? " dark" : ""}`} data-theme={dark ? "dark" : "light"}>
      <div className="fz-open">
        <div className="fz-open-in">
          <div className="fz-wrap">
            <div className="fz-sh">
              <div className="tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mark} alt="" />
              </div>
              <div>
                <h2>{name}</h2>
                <small className="fz-tag"><Words text={tag} stagger /></small>
              </div>
            </div>
            <div className="fz-panel">
              <div className="fz-dev">{dash}</div>
              {toasts.map((t, i) => (
                <div key={t.t} className={`fz-toast ${i === 0 ? "a" : "b"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.icon} alt="" />
                  <div>{t.t}<small>{t.s}</small></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fz-say">
        <div className="fz-say-in">
          <div className="fz-wrap"><p className="fz-words"><Words text={words} /></p></div>
        </div>
      </div>

      <div className="fz-wrap">
        <div className="fz-stack" style={{ "--m": cards.length - 1 } as React.CSSProperties}>
          <div className="fz-stage">
          {cards.map((c, i) => (
            <article key={c.title} className="fz-sc" style={{ "--i": i } as React.CSSProperties}>
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="ic" src={c.icon} alt="" />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.more ? <Link className="fz-more" href={c.more.href}>{c.more.label} &rarr;</Link> : null}
              </div>
              {c.visual}
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeStories() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = () => matchMedia("(max-width:900px)").matches;
    const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

    /* crop previews: show the top-left of the 1600x1050 UI, scaled to cover their frame */
    function fit() {
      el!.querySelectorAll<HTMLElement>(".fz-crop").forEach((c) => {
        const fig = c.firstElementChild as HTMLElement | null;
        if (fig) fig.style.transform = `scale(${Math.max(c.clientWidth / 1200, c.clientHeight / 1000)})`;
      });
    }

    const wordBlocks = [...el.querySelectorAll<HTMLElement>(".fz-words")].map((p) => ({
      p, spans: [...p.querySelectorAll<HTMLElement>(":scope > span")], track: p.closest(".fz-say") as HTMLElement,
    }));
    const opens = [...el.querySelectorAll<HTMLElement>(".fz-open")];
    const stacks = [...el.querySelectorAll<HTMLElement>(".fz-stack")].map((s) => ({ s, stage: s.querySelector<HTMLElement>(".fz-stage")!, cards: [...s.querySelectorAll<HTMLElement>(".fz-sc")] }));
    const themed = [...el.querySelectorAll<HTMLElement>("[data-theme]")];

    const vio = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("seen"); }),
      { threshold: 0.4 },
    );
    el.querySelectorAll(".fz-vis").forEach((v) => vio.observe(v));

    function tick() {
      const H = innerHeight;
      const small = mobile();
      opens.forEach((o) => {
        const r = o.getBoundingClientRect(), span = r.height - H;
        const raw = span > 0 ? clamp(-r.top / span / 0.62) : 1;
        const e = RM || small ? 1 : 1 - Math.pow(1 - clamp((raw - 0.08) / 0.92), 3);
        const p = o.querySelector<HTMLElement>(".fz-panel")!, sh = o.querySelector<HTMLElement>(".fz-sh")!;
        p.style.setProperty("--ty", `${((1 - e) * H * 0.85).toFixed(1)}px`);
        p.style.setProperty("--ps", (0.78 + 0.22 * e).toFixed(4));
        p.style.opacity = clamp(e * 2.2).toFixed(3);
        p.querySelector<HTMLElement>(".fz-dev")!.style.setProperty("--py", `${((1 - e) * -60).toFixed(1)}px`);
        sh.style.transform = `translateY(${((1 - e) * H * 0.27).toFixed(1)}px) scale(${(1 + (1 - e) * 0.28).toFixed(4)})`;
        o.classList.toggle("shown", e > 0.7);
        o.classList.toggle("tagged", RM || r.top < H * 0.55);
      });
      wordBlocks.forEach(({ p, spans, track }) => {
        const tr = track.getBoundingClientRect(), r = p.getBoundingClientRect();
        const prog = tr.height > H * 1.2
          ? clamp((-tr.top + H * 0.05) / (tr.height - H) / 0.85)
          : clamp((H * 0.88 - r.top) / (H * 0.88 - H * 0.32 + r.height * 0.2));
        const n = prog * spans.length;
        spans.forEach((s, i) => s.classList.toggle("lit", RM || i < n));
      });
      stacks.forEach(({ s, stage, cards }) => {
        if (small) { cards.forEach((c) => { c.style.transform = ""; c.style.filter = ""; }); return; }
        /* the stage is pinned for the whole stack; d = how far we have scrolled while pinned (Krepling-style) */
        const stageH = stage.offsetHeight;
        const d = (H - stageH) / 2 - s.getBoundingClientRect().top;
        const step = H * 0.78;
        const ease = (x: number) => 1 - Math.pow(1 - x, 2);
        cards.forEach((c, i) => {
          const enter = i === 0 ? 1 : ease(clamp((d - (i - 1) * step) / (step * 0.9)));
          const prog = i < cards.length - 1 ? ease(clamp((d - i * step) / (step * 0.9))) : 0;
          const ty = (1 - enter) * (H - (H - stageH) / 2 + 80);
          const sc = (1 + 0.12 * (1 - enter)) * (1 - 0.04 * prog);
          c.style.transform = `translateY(${ty.toFixed(1)}px) perspective(1500px) rotateX(${(-16 * (1 - enter)).toFixed(2)}deg) scale(${sc.toFixed(4)})`;
          c.style.filter = prog > 0 ? `brightness(${(1 - 0.14 * prog).toFixed(3)})` : "";
        });
      });
      let dark = false;
      themed.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top < H * 0.5 && r.bottom > H * 0.5 && s.dataset.theme === "dark") dark = true;
      });
      document.body.classList.toggle("fz-dark", dark);
    }

    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; tick(); }); };
    const onResize = () => { fit(); onScroll(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    fit(); tick();
    const settle = window.setTimeout(() => { fit(); tick(); }, 400);
    return () => {
      window.clearTimeout(settle);
      cancelAnimationFrame(raf);
      vio.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.body.classList.remove("fz-dark");
    };
  }, []);

  return (
    <div ref={root}>
      <Story
        id="petrozz" tone="pet" name="Petrozz" mark="/petrozz-mark.svg"
        tag="Run your whole *pump*, from nozzle to *profit*."
        toasts={[
          { icon: icon("price-tag"), t: "Fuel rate saved", s: "Petrol rate updated for all nozzles" },
          { icon: icon("checkmark"), t: "Daily report locked", s: "Collections reconciled for the shift" },
        ]}
        dash={<PumpPreview />}
        words="Bill every litre, *track every tank* and *close every shift* without the paperwork."
        cards={[
          { icon: icon("gas-pump"), title: "Sales to daily closing", text: "Bill every sale and close each shift with a clear daily report.", visual: <Crop><PumpPreview screen="Sales" /></Crop> },
          { icon: icon("oil-storage-tank"), title: "Stock, from delivery to sale", text: "Track purchases, tank levels and dip readings, and spot variation early.", visual: <Crop><PumpPreview screen="Dip" /></Crop> },
          { icon: icon("wallet"), title: "Customers, credit & loyalty", text: "Manage credit and collections, and reward repeat customers.", visual: <Crop><PumpPreview screen="Credit customers" /></Crop> },
          { icon: icon("combo-chart"), title: "A clear view of your business", text: "See profit, expenses and reports across every outlet.", visual: <Crop><PumpPreview screen="DSR" /></Crop>, more: { href: "/products/petrol-pump-management", label: "Explore Petrozz" } },
        ]}
      />

      <Story
        id="amigozz" tone="ami" name="Amigozz" mark="/amigozz-mark.svg"
        tag="Every shift *counted*. Every salary *right*."
        toasts={[
          { icon: icon("location"), t: "Ravi Kumar checked in", s: "GPS verified, inside the geofence" },
          { icon: icon("money-bag"), t: "Payslips are ready", s: "Salaries calculated from attendance" },
        ]}
        dash={<AttendancePreview />}
        words="Know *who’s at work*, keep every shift covered and turn *hours into accurate pay*."
        cards={[
          { icon: icon("location"), title: "Know who’s at work", text: "Check-ins with GPS, geofencing and selfie or face verification.", visual: <Crop><AttendancePreview screen="Attendance" /></Crop> },
          { icon: icon("calendar"), title: "Keep every shift covered", text: "Plan rosters, leave and overtime in one place.", visual: <Crop><AttendancePreview screen="Shifts & Rosters" /></Crop> },
          { icon: icon("money-bag"), title: "Turn hours into accurate pay", text: "Salaries and payslips, calculated from attendance.", visual: <Crop><AttendancePreview screen="Payroll" /></Crop> },
          { icon: icon("group"), title: "Bring every branch together", text: "Review attendance and payroll across every location.", visual: <Crop><AttendancePreview /></Crop>, more: { href: "/products/attendance-payroll", label: "Explore Amigozz" } },
        ]}
      />
    </div>
  );
}
