import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Home } from "@/lib/homes";
import { fromISO, nightsBetween } from "@/lib/dates";
import { Monogram } from "../brand";
import { Vignette } from "./cards";
import { DoubleLine, KeyTag, Paper } from "./shapes";

const aed = (n: number) => n.toLocaleString("en-AE");
const part = (iso: string, o: Intl.DateTimeFormatOptions) => fromISO(iso).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });

/** One leaf of the desk calendar. The corner lifts when it is pointed at. */
function Leaf({ iso, label, time }: { iso: string; label: string; time: string }) {
  return (
    <div className="group relative min-w-0 flex-1 drop-shadow-[0_18px_20px_rgba(66,18,30,.2)]">
      <div className="bg-velvet px-4 pb-2.5 pt-5 text-center font-display text-lg italic leading-none text-timeless">{label}</div>
      {/* Binding rings slip over the top edge */}
      <span aria-hidden className="absolute -top-2.5 left-[26%] h-6 w-2 rounded-full border border-velvet bg-timeless-300" />
      <span aria-hidden className="absolute -top-2.5 right-[26%] h-6 w-2 rounded-full border border-velvet bg-timeless-300" />
      <div className="lining relative bg-ivory px-4 pb-8 pt-6 text-center [--c:22px] [clip-path:polygon(0_0,100%_0,100%_calc(100%-var(--c)),calc(100%-var(--c))_100%,0_100%)] group-hover:[--c:40px]">
        <time dateTime={iso}>
          <span className="block">{part(iso, { weekday: "long" })}</span>
          <span className="my-1 block font-display text-[4.6rem] font-medium leading-none text-velvet">{part(iso, { day: "numeric" })}</span>
          <span className="block font-display text-xl italic text-velvet">{part(iso, { month: "long" })}</span>
        </time>
        <span className="mt-3 block text-[0.95rem]">{time}</span>
      </div>
      <span aria-hidden className="absolute bottom-0 right-0 size-[22px] bg-[#c6b9a4] transition-[width,height] duration-300 [clip-path:polygon(0_0,100%_0,0_100%)] group-hover:size-[40px]" />
    </div>
  );
}

/** Arrival and departure as two leaves torn from the desk calendar. */
export function StayDates({ arrive, leave, checkIn = "15:00", checkOut = "11:00" }: { arrive: string; leave: string; checkIn?: string; checkOut?: string }) {
  const n = nightsBetween(arrive, leave);
  return (
    <div className="mx-auto w-full max-w-[560px] pt-3">
      <div className="flex gap-5 sm:gap-8">
        <Leaf iso={arrive} label="Arrive" time={`from ${checkIn}`} />
        <Leaf iso={leave} label="Leave" time={`by ${checkOut}`} />
      </div>
      <p className="mt-6 text-center font-display text-2xl italic text-velvet">{n} {n === 1 ? "night" : "nights"}</p>
    </div>
  );
}

/** Homes as a sheet of postage stamps, priced like stamps. The one you point at tears off. */
export function StampSheet({ homes }: { homes: Home[] }) {
  return (
    <ul className="grid grid-cols-2 drop-shadow-[0_20px_24px_rgba(66,18,30,.2)] lg:grid-cols-4">
      {homes.map((h, i) => (
        <li key={h.slug} className={`relative transition-transform duration-700 ease-[var(--ease-soft)] hover:z-10 hover:translate-x-1 hover:-translate-y-2 hover:rotate-3 focus-within:z-10 focus-within:-translate-y-2 focus-within:rotate-3 ${i === homes.length - 1 ? "z-10 translate-x-1 -translate-y-1.5 rotate-3 lg:translate-x-3" : ""}`}>
          <Link href={`/stays/${h.slug}`} aria-label={`${h.name}, ${h.neighbourhood}, from AED ${aed(h.fromAed)} a night`} className="stamp block bg-ivory">
            <div className="relative aspect-[4/5] overflow-hidden bg-timeless-300"><Image src={h.photos[1].src} alt={h.photos[1].alt} fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" /></div>
            <div className="lining flex flex-wrap items-end justify-between gap-x-3 px-1 pb-1 pt-3">
              <h3 className="font-display text-[1.3rem] font-medium italic leading-none">{h.short}</h3>
              <p className="font-display text-[1.3rem] font-medium leading-none text-velvet"><span className="font-sans text-[0.8rem] font-normal text-leather">from AED </span>{aed(h.fromAed)}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Terms for owners as a signed letter, closed with an oval wax seal that hangs over the foot. */
export function Agreement({ title, intro, terms, action }: { title: string; intro: string; terms: [string, string][]; action?: ReactNode }) {
  return (
    <div className="relative pb-14">
      <Paper surface="ivory" className="drop-shadow-[0_20px_24px_rgba(66,18,30,.16)]">
        <div className="px-8 pb-20 pt-12 md:px-14 md:pt-14">
          <h3 className="t-h2">{title}</h3>
          <p className="mt-5 max-w-[48ch]">{intro}</p>
          <dl className="lining mt-8 space-y-3.5">
            {terms.map(([k, v]) => <div key={k} className="flex gap-2"><dt>{k}</dt><span aria-hidden className="leader" /><dd className="text-right text-velvet">{v}</dd></div>)}
          </dl>
          {action && <div className="mt-9">{action}</div>}
        </div>
      </Paper>
      <span aria-hidden className="absolute bottom-0 right-10 flex h-[132px] w-[84px] rotate-6 items-center justify-center rounded-[48%_52%_50%_50%/38%_36%_40%_37%] bg-velvet shadow-[0_12px_18px_-6px_rgba(66,18,30,.6),inset_0_0_0_7px_var(--color-velvet-700),inset_0_0_0_8px_rgba(234,229,220,.25)] md:right-16">
        <Monogram tone="light" className="h-[84px] w-auto" />
      </span>
    </div>
  );
}

/** The way on to the next home, with its key hanging over the join. Foot of every home page. */
export function NextHome({ home: h }: { home: Home }) {
  return (
    <Link href={`/stays/${h.slug}`} className="group relative grid bg-palm-700 text-timeless on-dark sm:grid-cols-[1fr_1.1fr]">
      <span className="flex flex-col justify-center px-7 pb-24 pt-12 sm:py-16 sm:pr-20 md:px-14">
        <span className="font-display text-xl italic">The next key</span>
        <span className="t-h2 mt-3 text-balance font-display font-medium">{h.name}</span>
        <span className="mt-4">{h.neighbourhood}</span>
      </span>
      <span className="relative min-h-[260px] overflow-hidden bg-timeless-300">
        <Image src={h.photos[0].src} alt={h.photos[0].alt} fill sizes="(min-width:640px) 52vw, 100vw" className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-soft)] group-hover:scale-[1.03]" />
      </span>
      <KeyTag tone="ivory" cord={44} className="absolute! bottom-[205px] right-6 sm:bottom-auto sm:left-[47.6%] sm:right-auto sm:top-1/2 sm:-ml-[52px] sm:-mt-[110px]">
        <span className="font-display text-[1.25rem] italic leading-tight">Open the door</span>
      </KeyTag>
    </Link>
  );
}

/** When there is nothing to show: say so, then offer the next thing to do. The bird sits on the edge. */
export function EmptyState({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <div className="relative pt-[92px]">
      <Paper surface="cream">
        <div className="px-8 pb-16 pt-[136px] text-center md:px-12">
          <h3 className="t-h3">{title}</h3>
          <p className="mx-auto mt-3 max-w-[38ch]">{body}</p>
          {children && <div className="mt-7 flex flex-wrap items-center justify-center gap-6">{children}</div>}
        </div>
      </Paper>
      <div className="absolute left-1/2 top-0 -translate-x-1/2"><Vignette name="bird" oval={196} /></div>
    </div>
  );
}

/** Shape of a HomeCard while homes load. Its key swings gently so the wait reads as work, not as a fault. */
export function LoadingCard({ label = "Fetching the keys" }: { label?: string }) {
  return (
    <div role="status">
      <div className="relative">
        <div className="notch aspect-[4/5] bg-timeless-300 motion-safe:animate-pulse" />
        <DoubleLine single className="text-ivory" />
        <div className="absolute -bottom-[118px] right-5 z-10 origin-top motion-safe:animate-[ds-sway_2.6s_ease-in-out_infinite]">
          <KeyTag tone="velvet" cord={40}><Monogram tone="light" className="h-14 w-auto" /></KeyTag>
        </div>
      </div>
      <div className="min-h-[118px] pr-[136px] pt-6"><p className="font-display text-2xl italic text-velvet">{label}</p><span aria-hidden className="mt-4 block h-3 w-4/5 bg-timeless-300" /><span aria-hidden className="mt-2.5 block h-3 w-3/5 bg-timeless-300" /></div>
    </div>
  );
}
