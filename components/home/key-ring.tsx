"use client";

import { motion, MotionConfig } from "motion/react";
import { useEffect, useRef } from "react";
import { homes } from "@/lib/homes";
import { useBooking } from "../booking/booking";
import { KeyTicket, SHAFT_RUN, type TicketPaper } from "../ds";
import { ONE_TOP, S, SHAFT, TEETH } from "../ds/logo-paths";
import { ChevronLeft, ChevronRight } from "../icons";
import { SplitLines } from "../motion";
import { useDragScroll } from "./use-drag-scroll";

/** What each home wakes up to, and how deep its tooth is cut (the height of its photograph). */
const teeth: Record<string, { wake: string; paper: TicketPaper; photo: number }> = {
  "burj-royale-2br": { wake: "The Burj Khalifa", paper: "ivory", photo: 230 },
  "burj-royale-1br": { wake: "The city, all around", paper: "velvet", photo: 150 },
  "grand-bleu-elie-saab-2br": { wake: "The sea", paper: "ivory", photo: 270 },
  "creek-rise-1br": { wake: "The skyline over the creek", paper: "palm", photo: 200 },
};

/**
 * One key, as long as the collection. The logo's S is the bow, the shaft runs off the page, and the four homes
 * are its teeth: tickets cut to different depths. --k is the height of the key; everything hangs off it.
 */
export function KeyRing() {
  const b = useBooking();
  const { box, glide, handlers } = useDragScroll<HTMLDivElement>();
  const items = useRef<(HTMLLIElement | null)[]>([]);

  // Turning a key in the hero brings that home's ticket forward here
  const go = useRef(glide);
  useEffect(() => { go.current = glide; });
  useEffect(() => {
    const el = box.current, li = items.current[homes.findIndex((h) => h.slug === b.home)];
    if (el && li) go.current(el.scrollLeft + li.getBoundingClientRect().left - el.getBoundingClientRect().left - Math.max(20, (el.clientWidth - li.offsetWidth) / 2));
  }, [b.home, box]);

  const step = (dir: number) => { const el = box.current; if (el) glide(el.scrollLeft + dir * Math.min(el.clientWidth * 0.8, 780)); };
  const arrow = "flex size-12 items-center justify-center border border-line-strong text-velvet transition-colors duration-300 hover:bg-velvet hover:text-timeless";

  return (
    <MotionConfig reducedMotion="user">
      <section id="homes" aria-labelledby="homes-title" className="scroll-mt-16 overflow-x-clip pb-[5.5rem] pt-10 [--k:150px] md:pb-[7rem] md:pt-14 md:[--k:clamp(190px,32svh,290px)]">
        <div
          ref={box}
          role="group"
          tabIndex={0}
          aria-label="The four homes, scrolls sideways"
          {...handlers}
          className="no-scrollbar cursor-grab select-none overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-4 active:cursor-grabbing"
        >
          <div className="flex w-max items-start pb-9" style={{ paddingLeft: "var(--edge)" }}>
            <div className="w-[calc(var(--k)*80/54)] shrink-0">
              <svg aria-hidden viewBox="0 0 80 54" className="block h-[var(--k)] w-full">
                <g transform="translate(0 54) rotate(-90)"><path d={S} fill="var(--color-velvet)" /><path d={ONE_TOP + SHAFT} fill="var(--color-palm)" /></g>
              </svg>
              <SplitLines id="homes-title" className="t-h2 mt-9 whitespace-nowrap max-md:text-[2.1rem]!" lines={["What would", "you like to", <span key="c" className="italic-accent">wake up to?</span>]} />
            </div>

            <div className="relative -ml-px">
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[var(--k)] bg-palm" style={{ clipPath: SHAFT_RUN }} />
              <ul className="flex items-start gap-6 px-8 md:gap-10 md:px-16">
                {homes.map((h, i) => {
                  const t = teeth[h.slug];
                  return (
                    <li key={h.slug} ref={(el) => { items.current[i] = el; }}>
                      <p className="flex h-[calc(var(--k)*.44)] items-end pb-3 font-display text-[1.5rem] font-medium italic leading-none text-velvet md:pb-4 md:text-[1.9rem]">{t.wake}</p>
                      {/* Each ticket drops out from behind the shaft */}
                      <div className="mt-[calc(var(--k)*.06)] [clip-path:inset(0_-60px_-80px_-60px)]">
                        <motion.div className="motion-in" initial={{ y: "-70%" }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ type: "spring", stiffness: 60, damping: 13, delay: i * 0.08 }}>
                          <KeyTicket home={h} paper={t.paper} photo={t.photo} onBook={() => b.open(h.slug)} />
                        </motion.div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="-ml-px shrink-0 pr-8 md:pr-20">
              <svg aria-hidden viewBox="95 0 44 54" className="block h-[var(--k)] w-[calc(var(--k)*44/54)]">
                <g transform="translate(0 54) rotate(-90)" fill="var(--color-palm)"><path d={SHAFT} /><path d={TEETH} /></g>
              </svg>
              <p className="mt-6 max-w-[14ch] font-display text-[1.5rem] font-medium leading-tight text-velvet md:text-[1.9rem]">Not sure which? <span className="italic-accent">Start with your dates.</span></p>
              <button type="button" onClick={() => b.open()} className="btn btn-primary mt-6"><span>Find your dates</span></button>
            </div>
          </div>
        </div>
        <div className="container-x flex justify-end gap-3">
          <button type="button" aria-label="Back along the key" className={arrow} onClick={() => step(-1)}><ChevronLeft /></button>
          <button type="button" aria-label="On along the key" className={arrow} onClick={() => step(1)}><ChevronRight /></button>
        </div>
      </section>
    </MotionConfig>
  );
}
