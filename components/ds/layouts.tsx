import Image from "next/image";
import type { ReactNode } from "react";
import { BrandIcon } from "../icons";
import { Engraving } from "./cards";
import { DoubleLine } from "./shapes";

type Photo = { src: string; alt: string };

/** Two facing pages: words on coloured paper, a full-height photograph opposite. */
export function Spread({ photo, tone = "palm", flip = false, children }: { photo: Photo; tone?: "palm" | "velvet" | "cream"; flip?: boolean; children: ReactNode }) {
  const paper = { palm: "bg-palm-700 text-timeless on-dark", velvet: "bg-velvet text-timeless on-dark", cream: "bg-timeless-200" }[tone];
  return (
    <div className="grid lg:min-h-[620px] lg:grid-cols-2">
      <div className={`flex flex-col justify-end px-6 py-14 md:px-14 md:py-16 ${paper} ${flip ? "lg:order-2" : ""}`}>{children}</div>
      <div className="relative min-h-[380px] bg-timeless-300">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}

/** Photographs of different sizes standing on one shelf, with a drawing among them. */
export function Mantel({ photos, drawing = "armchair" }: { photos: Photo[]; drawing?: "armchair" | "palm" | "peony" }) {
  const shape = ["w-[24%] aspect-[4/5]", "w-[15%] aspect-[3/4]", "w-[30%] aspect-[4/3]", "w-[13%] aspect-[2/3]"];
  return (
    <div>
      <div className="flex items-end justify-between gap-[2%]">
        {photos.slice(0, 4).map((p, i) => (
          <div key={p.src} className={`relative min-w-0 ${shape[i]} ${i === 3 ? "max-sm:hidden" : ""} ${i === 0 ? "max-sm:w-[38%]" : i === 1 ? "max-sm:w-[22%]" : i === 2 ? "max-sm:w-[36%]" : ""}`}>
            <Image src={p.src} alt={p.alt} fill sizes="30vw" className="object-cover" />
          </div>
        ))}
        {/* The drawing stands on the shelf and breaks the row of rectangles */}
        <Engraving name={drawing} className="w-[11%] shrink-0 max-sm:hidden" />
      </div>
      <div aria-hidden className="double-rule text-velvet" />
    </div>
  );
}

/** Photograph with a page of text slipping over its lower edge. */
export function Overlap({ photo, children }: { photo: Photo; children: ReactNode }) {
  return (
    <div className="grid grid-cols-12 pb-6">
      <div className="notch relative col-span-12 col-start-1 row-start-1 h-[340px] overflow-hidden bg-timeless-300 md:col-span-10 md:col-start-1 md:h-[520px]">
        <Image src={photo.src} alt={photo.alt} fill sizes="80vw" className="object-cover" />
      </div>
      <div className="relative z-10 col-span-11 col-start-2 row-start-2 -mt-20 md:col-span-6 md:col-start-7 md:row-start-1 md:-mb-6 md:mt-0 md:self-end">
        <div className="notch bg-ivory px-9 py-10 md:px-12 md:py-12">{children}</div>
        <DoubleLine className="text-velvet/60" />
      </div>
    </div>
  );
}

/** Long lists set like a hotel register: icon, name, dotted leader, detail. */
export function Register({ items }: { items: { icon: string; name: string; detail: string }[] }) {
  return (
    <ul className="grid gap-x-16 md:grid-cols-2">
      {items.map((i) => (
        <li key={i.name} className="flex min-h-[68px] items-center gap-4 border-b border-line">
          <BrandIcon name={i.icon} className="size-7 text-palm-700" />
          <span className="font-display text-[1.45rem] font-medium leading-none text-velvet">{i.name}</span>
          <span aria-hidden className="leader mb-0! self-center!" />
          <span className="text-right">{i.detail}</span>
        </li>
      ))}
    </ul>
  );
}
