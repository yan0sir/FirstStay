"use client";

import Image from "next/image";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useState } from "react";
import { homes } from "@/lib/homes";
import { HomeKey } from "../ds";
import { SplitLines } from "../motion";
import { BrandIcon } from "../icons";

const stops = [
  { time: "3 pm", icon: "key-card", title: "The door is open", body: "Your key and directions arrive before you land, and you can check in at any hour from three.", src: "/photos/burj-royale-2br/02.jpg", where: "Burj Royale Two Bedroom" },
  { time: "4 pm", icon: "pool", title: "Straight to the pool", body: "There is a pool and a gym in every building, and a private beach at Dubai Harbour.", src: "/photos/creek-rise-1br/05.jpg", where: "Creek Rise" },
  { time: "6 pm", icon: "wine", title: "Something cold on the terrace", body: "Every home has its own outdoor space. This one looks over the sea.", src: "/photos/grand-bleu-elie-saab-2br/02.jpg", where: "Grand Bleu by Elie Saab" },
  { time: "8 pm", icon: "dining", title: "Dinner in", body: "A fully equipped kitchen, a proper table and fast Wi-Fi for choosing the film.", src: "/photos/burj-royale-1br/05.jpg", where: "Burj Royale One Bedroom" },
  { time: "8 am", icon: "bed", title: "Wake up to the tower", body: "Hotel-grade linen, a hypoallergenic duvet and the Burj Khalifa at the end of it.", src: "/photos/burj-royale-2br/04.jpg", where: "Burj Royale Two Bedroom" },
  { time: "11 am", icon: "breakfast", title: "One more coffee", body: "Check-out is by eleven. Need longer? Ask, and we will help when the calendar allows.", src: "/photos/creek-rise-1br/03.jpg", where: "Creek Rise" },
];
const last = stops.length - 1;

/** One night in a FirstStay home. Slide the key along the clock from check-in to check-out. */
export function Day() {
  const [i, setI] = useState(0);
  const s = stops[i];
  return (
    <MotionConfig reducedMotion="user">
      <section id="ready" data-booking-zone aria-labelledby="day-title" className="scroll-mt-10 bg-ivory pb-[5.5rem] pt-[5.5rem] md:pb-[7rem]">
        <div className="container-x">
          <SplitLines id="day-title" className="t-h2" lines={["Check in at three.", <span key="b" className="italic-accent">Slide the key to see the rest.</span>]} />

          {/* The clock */}
          <div className="relative mx-6 mt-9 h-[150px] md:mx-12">
            <div aria-hidden className="double-rule absolute inset-x-[-24px] top-9 text-velvet md:inset-x-[-48px]" />
            <input
              type="range" min={0} max={last} step={1} value={i}
              onChange={(e) => setI(+e.target.value)}
              aria-label="Time of day" aria-valuetext={`${s.time}, ${s.title}`}
              className="peer absolute -inset-x-6 top-0 z-20 h-[150px] w-[calc(100%+48px)] cursor-grab touch-pan-y opacity-0 active:cursor-grabbing"
            />
            {stops.map((x, k) => (
              <span key={x.time} aria-hidden className={`absolute top-0 -translate-x-1/2 whitespace-nowrap font-display text-[1.05rem] italic transition-colors duration-300 md:text-[1.4rem] ${k === i ? "text-velvet" : "text-leather"}`} style={{ left: `${(k / last) * 100}%` }}>
                {x.time}
                <span className="absolute left-1/2 top-[34px] size-2 -translate-x-1/2 rotate-45 bg-velvet" />
              </span>
            ))}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute top-[36px] z-10 -ml-[19px] block w-[38px] origin-top text-velvet drop-shadow-[0_8px_8px_rgba(66,18,30,.28)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-velvet"
              initial={false}
              animate={{ left: `${(i / last) * 100}%` }}
              transition={{ type: "spring", stiffness: 170, damping: 17 }}
            >
              <HomeKey home={homes[1]} hole="var(--color-ivory)" className="h-[110px] w-auto" />
            </motion.span>
          </div>

        </div>

          <div className="relative mt-4 lg:pb-10">
            <div className="relative aspect-[4/3] bg-timeless-300 md:aspect-[16/9] lg:mr-[24vw] lg:aspect-auto lg:h-[clamp(430px,calc(100svh-440px),680px)]">
              {stops.map((x, k) => (
                <Image key={x.src} src={x.src} alt={k === i ? `${x.title}, ${x.where}` : ""} fill sizes="(min-width:1024px) 76vw, 100vw" className={`object-cover transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`} />
              ))}
            </div>
            {/* The ticket for this hour */}
            <div className="relative mx-5 -mt-16 drop-shadow-[0_20px_24px_rgba(66,18,30,.28)] md:mx-10 lg:absolute lg:bottom-0 lg:right-[var(--edge)] lg:mx-0 lg:mt-0 lg:w-[430px]">
              <div className="notch flex items-center justify-between bg-ivory px-9 py-6 text-velvet [--n:16px]!">
                <span className="lining font-display text-[clamp(2.8rem,2rem+2vw,4rem)] font-medium leading-none">{s.time}</span>
                <BrandIcon name={s.icon} className="size-11 text-palm-700" />
              </div>
              <div className="notch on-dark relative min-h-[290px] bg-velvet px-9 py-8 lg:min-h-[270px] text-timeless [--n:16px]!">
                <span aria-hidden className="absolute inset-x-6 top-0 border-t-2 border-dotted border-timeless/60" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                    <h3 className="t-h2 text-balance text-timeless!">{s.title}</h3>
                    <p className="mt-4 max-w-[38ch] text-[1.05rem]">{s.body}</p>
                    <p className="mt-4 font-display text-lg italic">{s.where}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
      </section>
    </MotionConfig>
  );
}
