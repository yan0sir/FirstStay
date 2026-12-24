import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Lockup } from "../brand";
import { KeyTag } from "./shapes";

type Photo = { src: string; alt: string };

const frames = [
  { w: "lg:w-[27%]", o: "lg:order-1", r: "aspect-[4/5]", cord: 60, tone: "border-velvet" }, { w: "lg:w-[19%]", o: "lg:order-2", r: "aspect-square", cord: 120, tone: "border-palm-700" },
  { w: "lg:w-[29%]", o: "lg:order-3", r: "aspect-[4/3]", cord: 78, tone: "border-velvet" }, { w: "lg:w-[17%]", o: "lg:order-4", r: "aspect-[3/4]", cord: 136, tone: "border-leather" },
];
/** Framed photographs hung at different heights from one picture rail. */
export function GalleryWall({ photos }: { photos: Photo[] }) {
  return (
    <div className="relative">
      <div aria-hidden className="double-rule text-velvet" />
      {/* Phones: two chains, each lower picture hanging from the one above. Desktop: four in a row. */}
      <div className="flex items-start gap-x-5 lg:justify-between lg:gap-0">
        {[[0, 2], [1, 3]].map((chain) => (
          <div key={chain[0]} className="min-w-0 flex-1 lg:contents">
            {chain.filter((i) => photos[i]).map((i) => {
              const p = photos[i], f = frames[i];
              return (
                <div key={p.src} className={`swing [--swing:1.4deg] ${f.w} ${f.o}`}>
                  <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="block w-full" style={{ height: f.cord }}><path d="M12 100L50 0L88 100" fill="none" stroke="#7b826c" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg>
                  <div className={`border-[9px] bg-ivory p-3 shadow-[0_26px_36px_-18px_rgba(66,18,30,.5)] md:p-5 ${f.tone}`}>
                    <div className={`relative overflow-hidden ${f.r}`}><Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 28vw, 45vw" className="object-cover" /></div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

type Pin = { name: string; note: string; href: string; geo: { lat: number; lng: number } };
/**
 * The folded map from the front desk. Pins are placed from real coordinates, so the distances between
 * them are true to each other. No coastline is drawn because we do not have one to draw.
 */
export function AreaMap({ pins, children }: { pins: Pin[]; children: ReactNode }) {
  const kx = Math.cos((25.15 * Math.PI) / 180);
  const west = Math.min(...pins.map((p) => p.geo.lng)), north = Math.max(...pins.map((p) => p.geo.lat));
  const span = (Math.max(...pins.map((p) => p.geo.lng)) - west) * kx;
  const at = (p: Pin) => ({ x: ((p.geo.lng - west) * kx) / span, y: (north - p.geo.lat) / span });
  // Share of the sheet's width the pins take up, and the sheet's own proportions
  const desk = { w: 50, left: 10, top: 13, ratio: 2.2 }, phone = { w: 66, left: 14, top: 24, ratio: 1.15 };
  const css = (p: Pin) => {
    const { x, y } = at(p);
    return { "--x": `${desk.left + x * desk.w}%`, "--y": `${desk.top + y * desk.w * desk.ratio}%`, "--mx": `${phone.left + x * phone.w}%`, "--my": `${phone.top + y * phone.w * phone.ratio}%` } as CSSProperties;
  };
  const folds = "bg-[linear-gradient(90deg,transparent_24.4%,rgba(94,80,75,.16)_25%,rgba(255,255,255,.35)_25.1%,transparent_27%,transparent_49.4%,rgba(94,80,75,.16)_50%,rgba(255,255,255,.35)_50.1%,transparent_52%,transparent_74.4%,rgba(94,80,75,.16)_75%,rgba(255,255,255,.35)_75.1%,transparent_77%)]";
  const route = [...pins].sort((a, b) => a.geo.lng - b.geo.lng);
  const line = (g: typeof desk) => route.map((p, i) => { const { x, y } = at(p); return `${i ? "L" : "M"}${g.left + x * g.w} ${g.top + y * g.w * g.ratio}`; }).join("");
  return (
    <div className="lg:pb-24">
      <div className="relative bg-ivory shadow-[0_30px_50px_-32px_rgba(66,18,30,.5)] lg:aspect-[2.2]">
        <span aria-hidden className={`absolute inset-0 ${folds}`} />
        <span aria-hidden className="absolute inset-4 border border-palm/60 lg:inset-5" />
        <div className="relative aspect-[1.15] lg:static lg:aspect-auto">
          {[["lg:hidden", phone], ["max-lg:hidden", desk]].map(([c, g]) => (
            <svg key={c as string} aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 size-full ${c}`}><path d={line(g as typeof desk)} fill="none" stroke="#7b826c" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
          ))}
          <span aria-hidden className="absolute left-[9%] top-[13%] font-display text-xl italic text-palm-700 lg:left-[13%] lg:top-[24%] lg:text-3xl">Arabian Gulf</span>
          {pins.map((p) => (
            <a key={p.name} href={p.href} style={css(p)} className="group absolute left-[var(--mx)] top-[var(--my)] block size-11 -translate-x-1/2 -translate-y-1/2 lg:left-[var(--x)] lg:top-[var(--y)]" aria-label={`${p.name}, ${p.note}`}>
              <span aria-hidden className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-velvet" />
              <span aria-hidden className={`absolute whitespace-nowrap font-display text-[1.05rem] font-medium leading-none text-velvet lg:hidden ${p === route[0] ? "-left-1 top-9" : p === route[route.length - 1] ? "bottom-9 right-0" : "left-1/2 top-9 -translate-x-1/2"}`}>{p.name}</span>
              <span aria-hidden className="absolute left-1/2 top-1/2 -ml-[52px] hidden lg:block"><KeyTag cord={44}><span className="font-display text-[1.08rem] font-medium leading-[1.05]">{p.name}</span><span className="mt-1.5 text-[0.8rem] leading-none">{p.note}</span></KeyTag></span>
            </a>
          ))}
        </div>
        <div className="relative px-9 pb-12 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:w-[25%] lg:flex-col lg:justify-center lg:pb-0 lg:pl-8 lg:pr-12">{children}</div>
      </div>
    </div>
  );
}

type DirectoryLink = { label: string; href: string };
/** Site footer as the directory in a hotel lobby. An optional tag hangs from its top edge. */
export function Directory({ columns, tag, foot }: { columns: { title: string; links: DirectoryLink[] }[]; tag?: ReactNode; foot: ReactNode }) {
  const row = "flex min-h-12 items-center transition-[padding] duration-500 ease-[var(--ease-soft)] hover:pl-2";
  const link = (l: DirectoryLink) =>
    l.href.startsWith("/") ? <Link href={l.href} className={row}>{l.label}</Link>
    : <a href={l.href} className={row} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{l.label}</a>;
  return (
    <div className="group on-dark relative bg-velvet text-timeless">
      <div className="container-x relative pb-8 pt-14 md:pt-16">
        {tag && <KeyTag tone="ivory" cord={40} className="absolute! -top-8 right-5 md:right-16">{tag}</KeyTag>}
        <Lockup tone="light" />
        <div className={`mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-20 ${columns.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-display text-[1.6rem] font-normal italic text-timeless">{c.title}</h3>
              <ul className="mt-3 border-t border-timeless/35">
                {c.links.map((l) => <li key={l.label} className="border-b border-timeless/20">{link(l)}</li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div aria-hidden className="double-rule mt-14 text-timeless/45" />
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 pt-6 text-[0.95rem]">{foot}</div>
      </div>
    </div>
  );
}
