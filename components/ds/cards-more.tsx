import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Home } from "@/lib/homes";
import { Monogram } from "../brand";
import { BrandIcon } from "../icons";
import { unbroken, Vignette } from "./cards";
import { DoubleLine, KeyTag, Paper, Stamp } from "./shapes";

const aed = (n: number) => n.toLocaleString("en-AE");
const label = (h: Home) => `${h.name}, ${h.neighbourhood}, from AED ${aed(h.fromAed)} a night`;
type Photo = { src: string; alt: string };

/* ── Homes ─────────────────────────────────────────────────────────────── */

/** A home as a travel ticket. The bitten corners of its two halves meet as the perforation; the stub pulls away. */
export function Ticket({ home: h }: { home: Home }) {
  return (
    <Link href={`/stays/${h.slug}`} aria-label={label(h)} className="group flex flex-col drop-shadow-[0_18px_22px_rgba(66,18,30,.16)] sm:flex-row">
      <div className="notch grid min-w-0 flex-1 bg-ivory text-leather [--n:14px]! sm:grid-cols-[38%_1fr]">
        <div className="relative min-h-[210px] overflow-hidden bg-timeless-300">
          <Image src={h.photos[0].src} alt={h.photos[0].alt} fill sizes="(min-width:1024px) 20vw, 90vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-between gap-6 px-7 py-7">
          <div>
            <h3 className="t-h3">{h.name}</h3>
            <p className="mt-2 text-[0.95rem]">{h.neighbourhood}</p>
          </div>
          <dl className="lining flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-4 text-[0.95rem]">
            <div><dt>Bedrooms</dt><dd className="font-display text-2xl font-medium leading-tight text-velvet">{h.bedrooms}</dd></div>
            <div><dt>Guests</dt><dd className="font-display text-2xl font-medium leading-tight text-velvet">{h.guests}</dd></div>
            <div><dt>Arrive from</dt><dd className="font-display text-2xl font-medium leading-tight text-velvet">{h.checkIn}</dd></div>
          </dl>
        </div>
      </div>
      <div className="notch on-dark relative bg-velvet text-timeless transition-transform duration-700 ease-[var(--ease-soft)] [--n:14px]! sm:w-[136px] sm:origin-bottom-left sm:group-hover:translate-x-2 sm:group-hover:rotate-2 sm:group-focus-visible:translate-x-2">
        <span aria-hidden className="absolute inset-x-5 top-0 border-t-2 border-dotted border-timeless/60 sm:inset-x-auto sm:inset-y-5 sm:left-0 sm:border-l-2 sm:border-t-0" />
        <div className="lining flex h-full items-center justify-between gap-4 px-7 py-5 sm:flex-col sm:justify-center sm:px-3 sm:text-center">
          <Monogram tone="light" className="h-12 w-auto sm:h-14" />
          <p className="leading-tight"><span className="text-[0.85rem]">from AED</span><span className="mx-1.5 font-display text-[1.9rem] font-medium leading-none sm:mx-0 sm:my-1 sm:block">{aed(h.fromAed)}</span><span className="text-[0.85rem]">a night</span></p>
        </div>
      </div>
    </Link>
  );
}

const TAG = "M150 0C180 0 196 20 202 44L290 100V450A30 30 0 0 0 260 480H40A30 30 0 0 0 10 450V100L98 44C104 20 120 0 150 0ZM132 40A18 18 0 1 0 168 40A18 18 0 1 0 132 40Z";
const tagTone = {
  velvet: { fill: "#42121e", ink: "#eae5dc", text: "text-timeless", head: "text-timeless!" },
  palm: { fill: "#5a604c", ink: "#eae5dc", text: "text-timeless", head: "text-timeless!" },
  ivory: { fill: "#f4f0e9", ink: "#42121e", text: "text-leather", head: "" },
} as const;

/** A home as an oversized luggage tag hanging from a cord, with the photograph set into it. Made for rails. */
export function TagCard({ home: h, tone = "velvet" }: { home: Home; tone?: keyof typeof tagTone }) {
  const t = tagTone[tone];
  return (
    <Link href={`/stays/${h.slug}`} aria-label={label(h)} className="group block pt-[17.34%]">
      <div className="swing relative aspect-[300/480] [--swing:-2.5deg] [container-type:inline-size]">
        <svg aria-hidden viewBox="0 0 300 480" className="absolute inset-0 size-full overflow-visible drop-shadow-[0_20px_24px_rgba(66,18,30,.24)]">
          <path d={TAG} fill={t.fill} fillRule="evenodd" />
          <path d="M150 -52C136 -20 138 10 148 42M150 -52C166 -18 162 12 152 42" fill="none" stroke="#7b826c" strokeWidth="2" />
          <rect x="145" y="-57" width="10" height="10" transform="rotate(45 150 -52)" fill="#42121e" />
          <path d="M150 68L280 116V446A38 38 0 0 0 256 470H44A38 38 0 0 0 20 446V116Z" fill="none" stroke={t.ink} strokeOpacity=".45" />
        </svg>
        <div className="absolute inset-x-[10.5%] bottom-[31%] top-[26%] overflow-hidden bg-timeless-300">
          <Image src={h.photos[0].src} alt={h.photos[0].alt} fill sizes="300px" className="object-cover" />
        </div>
        <div className={`lining absolute inset-x-[10%] bottom-[4%] top-[70.5%] flex flex-col items-center justify-center text-center ${t.text}`}>
          <h3 className={`font-display text-[9cqw] font-medium leading-none ${t.head}`}>{h.name}</h3>
          <p className="mt-[2.5cqw] text-[max(5.4cqw,14px)] leading-tight">{h.neighbourhood}</p>
          <p className="mt-[1cqw] text-[max(5.4cqw,14px)] leading-tight">from AED {aed(h.fromAed)} a night</p>
        </div>
      </div>
    </Link>
  );
}

/* ── Neighbourhoods ────────────────────────────────────────────────────── */

/** A postcard home: a few lines on the left, the address on the right, and a stamp that overhangs the corner. */
export function Postcard({ photo, title, body, address, href, link }: { photo: Photo; title: string; body: string; address: string[]; href: string; link: string }) {
  return (
    <div className="group relative pr-3 pt-6">
      <div className="grid bg-ivory shadow-[0_26px_50px_-32px_rgba(66,18,30,.45)] sm:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col justify-between px-7 pb-6 pt-9 sm:px-10 sm:py-11">
          <h3 className="font-display text-[clamp(1.85rem,1.3rem+1.7vw,2.75rem)] font-medium italic leading-[1.05] max-sm:min-h-[130px] max-sm:pr-[118px]">{title}</h3>
          <p className="mt-5">{body}</p>
        </div>
        <div className="relative flex flex-col justify-end px-7 pb-8 sm:px-9 sm:pb-10 sm:pt-[190px]">
          <span aria-hidden className="absolute inset-y-10 left-0 border-l-[5px] border-double border-velvet/50 max-sm:hidden" />
          {address.map((l) => <p key={l} className="border-b border-line-strong pb-1 pt-3 font-display text-xl italic leading-tight text-velvet">{l}</p>)}
          <a href={href} className="mt-3 inline-flex min-h-11 items-center self-start text-velvet underline decoration-velvet/35 underline-offset-4 transition-colors hover:decoration-velvet">{link}</a>
        </div>
      </div>
      <Stamp className="absolute right-0 top-0 w-[128px] rotate-3 transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-1.5 group-hover:rotate-6 sm:w-[158px]">
        <div className="relative aspect-[4/5] overflow-hidden"><Image src={photo.src} alt={photo.alt} fill sizes="160px" className="object-cover" /></div>
      </Stamp>
    </div>
  );
}

/** A matchbox from the hotel bar: the engraving on the sleeve, the view on the tray that slides out. */
/* Green ink needs cream paper, so the bird, the hand and the peony only come on the cream box. */
export function Matchbox({ name, drawing, photo, href, tone = "velvet" }: { name: string; photo: Photo; href: string } & ({ tone?: "velvet" | "palm"; drawing: "palm" | "burj" | "armchair" } | { tone: "cream"; drawing: "bird" | "key" | "peony" })) {
  return (
    <a href={href} className="group relative block h-[290px] overflow-hidden">
      <div className="absolute inset-y-3 left-[22%] w-[62%] overflow-hidden border-[7px] border-ivory bg-timeless-300 transition-transform duration-[900ms] ease-[var(--ease-soft)] group-hover:translate-x-[25%] group-focus-visible:translate-x-[25%]">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 20vw, 60vw" className="object-cover object-right" />
      </div>
      <div className={`absolute inset-y-0 left-0 flex w-[62%] flex-col items-center justify-between py-6 shadow-[10px_0_22px_-10px_rgba(66,18,30,.55)] ${{ velvet: "on-dark bg-velvet text-timeless", palm: "on-dark bg-palm-700 text-timeless", cream: "bg-timeless-300 text-velvet" }[tone]}`}>
        <span aria-hidden className="absolute inset-x-0 top-2.5 h-[5px] border-y border-current/45" />
        <span aria-hidden className="absolute inset-x-0 bottom-2.5 h-[5px] border-y border-current/45" />
        <Vignette name={drawing} oval={172} plate={tone !== "cream"} className="mt-3" />
        <h3 className="mb-2 px-3 text-center font-display text-[1.6rem] font-medium leading-none text-inherit">{name}</h3>
      </div>
    </a>
  );
}

/* ── People ────────────────────────────────────────────────────────────── */

type Review = { quote: string; name: string; date: string; home: string };

/** The guest book, open on two reviews, its ribbon falling out of the bottom. */
export function GuestBook({ left, right }: { left: Review; right: Review }) {
  const page = (r: Review, side: string) => (
    <figure className={`flex flex-col justify-between gap-8 bg-ivory px-7 py-10 md:px-12 md:py-14 ${side}`}>
      <blockquote className="font-display text-[clamp(1.35rem,1.1rem+.9vw,1.8rem)] font-medium leading-[1.25] text-velvet">{unbroken(r.quote)}</blockquote>
      <figcaption className="border-t border-line-strong pt-4">
        <span className="font-display text-xl italic text-velvet">{r.name}</span>
        <span className="block text-[0.95rem]">{r.date}, {r.home}</span>
      </figcaption>
    </figure>
  );
  return (
    <div className="group relative pb-12">
      <div className="relative bg-velvet p-2.5 shadow-[0_30px_50px_-30px_rgba(66,18,30,.6)]">
        <div className="grid md:grid-cols-2">
          {page(left, "md:bg-[linear-gradient(90deg,var(--color-ivory)_82%,var(--color-timeless-300))]")}
          {page(right, "max-md:border-t max-md:border-line-strong md:bg-[linear-gradient(270deg,var(--color-ivory)_82%,var(--color-timeless-300))]")}
        </div>
      </div>
      {/* Ribbon: hangs from the spine and swings */}
      <span aria-hidden className="swing absolute bottom-0 left-1/2 -ml-2.5 h-[68px] w-5 bg-palm-700 [--swing:5deg] [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)]" />
    </div>
  );
}

/** One review on coloured paper, the home's guest score hanging beside it. */
export function ScoreNote({ quote, name, date, home, score, tone = "velvet" }: Review & { score: number; tone?: "velvet" | "palm" }) {
  return (
    <figure className="group relative h-full md:pb-8">
      <Paper surface={tone} className="h-full">
        <div className="flex h-full flex-col justify-between gap-7 px-9 pb-10 pt-11 pr-[136px] md:px-11 md:pr-[168px]">
          <blockquote className="font-display text-[1.45rem] font-medium leading-[1.25]">{unbroken(quote)}</blockquote>
          <figcaption><span className="font-display text-xl italic">{name}</span><span className="block text-[0.95rem]">{date}, {home}</span></figcaption>
        </div>
      </Paper>
      <KeyTag tone="ivory" cord={54} className="absolute! right-5 max-md:-top-3 md:bottom-0 md:right-10">
        <span className="lining font-display text-[2.1rem] font-medium leading-none">{score}</span>
        <span className="mt-1.5 text-[0.75rem] leading-none">out of 10</span>
      </KeyTag>
    </figure>
  );
}

/* ── The stay ──────────────────────────────────────────────────────────── */

/** What a home offers, set like the hotel's dinner menu and bound with a cord. */
export function MenuCard({ title, note, courses }: { title: string; note?: string; courses: { name: string; items: string[] }[] }) {
  return (
    <div className="group relative pl-4">
      <div className="relative bg-ivory px-8 py-12 text-center shadow-[0_26px_50px_-32px_rgba(66,18,30,.45)]">
        <h3 className="t-h3">{title}</h3>
        {note && <p className="mt-1.5 font-display text-lg italic">{note}</p>}
        <div aria-hidden className="double-rule mx-auto mt-6 w-24 text-velvet" />
        {courses.map((c) => (
          <div key={c.name} className="mt-7">
            <h4 className="font-display text-[1.35rem] italic">{c.name}</h4>
            <ul className="mt-2 space-y-1">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <svg aria-hidden viewBox="0 0 20 100" preserveAspectRatio="none" className="absolute inset-y-0 left-3 h-full w-2 overflow-visible"><path d="M4 0V100M10 0V100" stroke="#42121e" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg>
      <svg aria-hidden viewBox="0 0 24 96" width="24" height="96" className="swing absolute -bottom-12 left-1 [--swing:10deg]">
        <path d="M12 0V38" stroke="#42121e" strokeWidth="2" /><rect x="7" y="32" width="10" height="10" transform="rotate(45 12 37)" fill="#42121e" />
        <path d="M6 48H18L21 94H3Z" fill="#42121e" /><path d="M8 56L7 94M12 56V94M16 56L17 94" stroke="#eae5dc" strokeOpacity=".4" />
      </svg>
    </div>
  );
}

/** A letter rising out of its envelope: confirmations, the newsletter, a note before arrival. */
export function Envelope({ title, body, to, action }: { title: string; body: string; to: string; action?: ReactNode }) {
  return (
    <div className="group relative pt-4">
      <div className="relative mx-[6%] bg-ivory px-7 pb-36 pt-9 transition-transform duration-700 ease-[var(--ease-soft)] group-focus-within:-translate-y-3 group-hover:-translate-y-3">
        <DoubleLine single className="text-velvet/50 [--n:12px]!" />
        <h3 className="t-h3">{title}</h3>
        <p className="mt-3">{body}</p>
        {action && <div className="relative mt-5">{action}</div>}
      </div>
      <div className="relative -mt-32 h-[190px] text-timeless drop-shadow-[0_18px_22px_rgba(66,18,30,.22)]">
        {/* Side flaps, then the front, cut in a shallow V */}
        <span aria-hidden className="absolute inset-0 bg-[#4d5341] [clip-path:polygon(0_0,50%_52%,100%_0,100%_100%,0_100%)]" />
        <span aria-hidden className="absolute inset-0 bg-palm-700 [clip-path:polygon(0_100%,0_12%,50%_62%,100%_12%,100%_100%)]" />
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full"><path d="M0 16L50 66L100 16" fill="none" stroke="#eae5dc" strokeOpacity=".5" vectorEffect="non-scaling-stroke" /></svg>
        <p className="absolute inset-x-0 bottom-5 text-center font-display text-xl italic">{to}</p>
      </div>
    </div>
  );
}

/** One amenity. The icon sits in the logo's oval, half off the paper. */
export function AmenityTile({ icon, name, detail }: { icon: string; name: string; detail?: string }) {
  return (
    <div className="group relative h-full pl-7">
      <Paper surface="cream" line={false} className="h-full">
        <div className="flex min-h-[112px] flex-col justify-center py-5 pl-14 pr-6">
          <h3 className="font-display text-[1.4rem] font-medium leading-none">{name}</h3>
          {detail && <p className="mt-2 text-[0.95rem] leading-snug">{detail}</p>}
        </div>
      </Paper>
      <span aria-hidden className="absolute left-0 top-1/2 flex h-[86px] w-14 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-double border-velvet bg-timeless transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-[58%]">
        <BrandIcon name={icon} className="size-7 text-palm-700" />
      </span>
    </div>
  );
}
