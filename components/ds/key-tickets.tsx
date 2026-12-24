"use client";

import Image from "next/image";
import Link from "next/link";
import type { Home } from "@/lib/homes";
import { HomeKey } from "./keys";

const papers = {
  ivory: { body: "bg-ivory text-leather", head: "text-velvet", key: "text-velvet", hole: "var(--color-ivory)", stub: "bg-velvet text-timeless hover:bg-velvet-700" },
  velvet: { body: "bg-velvet text-timeless on-dark", head: "text-timeless", key: "text-timeless", hole: "var(--color-velvet)", stub: "bg-ivory text-velvet hover:bg-timeless-200" },
  palm: { body: "bg-palm-700 text-timeless on-dark", head: "text-timeless", key: "text-timeless", hole: "var(--color-palm-700)", stub: "bg-ivory text-velvet hover:bg-timeless-200" },
} as const;
export type TicketPaper = keyof typeof papers;

/** A home as an upright ticket carrying its own key. The body opens the home; the stub tears off and books it. */
export function KeyTicket({ home: h, paper = "ivory", photo = 220, onBook }: { home: Home; paper?: TicketPaper; photo?: number; onBook?: () => void }) {
  const t = papers[paper];
  return (
    <div className="group w-[270px] drop-shadow-[0_18px_20px_rgba(66,18,30,.2)] md:w-[330px]">
      <Link href={`/stays/${h.slug}`} draggable={false} className={`notch block pb-6 [--n:14px]! ${t.body}`}>
        <span className="relative block overflow-hidden bg-timeless-300" style={{ height: photo }}>
          <Image src={h.photos[0].src} alt={h.photos[0].alt} fill sizes="330px" draggable={false} className="object-cover" />
        </span>
        <span className="flex items-end justify-between gap-4 px-6 pt-6">
          <span className="min-w-0">
            <span className={`block text-balance font-display text-[1.65rem] font-medium leading-[1.05] md:text-[1.9rem] ${t.head}`}>{h.name}</span>
            <span className="mt-3 block">{h.neighbourhood}</span>
            <span className="lining block">{h.bedrooms} {h.bedrooms === 1 ? "bedroom" : "bedrooms"}, sleeps {h.guests}</span>
          </span>
          <span aria-hidden className={`shrink-0 ${t.key}`}><HomeKey home={h} hole={t.hole} className="h-[132px] w-auto" /></span>
        </span>
      </Link>
      <button
        type="button"
        onClick={onBook}
        aria-label={`Check dates for ${h.name}, from AED ${h.fromAed.toLocaleString("en-AE")} a night`}
        className={`notch relative flex min-h-[78px] w-full origin-top-left items-center justify-between gap-3 px-6 text-left md:px-7 transition-[transform,background-color] duration-500 ease-[var(--ease-soft)] [--n:14px]! hover:translate-y-1.5 hover:rotate-[1.5deg] focus-visible:underline focus-visible:underline-offset-4 ${t.stub}`}
      >
        <span aria-hidden className="absolute inset-x-5 top-0 border-t-2 border-dotted border-current opacity-60" />
        <span className="whitespace-nowrap font-display text-[1.4rem] font-medium">Check dates</span>
        <span className="lining whitespace-nowrap text-right leading-tight"><span className="text-[0.85rem]">from</span> AED {h.fromAed.toLocaleString("en-AE")}<span className="block text-[0.85rem]">a night</span></span>
      </button>
    </div>
  );
}

/** A guest's words on a ticket. The stub carries the key to the home they stayed in. */
export function ReviewTicket({ quote, name, date, home, paper = "velvet" }: { quote: string; name: string; date: string; home: Home; paper?: "velvet" | "palm" }) {
  const t = papers[paper];
  return (
    <figure className="flex flex-col drop-shadow-[0_20px_24px_rgba(66,18,30,.18)] sm:flex-row">
      <div className="notch flex min-w-0 flex-1 flex-col justify-between gap-8 bg-ivory px-8 py-10 [--n:18px]! md:px-12 md:py-12">
        <blockquote className="font-display text-[clamp(1.45rem,1.2rem+0.9vw,2.1rem)] font-medium leading-[1.22] text-velvet">&ldquo;{quote}&rdquo;</blockquote>
        <figcaption><span className="font-display text-xl italic text-velvet">{name}</span><span className="block">{date}</span></figcaption>
      </div>
      <div className={`notch relative flex items-center gap-6 px-8 py-6 [--n:18px]! sm:w-[190px] sm:flex-col sm:justify-center sm:px-5 sm:py-10 sm:text-center ${t.body}`}>
        <span aria-hidden className="absolute inset-x-6 top-0 border-t-2 border-dotted border-timeless/60 sm:inset-x-auto sm:inset-y-6 sm:left-0 sm:border-l-2 sm:border-t-0" />
        <span aria-hidden><HomeKey home={home} hole={t.hole} className="h-[110px] w-auto sm:h-[190px]" /></span>
        <Link href={`/stays/${home.slug}`} className="text-balance font-display text-[1.2rem] font-medium leading-tight underline-offset-4 hover:underline">{home.name}</Link>
      </div>
    </figure>
  );
}
