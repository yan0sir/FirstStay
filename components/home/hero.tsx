"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { homes } from "@/lib/homes";
import { useBooking } from "../booking/booking";
import { KeyTag } from "../ds";
import { introDelay, SplitLines } from "../motion";
import { ArrowRight } from "../icons";
import { BookingBar } from "./booking-bar";

/** The view each key opens onto. */
const views: Record<string, { src: string; alt: string }> = {
  "burj-royale-2br": { src: "/photos/burj-royale-2br/01.jpg", alt: "Living room facing the Burj Khalifa" },
  "burj-royale-1br": { src: "/photos/burj-royale-1br/04.jpg", alt: "Balcony above Downtown Dubai" },
  "grand-bleu-elie-saab-2br": { src: "/photos/grand-bleu-elie-saab-2br/01.jpg", alt: "The private beach at Dubai Harbour" },
  "creek-rise-1br": { src: "/photos/creek-rise-1br/01.jpg", alt: "The Dubai skyline across the creek" },
};
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Pick a key. Four keys hang in front of the view; pulling or pressing one opens that home's photograph
 * and fills in the booking slip, and the key ring further down turns to the same home.
 */
export function Hero() {
  const b = useBooking();
  const [delay, setDelay] = useState(0.2);
  const [mouse, setMouse] = useState(false);
  useEffect(() => {
    setDelay(introDelay() + 0.15);
    // Pulling is for a mouse; on touch it would fight with scrolling, so there a tap does it
    setMouse(matchMedia("(pointer: fine)").matches);
  }, []);
  const at = Math.max(0, homes.findIndex((h) => h.slug === b.home));
  const h = homes[at];

  return (
    <MotionConfig reducedMotion="user">
      <section id="top" aria-label="Welcome" className="relative bg-timeless pt-[72px] md:pt-[84px]">
        <div className="grid lg:h-[calc(100svh-126px)] lg:min-h-[600px] lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col justify-center gap-6 px-5 pb-9 pt-9 md:px-10 lg:gap-9 lg:pb-[84px] lg:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] lg:pr-10">
            <SplitLines
              as="h1"
              inView={false}
              delay={delay}
              className="font-display text-[clamp(3.4rem,1.6rem+5vw,7rem)] font-medium leading-[0.9] tracking-[-0.03em] text-velvet"
              lines={["Your key", <span key="b"><span className="italic-accent">to</span> Dubai.</span>]}
            />
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: delay + 0.5 }}>
              <p className="t-body-lg max-w-[34ch]">Four keys, four homes. {mouse ? "Pull" : "Tap"} one to see where it takes you.</p>
              <div className="mt-6 hidden border-t border-line-strong pt-5 lg:block">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={h.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                    <p className="font-display text-[1.7rem] font-medium italic leading-tight text-velvet">{h.name}</p>
                    <p className="lining mt-1">{h.neighbourhood}, from AED {h.fromAed.toLocaleString("en-AE")} a night</p>
                    <Link href={`/stays/${h.slug}`} className="mt-2 inline-flex min-h-11 items-center"><span className="link">Step inside <ArrowRight /></span></Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          <div className="relative h-[62svh] min-h-[440px] overflow-hidden bg-timeless-300 lg:h-auto">
            <AnimatePresence initial={false}>
              <motion.div
                key={h.slug}
                className="absolute inset-0"
                // The new view opens like a door, from the hinge side
                initial={{ clipPath: "inset(0% 100% 0% 0%)", zIndex: 1 }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 }}
                exit={{ zIndex: 0, opacity: 0.99, transition: { duration: 0.9 } }}
                transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image src={views[h.slug].src} alt={views[h.slug].alt} fill priority={at === 0} sizes="(min-width:1024px) 58vw, 100vw" quality={80} className="object-cover" />
              </motion.div>
            </AnimatePresence>

            {/* The rail and its keys */}
            <div aria-hidden className="absolute inset-x-0 top-5 z-20 h-[7px] border-y border-velvet bg-ivory" />
            <ul aria-label="Pick a key" className="absolute inset-x-0 bottom-0 top-[25px] z-10 flex justify-around overflow-hidden px-1 md:px-[8%]">
              {homes.map((x, i) => {
                const on = i === at;
                return (
                  <li key={x.slug} className="pointer-events-none flex w-[92px] justify-center md:w-[104px]">
                    <motion.button
                      type="button"
                      aria-pressed={on}
                      aria-label={`${x.name}, ${x.neighbourhood}`}
                      onClick={() => b.setStay({ home: x.slug })}
                      drag={mouse ? "y" : false}
                      dragConstraints={{ top: 0, bottom: 0 }}
                      dragElastic={{ top: 0, bottom: 0.45 }}
                      onDragEnd={(_, d) => { if (d.offset.y > 30) b.setStay({ home: x.slug }); }}
                      className={`group pointer-events-auto h-fit origin-top select-none max-md:scale-[.86] ${mouse ? "cursor-grab active:cursor-grabbing" : ""}`}
                      initial={{ marginTop: -340 }}
                      animate={{ marginTop: on ? -44 : -118 + (i % 2) * 22 }}
                      transition={{ type: "spring", stiffness: 90, damping: 9, delay: 0 }}
                    >
                      <KeyTag tone={on ? "ivory" : "velvet"} cord={170}>
                        <span className="font-display text-[1.12rem] font-medium leading-[1.05]">{x.name.split(" ").slice(0, 2).join(" ")}</span>
                        <span className="mt-1.5 text-[0.85rem] leading-none">{x.bedrooms === 1 ? "1 bedroom" : `${x.bedrooms} bedrooms`}</span>
                      </KeyTag>
                    </motion.button>
                  </li>
                );
              })}
            </ul>
            {/* Phones: which home the key opened */}
            <Link href={`/stays/${h.slug}`} className="absolute inset-x-4 bottom-4 z-20 flex min-h-16 items-center justify-between gap-4 bg-ivory px-5 py-3 lg:hidden">
              <span><span className="block font-display text-[1.35rem] font-medium italic leading-tight text-velvet">{h.name}</span><span className="lining text-[0.95rem]">from AED {h.fromAed.toLocaleString("en-AE")} a night</span></span>
              <ArrowRight className="size-5 shrink-0 text-velvet" />
            </Link>
          </div>
        </div>

        <div className="relative z-20 -mt-[42px] hidden md:block"><BookingBar delay={delay + 0.6} /></div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: delay + 0.4, ease }} className="px-5 pb-4 pt-5 md:hidden">
          <button type="button" onClick={() => b.open(h.slug)} className="btn btn-primary w-full"><span>Find your dates</span></button>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
