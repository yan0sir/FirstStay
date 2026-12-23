import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Home } from "@/lib/homes";
import { Monogram } from "../brand";
import { BrandIcon } from "../icons";
import { DoubleLine, KeyTag, Paper, Stamp, Tape } from "./shapes";

const aed = (n: number) => n.toLocaleString("en-AE");
/** Keeps "5-minute" on one line without touching the words of a quote. */
export const unbroken = (s: string) => s.replace(/(\d)-(?=\w)/g, "$1-\u2060");
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

type Drawing = "key" | "peony" | "palm" | "armchair" | "bird" | "burj";
const drawings: Record<Drawing, [number, number]> = {
  armchair: [449, 746], bird: [760, 805], burj: [420, 843], palm: [473, 746], peony: [760, 672], key: [726, 746],
};
/** Engraved drawing, still. It keeps its own oval, and is allowed to spill over whatever holds it. */
export function Engraving({ name, className = "", sizes = "220px" }: { name: Drawing; className?: string; sizes?: string }) {
  const [w, h] = drawings[name];
  return <Image src={`/brand/illustrations/${name}.png`} alt="" width={w} height={h} sizes={sizes} className={`h-auto ${className}`} />;
}

/* Where each drawing's oval sits inside its picture: left, right, top (fractions of the picture) */
const ovals: Record<Drawing, [number, number, number]> = {
  armchair: [0.14, 0.935, 0.038], bird: [0.417, 0.871, 0.137], burj: [0.074, 0.924, 0.145], palm: [0.095, 0.848, 0.038], peony: [0.292, 0.711, 0.043], key: [0.039, 0.525, 0.04],
};
/**
 * Engraving measured by its oval, not its picture: `oval` is the oval's height in px. Drawings line up
 * with each other and with the text, and tails, fronds and keys spill out past the box.
 */
export function Vignette({ name, oval, plate = false, className = "" }: { name: Drawing; oval: number; plate?: boolean; className?: string }) {
  const [w, h] = drawings[name];
  const [l, r, t] = ovals[name];
  const box = oval / 1.93;
  const width = box / (r - l);
  return (
    <div aria-hidden className={`relative ${className}`} style={{ width: box, height: oval }}>
      {plate && <span className="absolute -inset-[5px] rounded-full bg-timeless" />}
      <Image src={`/brand/illustrations/${name}.png`} alt="" width={w} height={h} sizes={`${Math.round(width)}px`} className="absolute h-auto max-w-none" style={{ width, left: -l * width, top: (-t * width * h) / w }} />
    </div>
  );
}

/** The home card. Notched photo; the nightly price hangs off the frame on a key tag. */
export function HomeCard({ home: h, sizes = "(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw", ratio = "aspect-[4/5]" }: { home: Home; sizes?: string; ratio?: string }) {
  const [a, b] = h.photos;
  return (
    <Link href={`/stays/${h.slug}`} className="group relative block" aria-label={`${h.name}, ${h.neighbourhood}, from AED ${aed(h.fromAed)} a night`}>
      <div className="relative">
        <div className={`notch relative overflow-hidden bg-timeless-300 ${ratio}`}>
          <Image src={a.src} alt={a.alt} fill sizes={sizes} className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-soft)] group-hover:scale-[1.04]" />
          <Image src={b.src} alt="" fill sizes={sizes} className="object-cover opacity-0 transition-opacity duration-[1200ms] group-hover:opacity-100 group-focus-visible:opacity-100" />
        </div>
        <DoubleLine single className="text-timeless" />
        <KeyTag className="absolute! -bottom-[118px] right-5 z-10" cord={40}>
          <span className="text-[0.75rem] leading-none">from AED</span>
          <span className="lining mt-1 font-display text-[1.65rem] font-medium leading-none">{aed(h.fromAed)}</span>
          <span className="mt-1.5 text-[0.75rem] leading-none">a night</span>
        </KeyTag>
      </div>
      <div className="min-h-[118px] pr-[136px] pt-5">
        <h3 className="t-h3">{h.name}</h3>
        <p className="mt-2 text-[0.95rem]">{h.neighbourhood}</p>
        <p className="text-[0.95rem]">{plural(h.bedrooms, "bedroom")}, {plural(h.guests, "guest")}</p>
      </div>
    </Link>
  );
}

// Size and position chosen so each drawing leaves the label somewhere: a cuff, a tail, a frond
const labelSpot: Record<Drawing, { oval: number; at: string }> = {
  key: { oval: 172, at: "-left-2" }, bird: { oval: 164, at: "left-[62px]" }, palm: { oval: 236, at: "left-6" },
  burj: { oval: 226, at: "left-9" }, armchair: { oval: 226, at: "left-9" }, peony: { oval: 160, at: "left-12" },
};

/** Neighbourhood card: a luggage label. The drawing leans out over the top and bottom edges. */
export function PlaceLabel({ name, title, drawing, meta, href }: { name: string; title: string; drawing: Drawing; meta: string; href: string }) {
  return (
    <a href={href} className="group relative block h-full">
      <Paper surface="cream" className="h-full">
        <div className="flex h-full min-h-[208px] flex-col justify-center py-6 pl-[188px] pr-7">
          <h3 className="t-h3">{name}</h3>
          <p className="mt-2 font-display text-[1.15rem] italic leading-snug text-leather">{title}</p>
          <p className="mt-3 text-[0.95rem]">{meta}</p>
        </div>
      </Paper>
      <div className={`absolute top-1/2 -translate-y-1/2 transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-[54%] ${labelSpot[drawing].at}`}>
        <Vignette name={drawing} oval={labelSpot[drawing].oval} />
      </div>
    </a>
  );
}

/** Postage stamp with a photo and a line of place. */
export function PlaceStamp({ src, alt, name, className = "" }: { src: string; alt: string; name: string; className?: string }) {
  return (
    <Stamp className={className}>
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image src={src} alt={alt} fill sizes="260px" className="object-cover" />
      </div>
      <p className="pb-0.5 pt-2.5 text-center font-display text-lg italic leading-none text-velvet">{name}</p>
    </Stamp>
  );
}

/** Guest review as a letter, taped at the corner, with a snapshot of the home. */
export function GuestLetter({ quote, name, date, home, photo, className = "" }: { quote: string; name: string; date: string; home: string; photo?: string; className?: string }) {
  return (
    <figure className={`relative ${photo ? "pr-10 pt-8 sm:pr-20" : "pt-3"} ${className}`}>
      <div className="relative -rotate-1 bg-ivory px-7 pb-9 pt-11 shadow-[0_26px_50px_-32px_rgba(66,18,30,.45)] md:px-10">
        <Tape className="-top-3 left-8 -rotate-3" />
        <p className={`font-display text-lg italic text-palm-700 ${photo ? "pr-20" : ""}`}>Dear FirstStay,</p>
        <blockquote className={`mt-3 font-display text-[clamp(1.35rem,1.15rem+.8vw,1.85rem)] font-medium leading-[1.2] text-velvet ${photo ? "sm:pr-16" : ""}`}>{unbroken(quote)}</blockquote>
        <figcaption className="mt-6">
          <span className="font-display text-xl italic text-velvet">{name}</span>
          <span className="block text-[0.95rem]">{date}, {home}</span>
        </figcaption>
      </div>
      {photo && (
        <div aria-hidden className="absolute right-0 top-0 w-[32%] max-w-[150px] rotate-6 bg-ivory p-2 pb-7 shadow-[0_18px_30px_-16px_rgba(66,18,30,.5)]">
          <div className="relative aspect-square overflow-hidden"><Image src={photo} alt="" fill sizes="150px" className="object-cover" /></div>
        </div>
      )}
    </figure>
  );
}

/** Price summary as the hotel bill: leaders, a double rule above the total, a torn foot. */
export function Bill({ home: h, nights, dates, action }: { home: Home; nights: number; dates: string; action?: ReactNode }) {
  const rows: [string, string][] = [
    ["Dates", dates],
    [`${plural(nights, "night")} at AED ${aed(h.fromAed)}`, `AED ${aed(nights * h.fromAed)}`],
    ["Taxes and fees", "shown before you pay"],
  ];
  return (
    <div className="drop-shadow-[0_22px_26px_rgba(66,18,30,.2)]">
      <div className="torn lining bg-ivory px-7 pb-10 pt-8 md:px-9">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h3 className="t-h3">{h.name}</h3>
            <p className="mt-1.5 text-[0.95rem]">{h.neighbourhood}</p>
          </div>
          <Monogram className="h-14 w-auto shrink-0" />
        </div>
        <dl className="mt-7 space-y-3">
          {rows.map(([k, v]) => (
            <div key={k} className="flex gap-2"><dt>{k}</dt><span aria-hidden className="leader" /><dd className="text-right text-velvet">{v}</dd></div>
          ))}
          <div className="double-rule mt-6! text-velvet" aria-hidden />
          <div className="flex items-baseline justify-between text-velvet">
            <dt className="font-display text-2xl italic">Your stay</dt>
            <dd className="font-display text-[2rem] font-medium leading-none">AED {aed(nights * h.fromAed)}</dd>
          </div>
        </dl>
        {action && <div className="mt-7">{action}</div>}
      </div>
    </div>
  );
}

/** Arrival details as a key-card sleeve. The card slides out on hover, focus or tap. */
export function KeySleeve({ home: h }: { home: Home }) {
  return (
    <div className="group relative pt-20" tabIndex={0} role="group" aria-label={`Arrival details for ${h.name}`}>
      <div className="absolute inset-x-[7%] top-3 h-[62%] bg-velvet text-timeless transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-6 group-focus-visible:-translate-y-6">
        <div className="flex items-center justify-between px-6 pt-3">
          <p className="font-display text-xl italic leading-tight">{h.short}</p>
          <Monogram tone="light" className="h-11 w-auto" />
        </div>
      </div>
      <div className="thumb-cut relative bg-palm-700 px-7 pb-8 pt-14 text-timeless on-dark">
        <h3 className="t-h3 text-timeless!">Your key is ready</h3>
        <dl className="lining mt-6 grid grid-cols-2 gap-x-6">
          <div className="border-t border-timeless/45 pt-3"><dt className="text-[0.95rem]">Arrive from</dt><dd className="mt-1 font-display text-[2rem] leading-none">{h.checkIn}</dd></div>
          <div className="border-t border-timeless/45 pt-3"><dt className="text-[0.95rem]">Leave by</dt><dd className="mt-1 font-display text-[2rem] leading-none">{h.checkOut}</dd></div>
        </dl>
      </div>
    </div>
  );
}

/**
 * One service or promise; the engraving climbs out of the paper. Green ink disappears on green or red,
 * so coloured paper only takes the drawings that stay inside their oval.
 */
type ServiceProps = { title: string; body: string } & ({ surface: "palm" | "velvet"; drawing: "armchair" | "palm" | "burj" } | { surface?: "cream" | "ivory"; drawing: Drawing });
export function ServiceCard({ drawing, title, body, surface = "cream" }: ServiceProps) {
  const dark = surface === "palm" || surface === "velvet";
  return (
    <div className="group relative h-full pt-28">
      <Paper surface={surface} className="h-full">
        <div className="px-10 pb-11 pt-[124px]">
          <h3 className={`t-h3 ${dark ? "text-timeless!" : ""}`}>{title}</h3>
          <p className="mt-3">{body}</p>
        </div>
      </Paper>
      <div className="absolute left-11 top-0 transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-2">
        <Vignette name={drawing} oval={208} plate={dark} />
      </div>
    </div>
  );
}

/** The host's calling card. */
export function CallingCard({ name, role, lines }: { name: string; role: string; lines: { label: string; value: string; href: string }[] }) {
  return (
    <Paper surface="ivory" className="drop-shadow-[0_20px_24px_rgba(66,18,30,.16)]">
      <div className="lining grid min-h-[230px] grid-cols-[auto_1fr] items-center gap-8 px-9 py-9">
        <Monogram className="h-28 w-auto" />
        <div>
          <h3 className="t-h3">{name}</h3>
          <p className="mt-1 font-display text-lg italic">{role}</p>
          <ul className="mt-2">
            {lines.map((l) => (
              <li key={l.label}><a href={l.href} className="inline-flex min-h-11 items-center text-velvet underline decoration-velvet/35 underline-offset-4 transition-colors hover:decoration-velvet">{l.value}<span className="sr-only"> ({l.label})</span></a></li>
            ))}
          </ul>
        </div>
      </div>
    </Paper>
  );
}

/** Small labelled fact with a brand icon. */
export const Fact = ({ icon, children }: { icon: string; children: ReactNode }) => (
  <span className="inline-flex items-center gap-2.5"><BrandIcon name={icon} className="size-6 text-palm-700" />{children}</span>
);
