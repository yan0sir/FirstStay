"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { homes } from "@/lib/homes";
import { useBooking } from "../booking/booking";
import { HomeKey } from "../ds";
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
 * Pick a key. Four keys lie in the slots of a lock plate; pressing one slides it in, turns it, and that home's
 * photograph opens on the other side. The same choice fills in the booking slip and moves the big key below.
 */
export function Hero() {
  const b = useBooking();
  const [delay, setDelay] = useState(0.2);
  useEffect(() => {
    setDelay(introDelay() + 0.15);
  }, []);
  const at = Math.max(0, homes.findIndex((h) => h.slug === b.home));
  const h = homes[at];

  return (
    <MotionConfig reducedMotion="user">
      <section id="top" aria-label="Welcome" className="relative bg-timeless pt-[72px] md:pt-[84px]">
        <div className="grid lg:h-[calc(100svh-126px)] lg:min-h-[600px] lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col justify-center gap-7 py-9 pl-[var(--edge)] lg:gap-[4.5svh] lg:pb-[70px] lg:pt-6">
            <SplitLines
              as="h1"
              inView={false}
              delay={delay}
              className="font-display text-[clamp(3.4rem,1.6rem+5vw,7rem)] font-medium leading-[0.9] tracking-[-0.03em] text-velvet"
              lines={["Your key", <span key="b"><span className="italic-accent">to</span> Dubai.</span>]}
            />
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: delay + 0.5 }}>
              <p className="t-body-lg max-w-[34ch] pr-5">Four keys, four homes. Turn one to see where it takes you.</p>
              <div className="relative mt-6">
                <ul aria-label="Pick a key" className="-ml-3 overflow-hidden pr-[22px] [--h:58px] lg:[--h:clamp(50px,8svh,74px)]">
                  {homes.map((x, i) => {
                    const on = i === at;
                    return (
                      <li key={x.slug} className="border-t border-line-strong last:border-b">
                        <button type="button" aria-pressed={on} aria-label={`${x.name}, ${x.neighbourhood}`} onClick={() => b.setStay({ home: x.slug })} className="group flex w-full items-center justify-between gap-3 py-1.5 pl-3 text-left focus-visible:-outline-offset-2">
                          <span className="min-w-0">
                            <span className={`block font-display text-[1.45rem] font-medium leading-tight transition-colors duration-300 ${on ? "italic text-velvet" : "text-leather group-hover:text-velvet"}`}>{x.name.split(" ").slice(0, 2).join(" ")}</span>
                            <span className="block text-[0.95rem] leading-tight">{x.bedrooms === 1 ? "1 bedroom" : `${x.bedrooms} bedrooms`}</span>
                          </span>
                          {/* The key, on its side: in, then round */}
                          <motion.span
                            aria-hidden
                            className={`relative block h-[var(--h)] w-[calc(var(--h)*2.94)] shrink-0 transition-colors duration-500 ${on ? "text-velvet" : "text-palm-700"}`}
                            initial={{ x: "-60%", rotateX: 0 }}
                            animate={{ x: on ? "20%" : "-14%", rotateX: on ? 360 : 0 }}
                            transition={{ x: { type: "spring", stiffness: 120, damping: 17 }, rotateX: { duration: 0.7, delay: on ? 0.3 : 0, ease: [0.5, 0, 0.2, 1] } }}
                          >
                            <HomeKey home={x} className="absolute left-1/2 top-1/2 h-[calc(var(--h)*2.94)] w-[var(--h)] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 transition-[margin] duration-500 group-hover:ml-1.5" />
                          </motion.span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {/* The lock plate the keys go into, on the edge of the view */}
                <div aria-hidden className="absolute inset-y-0 right-0 flex w-[22px] flex-col justify-around bg-velvet">
                  {homes.map((x, i) => <span key={x.slug} className={`mx-auto size-[7px] rotate-45 transition-colors duration-500 ${i === at ? "bg-timeless" : "bg-timeless/35"}`} />)}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative h-[52svh] min-h-[360px] overflow-hidden bg-timeless-300 lg:h-auto">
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

            {/* Which home the key opened */}
            <Link href={`/stays/${h.slug}`} className="absolute inset-x-4 bottom-4 z-20 flex min-h-16 items-center justify-between gap-8 bg-ivory px-5 py-3 md:bottom-[66px] lg:left-auto lg:right-10">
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
