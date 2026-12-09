"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useBooking } from "../booking/booking";
import { Reveal, SplitLines } from "../motion";

const mask = {
  WebkitMaskImage: "url(/brand/key-mask.svg)",
  maskImage: "url(/brand/key-mask.svg)",
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
} as React.CSSProperties;

/**
 * A photograph of the city seen through a key: the brand's "your key to Dubai" made literal.
 * The key settles into place and the view drifts inside it as you scroll.
 */
export function Escape() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const b = useBooking();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(p, [0, 0.45], reduce ? [1, 1] : [0.86, 1]);
  const rotate = useTransform(p, [0, 0.45], reduce ? [0, 0] : [-5, 0]);
  const imgY = useTransform(p, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section ref={ref} aria-labelledby="escape-title" className="on-dark relative overflow-hidden bg-palm-700 py-20 text-timeless md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
        <div className="relative">
          <motion.div style={{ scale, rotate }} className="relative aspect-[1000/560] w-full will-change-transform">
            <div style={mask} className="absolute inset-0 overflow-hidden bg-palm">
              <motion.div style={{ y: imgY }} className="absolute inset-[-10%_0]">
                <Image src="/photos/grand-bleu-elie-saab-2br/01.jpg" alt="The private beach and sea at Dubai Harbour" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
              </motion.div>
            </div>
            <p aria-hidden className="absolute left-[57%] top-[3%] font-display text-[clamp(1.6rem,0.9rem+2.4vw,3.4rem)] font-medium leading-[0.95] tracking-[-0.02em]">
              Arrive
              <span className="block pl-[0.9em] italic-accent">&amp; unwind.</span>
            </p>
          </motion.div>
        </div>

        <div>
          <SplitLines
            id="escape-title"
            className="font-display text-[clamp(2.4rem,1.6rem+2.6vw,4.4rem)] font-medium leading-[1] tracking-[-0.02em] text-timeless"
            lines={[<span key="a" className="italic-accent">Your perfect stay</span>, <span key="b" className="italic-accent">starts here.</span>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-timeless/90">
              Sea air at Dubai Harbour, fountain light in Downtown, the skyline across the creek. Pick the view; we&rsquo;ll have the rest ready.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => b.open()} className="btn btn-light"><span>Book now</span></button>
            <a href="#neighbourhoods" className="paren-link">the neighbourhoods</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
