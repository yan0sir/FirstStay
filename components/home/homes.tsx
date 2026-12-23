"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { homes, neighbourhoods } from "@/lib/homes";
import { Vignette } from "../ds";
import { SectionHead } from "../section-head";
import { SplitLines } from "../motion";
import { ArrowRight } from "../icons";

const boxes = {
  "downtown-dubai": { drawing: "armchair", plate: true, look: "on-dark bg-velvet text-timeless" },
  "dubai-harbour": { drawing: "palm", plate: true, look: "on-dark bg-palm-700 text-timeless" },
  "dubai-creek-harbour": { drawing: "bird", plate: false, look: "bg-timeless-300 text-velvet" },
} as const;

/** Three matchboxes on the bar. Press one and its tray slides open on the view; the others close up. */
export function Places() {
  const [open, setOpen] = useState(0);
  const story = (i: number) => {
    const n = neighbourhoods[i];
    return (
      <>
        <p className="font-display text-[clamp(1.6rem,1.3rem+1vw,2.3rem)] font-medium italic leading-tight text-velvet lg:max-w-[16ch]">{n.title}</p>
        <p className="max-w-[56ch]">{n.body}</p>
        <ul>
          {homes.filter((h) => h.area === n.slug).map((h) => (
            <li key={h.slug}><Link href={`/stays/${h.slug}`} className="inline-flex min-h-11 items-center"><span className="link">{h.name} <ArrowRight /></span></Link></li>
          ))}
        </ul>
      </>
    );
  };

  return (
    <section id="neighbourhoods" aria-labelledby="places-title" className="section-y scroll-mt-24 bg-timeless-200">
      <div className="container-x">
        <SectionHead label="A sense of place" />
        <SplitLines id="places-title" className="t-h2 mt-6" lines={["Three corners of the city.", <span key="b" className="italic-accent">Slide one open.</span>]} />
        <ul className="mt-12 flex flex-col gap-7 lg:flex-row">
          {neighbourhoods.map((n, i) => {
            const box = boxes[n.slug], on = i === open;
            return (
              <li key={n.slug} className={`min-w-0 transition-[flex-grow] duration-[900ms] ease-[var(--ease-soft)] lg:basis-[212px] xl:basis-[290px] ${on ? "lg:grow" : "lg:grow-0"}`}>
                <button type="button" aria-expanded={on} aria-controls={`place-${n.slug}`} onClick={() => setOpen(i)} className="group relative block h-[250px] w-full text-left lg:h-[400px]">
                  {/* Tray */}
                  <span className={`absolute inset-y-3 left-[90px] block overflow-hidden border-[7px] border-ivory bg-timeless-300 transition-[right] duration-[900ms] ease-[var(--ease-soft)] lg:right-0 ${on ? "right-0" : "right-[26%]"}`}>
                    <Image src={n.image} alt={n.alt} fill sizes="(min-width:1024px) 50vw, 90vw" className="object-cover" />
                  </span>
                  {/* Sleeve: nudges when pointed at */}
                  <span className={`absolute inset-y-0 left-0 flex w-[52%] max-w-[240px] flex-col items-center justify-between py-6 shadow-[10px_0_22px_-10px_rgba(66,18,30,.55)] transition-transform duration-500 ease-[var(--ease-soft)] lg:w-[176px] lg:py-10 xl:w-[240px] ${on ? "" : "group-hover:-translate-x-2"} ${box.look}`}>
                    <span aria-hidden className="absolute inset-x-0 top-2.5 h-[5px] border-y border-current/45" />
                    <span aria-hidden className="absolute inset-x-0 bottom-2.5 h-[5px] border-y border-current/45" />
                    <span className="mt-2 scale-[.86] lg:mt-6 xl:scale-125"><Vignette name={box.drawing} oval={160} plate={box.plate} /></span>
                    <span className="mb-1 px-2 text-center font-display text-[1.45rem] font-medium leading-none lg:mb-3 xl:text-[1.8rem]">{n.name}</span>
                  </span>
                </button>
                {/* Phones: the story opens under its own box */}
                <div id={`place-${n.slug}`} className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-soft)] lg:hidden ${on ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                  <div className="space-y-3 overflow-hidden"><span aria-hidden className="block h-3" />{story(i)}</div>
                </div>
              </li>
            );
          })}
        </ul>
        <div key={open} aria-live="polite" className="mt-10 hidden animate-[ds-rise_.6s_var(--ease-soft)] grid-cols-[1fr_1.5fr_auto] gap-12 border-t border-line-strong pt-8 lg:grid">{story(open)}</div>
      </div>
    </section>
  );
}
