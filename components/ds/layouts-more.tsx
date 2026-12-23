import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Vignette } from "./cards";
import { KeyTag, Paper } from "./shapes";

type Photo = { src: string; alt: string };

/** A folding screen: two photographs, and a taller coloured panel standing forward between them. */
export function Screen({ photos, tone = "palm", children }: { photos: [Photo, Photo]; tone?: "palm" | "velvet"; children: ReactNode }) {
  const side = (p: Photo) => (
    <div className="relative h-[320px] bg-timeless-300 lg:my-14 lg:h-auto">
      <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
    </div>
  );
  return (
    <div className="grid lg:min-h-[620px] lg:grid-cols-[1fr_1.05fr_1fr]">
      {side(photos[0])}
      <Paper surface={tone} className="z-10 max-lg:-my-8 max-lg:mx-5 lg:-mx-4">
        <div className="flex h-full flex-col items-center justify-center px-9 py-16 text-center md:px-14">{children}</div>
      </Paper>
      {side(photos[1])}
    </div>
  );
}

const lay = [
  "lg:left-0 lg:top-[4%] lg:w-[23%] -rotate-3", "lg:left-[17%] lg:top-[50%] lg:w-[17%] rotate-2",
  "lg:right-[1%] lg:top-0 lg:w-[20%] rotate-3", "lg:right-[15%] lg:top-[56%] lg:w-[22%] xl:top-[47%] -rotate-2",
];
/** Four snapshots dropped on the table around a few words. A snapshot straightens when it is pointed at. */
export function Tabletop({ photos, children }: { photos: (Photo & { caption: string })[]; children: ReactNode }) {
  return (
    <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 lg:block lg:h-[580px] xl:h-[640px]">
      <div className="col-span-2 mb-4 text-center lg:absolute lg:left-1/2 lg:top-[17%] lg:mb-0 lg:w-[36%] lg:-translate-x-1/2">{children}</div>
      {photos.slice(0, 4).map((p, i) => (
        <figure key={p.src} className={`bg-ivory p-2.5 pb-3 shadow-[0_22px_38px_-20px_rgba(66,18,30,.5)] transition-transform duration-700 ease-[var(--ease-soft)] hover:z-10 hover:rotate-0 lg:absolute ${lay[i]}`}>
          <div className={`relative overflow-hidden ${i % 3 ? "aspect-square" : "aspect-square lg:aspect-[5/4]"}`}><Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 23vw, 45vw" className="object-cover" /></div>
          <figcaption className="pt-2.5 text-center font-display text-lg italic leading-tight text-velvet">{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const stops = [["0%", 26], ["22.5%", 86], ["45%", 26], ["67.5%", 86]] as const;
/** Four steps strung along one cord, with the key at the end of it. Only for things that happen in order. */
export function KeyRoute({ steps, end }: { steps: { title: string; body: string }[]; end: string }) {
  return (
    <div className="relative">
      <svg aria-hidden viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[120px] w-full overflow-visible lg:block">
        <path d="M0 26C90 26 135 86 225 86S360 26 450 26S585 86 675 86S800 6 945 6" fill="none" stroke="#7b826c" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* On phones the cord runs down the side */}
      <span aria-hidden className="absolute bottom-[190px] left-[32px] top-3 w-px bg-palm lg:hidden" />
      <ol className="lg:grid lg:grid-cols-[repeat(4,22.5%)_10%] lg:pt-[132px]">
        {steps.slice(0, 4).map((s, i) => (
          <li key={s.title} className="pb-9 pl-[62px] lg:static lg:pb-0 lg:pl-0 lg:pr-9 max-lg:relative">
            <span aria-hidden className="absolute left-[26px] top-2 size-[13px] rotate-45 bg-velvet ring-4 ring-timeless lg:left-[var(--x)] lg:top-[var(--y)]" style={{ "--x": stops[i][0], "--y": `${stops[i][1] - 6}px` } as CSSProperties} />
            <h3 className="t-h3">{s.title}</h3>
            <p className="mt-3">{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="group -ml-5 lg:absolute lg:left-[94.5%] lg:top-[6px] lg:-ml-[52px]">
        <KeyTag cord={40}><span className="font-display text-[1.2rem] italic leading-tight">{end}</span></KeyTag>
      </div>
    </div>
  );
}

/** The closing invitation: one line, one button, and an engraving climbing out of the paper. */
export function Invitation({ drawing = "burj", tone = "velvet", children }: { drawing?: "burj" | "palm" | "armchair"; tone?: "velvet" | "palm"; children: ReactNode }) {
  return (
    <div className="group relative pt-24 md:pt-20">
      <Paper surface={tone}>
        <div className="px-9 pb-14 pt-52 md:min-h-[360px] md:py-20 md:pl-16 md:pr-[340px]">{children}</div>
      </Paper>
      <div className="absolute left-9 top-0 transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-2 md:left-auto md:right-20 md:hidden"><Vignette name={drawing} oval={270} plate /></div>
      <div className="absolute right-24 top-0 hidden transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-2 md:block"><Vignette name={drawing} oval={390} plate /></div>
    </div>
  );
}
