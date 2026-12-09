"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { homes, neighbourhoods } from "@/lib/homes";
import { SectionHead } from "../section-head";
import { Medallion } from "../medallion";
import { SplitLines } from "../motion";
import { ArrowRight } from "../icons";

/** A sense of place: pick a neighbourhood; the photo wipes across and the story changes. */
export function Places() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const n = neighbourhoods[active];
  const here = homes.filter((h) => h.area === n.slug);
  const illo = { "downtown-dubai": "key", "dubai-harbour": "palm", "dubai-creek-harbour": "bird" }[n.slug];

  return (
    <section id="neighbourhoods" aria-labelledby="places-title" className="scroll-mt-24 bg-palm-700 text-timeless on-dark">
      <div className="relative grid lg:min-h-svh lg:grid-cols-2">
        {/* Brand medallion on the seam: the area's engraved illustration in a cream oval */}
        <div className="pointer-events-none absolute bottom-[8%] left-1/2 z-10 hidden w-[170px] -translate-x-1/2 lg:block">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={illo} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              <Medallion name={illo} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="container-x flex flex-col justify-center py-20 lg:py-24 lg:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] lg:pr-16">
          <SectionHead n={5} label="A sense of place" light />
          <SplitLines id="places-title" className="t-h2 mt-6 text-timeless" lines={["Three corners", <span key="b" className="italic-accent">of the city.</span>]} />

          <div role="tablist" aria-label="Neighbourhoods" className="mt-12 border-t border-timeless/25">
            {neighbourhoods.map((x, i) => (
              <button
                key={x.slug}
                role="tab"
                id={`tab-${x.slug}`}
                aria-selected={i === active}
                aria-controls="place-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); const k = (i + 1) % 3; setActive(k); (e.currentTarget.parentElement?.children[k] as HTMLElement)?.focus(); }
                  if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); const k = (i + 2) % 3; setActive(k); (e.currentTarget.parentElement?.children[k] as HTMLElement)?.focus(); }
                }}
                tabIndex={i === active ? 0 : -1}
                className="group flex w-full items-baseline gap-5 border-b border-timeless/25 py-5 text-left"
              >
                <span className="w-8 text-[0.75rem] tracking-[0.2em] text-timeless/70">0{i + 1}</span>
                <span className={`font-display text-[clamp(1.9rem,1.4rem+1.8vw,3.1rem)] font-medium leading-none transition-all duration-700 ${i === active ? "translate-x-2 italic text-timeless" : "text-timeless/55 group-hover:text-timeless/85"}`}>
                  {x.name}
                </span>
              </button>
            ))}
          </div>

          <div id="place-panel" role="tabpanel" aria-labelledby={`tab-${n.slug}`} className="mt-10 min-h-[11rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={n.slug} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45 }}>
                <p className="max-w-lg text-timeless/90">{n.body}</p>
                <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
                  {here.map((h) => (
                    <li key={h.slug}>
                      <Link href={`/stays/${h.slug}`} className="link">{h.name} <ArrowRight /></Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative min-h-[70svh] overflow-hidden lg:min-h-full">
          {neighbourhoods.map((x, i) => (
            <motion.div
              key={x.slug}
              className="absolute inset-0"
              initial={false}
              animate={{ clipPath: i === active ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)", zIndex: i === active ? 2 : 1 }}
              // The new photo wipes in on top; the old one stays underneath until it is covered
              transition={
                i === active
                  ? { duration: reduce ? 0 : 1.1, ease: [0.76, 0, 0.24, 1] }
                  : { clipPath: { delay: reduce ? 0 : 1.1, duration: 0 }, zIndex: { duration: 0 } }
              }
            >
              <motion.div className="absolute inset-0" animate={{ scale: i === active ? 1 : 1.12 }} transition={{ duration: reduce ? 0 : 1.6, ease: [0.22, 1, 0.36, 1] }}>
                <Image src={x.image} alt={x.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </motion.div>
            </motion.div>
          ))}
          {/* A postage stamp on the photograph carries the area's line */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={n.slug}
                className="w-[min(72%,300px)] drop-shadow-[0_18px_28px_rgba(40,12,18,.35)]"
                initial={reduce ? false : { opacity: 0, y: 24, rotate: -8 }}
                animate={{ opacity: 1, y: 0, rotate: -3 }}
                exit={{ opacity: 0, y: -16, rotate: 2 }}
                transition={{ duration: 0.6, delay: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="stamp bg-ivory">
                  <div className="flex aspect-[4/5] flex-col items-center justify-center border border-line-strong px-6 text-center text-velvet">
                    <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-palm-700">{n.name}</p>
                    <p className="mt-4 font-display text-[1.7rem] font-medium italic leading-[1.1]">{n.title}</p>
                    <span className="mt-5 block h-px w-10 bg-velvet/40" />
                    <p className="mt-4 font-display text-base italic text-leather">{here.length} {here.length === 1 ? "home" : "homes"} here</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
