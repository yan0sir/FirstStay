import type { ReactNode } from "react";
import type { Home } from "@/lib/homes";
import { Monogram } from "../brand";
import { ONE_TOP, S, SHAFT, TEETH } from "./logo-paths";

/*
 * Keys. Everything here is built from the vector parts of the logo: the S (the bow), the 1 (the shaft),
 * its foot (the teeth), the capsule and the diamond. The logo itself is never edited: use `Monogram` for that.
 */
type Tone = "color" | "velvet" | "palm" | "light";
const inks: Record<Tone, [string, string]> = {
  color: ["var(--color-velvet)", "var(--color-palm)"],
  velvet: ["var(--color-velvet)", "var(--color-velvet)"],
  palm: ["var(--color-palm-700)", "var(--color-palm-700)"],
  light: ["var(--color-timeless)", "var(--color-timeless)"],
};

/** The logo's key on its own, outside the capsule. Two colours on light paper only. */
export function LogoKey({ tone = "color", className = "" }: { tone?: Tone; className?: string }) {
  const [bow, shaft] = inks[tone];
  return (
    <svg aria-hidden viewBox="0 0 54 139" className={className}>
      <path d={S} fill={bow} />
      <path d={ONE_TOP + SHAFT + TEETH} fill={shaft} />
    </svg>
  );
}

const partBox = { s: "-1 6 56 60", one: "-1 -1 56 141", teeth: "20 112 36 28", capsule: "-25 -24 104 191", diamond: "-4 -4 8 8" } as const;
/** One piece of the mark, for ornament. */
export function LogoPart({ part, className = "" }: { part: keyof typeof partBox; className?: string }) {
  return (
    <svg aria-hidden viewBox={partBox[part]} className={className} fill="currentColor">
      {part === "s" && <path d={S} />}
      {part === "one" && <path d={ONE_TOP + SHAFT + TEETH} />}
      {part === "teeth" && <><path d={TEETH} /><path d="M22.8 139V112H30.3L31.4 139Z" /></>}
      {part === "diamond" && <path d="M0-3.4 3.4 0 0 3.4-3.4 0Z" />}
      {part === "capsule" && (
        <>
          <rect x="-22" y="-20.8" width="97.8" height="184" rx="48.9" fill="none" stroke="currentColor" strokeWidth=".8" />
          <rect x="-19.8" y="-18.6" width="93.4" height="179.6" rx="46.7" fill="none" stroke="currentColor" strokeWidth=".8" />
          <path d="M-20.9 68.8l2.7 2.6-2.7 2.7-2.7-2.7ZM74.7 68.8l2.7 2.6-2.7 2.7-2.7-2.7Z" />
        </>
      )}
    </svg>
  );
}

/** Joins the traced shaft at y = 80 to the traced shaft at y = 95, edge to edge. */
export const SHAFT_RUN = "polygon(0 44.35%, 100% 44.07%, 100% 55.58%, 0 55.3%)";

/** A section rule that is a key: bow at one end, teeth at the other, the shaft as long as the page needs. */
export function KeyRule({ tone = "color", className = "" }: { tone?: Tone; className?: string }) {
  const [bow, shaft] = inks[tone];
  return (
    <div aria-hidden className={`flex h-11 w-full md:h-14 ${className}`}>
      <svg viewBox="0 0 80 54" className="h-full shrink-0">
        <g transform="translate(0 54) rotate(-90)"><path d={S} fill={bow} /><path d={ONE_TOP + SHAFT} fill={shaft} /></g>
      </svg>
      {/* The shaft between the two ends, at the same height and thickness as theirs */}
      <span className="-mx-px min-w-0 flex-1" style={{ background: shaft, clipPath: SHAFT_RUN }} />
      <svg viewBox="95 0 44 54" className="h-full shrink-0">
        <g transform="translate(0 54) rotate(-90)" fill={shaft}><path d={SHAFT} /><path d={TEETH} /></g>
      </svg>
    </div>
  );
}

const cuts: Record<string, ReactNode> = {
  // The tower: a stepped spire filling the bow
  "burj-royale-2br": <path d="M58.6 8h2.8l1.6 32h3v18h4.5v18H75v36H45V76h4.5V58H54V40h3Z" />,
  // The diamond from the logo's frame, held top and bottom
  "burj-royale-1br": <><path d="M58 8h4v24l24 30-24 30v24h-4V92L34 62l24-30Z" /><path d="M60 46 73 62 60 78 47 62Z" fill="var(--hole)" /></>,
  // The sea
  "grand-bleu-elie-saab-2br": <g fill="none" stroke="currentColor" strokeWidth="5.5">{[44, 61, 78].map((y) => <path key={y} d={`M22 ${y}q9.5-13 19 0t19 0 19 0 19 0`} />)}</g>,
  // Sunrise over the creek
  "creek-rise-1br": <><path d="M38 72a22 22 0 0 1 44 0Z" /><g stroke="currentColor" strokeWidth="4.5"><path d="M22 72H98M27 86H93M60 42V10M41.500 49 27 27M78.500 49 93 27" /></g></>,
};
/** Each home has its own key. The bow says which; the teeth are always the logo's. */
export function HomeKey({ home, className = "", hole = "var(--color-timeless)" }: { home: Pick<Home, "slug" | "name">; className?: string; hole?: string }) {
  return (
    <svg role="img" aria-label={`Key to ${home.name}`} viewBox="8 0 104 306" className={className} fill="currentColor" style={{ "--hole": hole } as React.CSSProperties}>
      <rect x="22" y="6" width="76" height="112" rx="38" fill="none" stroke="currentColor" strokeWidth="8" />
      <rect x="14.500" y="0" width="91" height="124" rx="45.500" fill="none" stroke="currentColor" strokeWidth="1.400" transform="translate(1.800 1.200) scale(.97 .982)" />
      {cuts[home.slug]}
      <path d="M50 121h20v6H50ZM53 131h14v4H53Z" />
      <g transform="translate(13.930 66) scale(1.700)"><path d={SHAFT} /><path d={TEETH} /></g>
    </svg>
  );
}

const fobs = {
  velvet: ["bg-velvet text-timeless", "#7b826c"], palm: ["bg-palm-700 text-timeless", "#42121e"], ivory: ["bg-ivory text-velvet", "#7b826c"],
} as const;
/** Room fob in the logo's capsule. Hangs from its cord; put it in a `.group` to make it swing. */
export function CapsuleFob({ tone = "velvet", cord = 44, className = "", children }: { tone?: keyof typeof fobs; cord?: number; className?: string; children: ReactNode }) {
  const [paper, string] = fobs[tone];
  return (
    <div className={`swing relative w-[112px] ${className}`}>
      <svg aria-hidden width="112" height={cord} viewBox={`0 0 112 ${cord}`} className="relative z-10 block overflow-visible">
        <path d={`M56 0C49 ${cord * 0.45} 50 ${cord * 0.8} 55 ${cord + 20}M56 0C64 ${cord * 0.45} 62 ${cord * 0.8} 57 ${cord + 20}`} fill="none" stroke={string} strokeWidth="1.500" />
      </svg>
      <div className={`relative h-[210px] rounded-full shadow-[0_16px_20px_-8px_rgba(66,18,30,.45)] ${paper}`}>
        <span aria-hidden className="absolute inset-[7px] rounded-full border border-current opacity-70" />
        <span aria-hidden className="absolute inset-[10px] rounded-full border border-current opacity-70" />
        {["left-[5px]", "right-[5px]"].map((p) => <span key={p} aria-hidden className={`absolute top-1/2 size-[7px] -translate-y-1/2 rotate-45 bg-current ${p}`} />)}
        <span aria-hidden className="absolute left-1/2 top-[18px] size-3.5 -translate-x-1/2 rounded-full bg-timeless shadow-[inset_0_1px_2px_rgba(66,18,30,.6)]" />
        <div className="absolute inset-x-4 bottom-7 top-10 flex flex-col items-center justify-center text-center">{children}</div>
      </div>
    </div>
  );
}

/** The bunch: a home's key and its fob on one ring. Fans out when pointed at. */
export function KeyBunch({ home, className = "" }: { home: Home; className?: string }) {
  const hang = "absolute left-1/2 top-[74px] origin-[50%_-22px] transition-transform duration-[900ms] ease-[cubic-bezier(.3,1.7,.5,.95)]";
  return (
    <div className={`group relative h-[380px] w-[340px] max-w-full ${className}`}>
      <div className={`${hang} -ml-[47px] rotate-[-20deg] text-palm-700 group-hover:rotate-[-34deg]`}><HomeKey home={home} className="h-[276px] w-auto" /></div>
      <div className={`${hang} -ml-[56px] -mt-[10px] rotate-[27deg] group-hover:rotate-[40deg]`}>
        <CapsuleFob cord={0} className="origin-top scale-[.95]"><span className="font-display text-[1.300rem] font-medium leading-[1.050]">{home.name}</span></CapsuleFob>
      </div>
      <svg aria-hidden viewBox="0 0 120 120" className="absolute left-1/2 top-0 w-[112px] -translate-x-1/2 drop-shadow-[0_6px_6px_rgba(66,18,30,.25)]">
        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-palm)" strokeWidth="7" />
        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-timeless)" strokeWidth="1.200" strokeDasharray="250 65" transform="rotate(50 60 60)" />
      </svg>
    </div>
  );
}

/** Key card in its folder, as in the welcome kit. The card slides out of its pocket. */
export function KeyFolder({ home, checkIn, checkOut, className = "" }: { home: Home; checkIn: string; checkOut: string; className?: string }) {
  return (
    <div className={`group on-dark relative grid grid-cols-2 text-timeless ${className}`}>
      <div className="relative flex aspect-[4/5.200] flex-col justify-between bg-palm-700 p-5 sm:p-7">
        <span aria-hidden className="absolute inset-y-0 right-0 w-8 bg-linear-to-l from-black/20 to-transparent" />
        <p className="font-display text-[clamp(1.500rem,1.100rem+1.200vw,2.200rem)] font-medium italic leading-[1.050]">Welcome<br />to {home.short.replace(/ \d.*/, "")}</p>
        <dl className="space-y-3">
          {[["Arrive", checkIn], ["Depart", checkOut]].map(([k, v]) => (
            <div key={k} className="border-t border-timeless/50 pt-2"><dt className="text-[0.900rem]">{k}</dt><dd className="font-display text-[1.050rem] font-medium leading-tight sm:text-[1.250rem]">{v}</dd></div>
          ))}
        </dl>
      </div>
      <div className="relative bg-palm-700">
        <div className="absolute inset-x-[14%] bottom-[9%] top-[13%] transition-transform duration-[900ms] ease-[var(--ease-soft)] group-hover:-translate-y-[17%]">
          <div className="key-card flex h-full flex-col items-center bg-ivory pt-[24%]">
            <Monogram tone="color" className="h-[52%] w-auto" />
          </div>
        </div>
        {/* The pocket */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[30%] border-t border-timeless/50 bg-palm-700 shadow-[0_-8px_14px_-8px_rgba(40,12,18,.5)]"><LogoPart part="teeth" className="absolute bottom-[22%] left-1/2 h-[46%] -translate-x-1/2 text-timeless/80" /></div>
      </div>
    </div>
  );
}

/** Lining paper: the brand's capsules with a key in every whole one. Keys are never cut at the edge. */
export function KeyPaper({ cols = 6, rows = 2, className = "" }: { cols?: number; rows?: number; className?: string }) {
  const caps = Array.from({ length: (cols + 1) * (rows + 1) }, (_, i) => [i % (cols + 1), Math.floor(i / (cols + 1))]);
  return (
    <svg aria-hidden viewBox={`0 0 ${cols * 100} ${rows * 188}`} className={`block w-full ${className}`}>
      <g fill="none" stroke="currentColor" strokeWidth="1.300" opacity=".600">
        {caps.map(([x, y]) => <rect key={`b${x}-${y}`} x={x * 100 - 50} y={y * 188 - 94} width="100" height="188" rx="50" />)}
        {caps.map(([x, y]) => <rect key={`a${x}-${y}`} x={x * 100} y={y * 188} width="100" height="188" rx="50" />)}
      </g>
      <g fill="currentColor">
        {caps.filter(([x, y]) => x < cols && y < rows).map(([x, y]) => (
          <g key={`k${x}-${y}`} transform={`translate(${x * 100 + 50 - 27 * 0.620} ${y * 188 + 94 - 69.500 * 0.620}) scale(.620)`}><path d={S} /><path d={ONE_TOP + SHAFT + TEETH} /></g>
        ))}
        {caps.filter(([x, y]) => x > 0 && x < cols && y < rows).map(([x, y]) => <path key={`d${x}-${y}`} d={`M${x * 100} ${y * 188 + 90}l4 4-4 4-4-4Z`} />)}
      </g>
    </svg>
  );
}
