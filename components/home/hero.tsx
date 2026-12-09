"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { introDelay, SplitLines } from "../motion";
import { BookingBar } from "./booking-bar";
import { ArrowRight } from "../icons";

const slides = [
  { src: "/photos/burj-royale-2br/01.jpg", alt: "Living room facing the Burj Khalifa, Burj Royale", caption: "Living room · Burj Royale, Downtown" },
  { src: "/photos/grand-bleu-elie-saab-2br/01.jpg", alt: "The private beach at Dubai Harbour", caption: "Private beach · Grand Bleu, Dubai Harbour" },
  { src: "/photos/creek-rise-1br/01.jpg", alt: "The Dubai skyline across the creek", caption: "The skyline · Creek Rise, Creek Harbour" },
  { src: "/photos/burj-royale-2br/04.jpg", alt: "Bedroom with a view of the Burj Khalifa", caption: "Bedroom · Burj Royale, Downtown" },
];
const SLIDE_MS = 6500;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial split hero, like a magazine spread: a Palm Green page on the left (intro, a small
 * inset photograph, the title set large at the foot) and a full-height photograph on the right.
 * Text never moves with the scroll; only the photographs drift, so nothing shimmers.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [delay, setDelay] = useState(0.2);

  useEffect(() => setDelay(introDelay() + 0.15), []);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), SLIDE_MS + (i === 0 ? introDelay() * 1000 : 0));
    return () => clearTimeout(t);
  }, [reduce, i]);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(p, [0, 1], reduce ? ["0%", "0%"] : ["0%", "14%"]);
  const insetY = useTransform(p, [0, 1], reduce ? [0, 0] : [0, -70]);

  return (
    <section ref={ref} id="top" aria-label="Welcome" className="relative bg-timeless pt-[72px] md:pt-[84px]">
      <div className="grid lg:h-[calc(100svh-150px)] lg:min-h-[600px] lg:grid-cols-2">
        {/* The left page */}
        <div className="on-dark relative flex flex-col justify-between overflow-hidden bg-palm-700 px-5 pb-14 pt-10 text-timeless md:px-10 md:pb-[84px] lg:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] lg:pr-14 lg:pt-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay, ease }}
            className="relative z-10 flex items-start justify-between gap-8"
          >
            <p className="max-w-[30ch] text-[1.05rem] leading-relaxed text-timeless/90">
              Four holiday homes in Downtown, Dubai Harbour and Creek Harbour, hosted by our own team and ready before you land.
            </p>
            <p className="hidden shrink-0 font-display text-lg italic sm:block">Dubai, UAE</p>
          </motion.div>

          {/* Inset photograph (sits behind the title, which overlaps its foot) */}
          <motion.div style={{ y: insetY }} className="pointer-events-none absolute right-[12%] top-[17%] hidden w-[27%] max-w-[260px] lg:block">
            <motion.div
              initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1.4, delay: delay + 0.25, ease: [0.76, 0, 0.24, 1] }}
              className="relative aspect-[3/4] overflow-hidden bg-palm"
            >
              <Image src="/photos/burj-royale-1br/02.jpg" alt="" fill priority sizes="260px" className="object-cover" />
            </motion.div>
          </motion.div>

          <div className="relative z-10 mt-16 lg:mt-0">
            <SplitLines
              as="h1"
              inView={false}
              delay={delay + 0.1}
              className="font-display text-[clamp(3.4rem,1.2rem+6.4vw,8.6rem)] font-medium leading-[0.9] tracking-[-0.03em] text-timeless"
              lines={["Your key", <span key="b"><span className="italic-accent">to</span> Dubai.</span>]}
            />
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: delay + 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-timeless/30 pt-6"
            >
              <a href="#homes" className="link">See the four homes <ArrowRight /></a>
              <p className="font-display text-lg italic text-timeless/85">Hotel comfort, a home of your own.</p>
            </motion.div>
          </div>
        </div>

        {/* The right page: full-height photograph */}
        <motion.div
          initial={reduce ? false : { clipPath: "inset(0% 0% 0% 100%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.5, delay: delay - 0.05, ease: [0.76, 0, 0.24, 1] }}
          className="relative h-[68svh] overflow-hidden bg-timeless-300 lg:h-auto"
        >
          <motion.div style={{ y: photoY }} className="absolute inset-[-8%_0] will-change-transform">
            <AnimatePresence initial={false}>
              <motion.div
                key={i}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 1.6, ease: "easeInOut" } }}
                transition={{ opacity: { duration: 1.6, ease: "easeInOut" }, scale: { duration: SLIDE_MS / 1000 + 1.6, ease: "linear" } }}
              >
                <Image src={slides[i].src} alt={slides[i].alt} fill priority={i === 0} sizes="(min-width:1024px) 50vw, 100vw" quality={80} className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgba(40,12,18,.55),rgba(40,12,18,0))]" />

          {/* Caption + slide progress */}
          <div className="pointer-events-none absolute bottom-8 left-6 right-6 text-timeless md:bottom-[84px] md:left-10">
            <p className="text-[0.72rem] tracking-[0.2em] opacity-85">{String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="mt-2 font-display text-xl italic">
                {slides[i].caption}
              </motion.p>
            </AnimatePresence>
            <div className="mt-4 flex gap-1.5" aria-hidden>
              {slides.map((s, n) => (
                <span key={s.src} className="relative h-px w-10 overflow-hidden bg-timeless/35">
                  {n === i && !reduce && (
                    <motion.span className="absolute inset-0 origin-left bg-timeless" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SLIDE_MS / 1000 + (i === 0 ? introDelay() : 0), ease: "linear" }} />
                  )}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Booking bar straddles the foot of the spread */}
      <div className="relative z-20 -mt-[42px] hidden md:block">
        <BookingBar delay={delay + 0.7} />
      </div>
    </section>
  );
}
