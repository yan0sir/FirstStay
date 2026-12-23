"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useBooking } from "../booking/booking";
import { DoubleLine } from "../ds";
import { scrollToY } from "../motion";

/** How far the keyhole has to grow to clear the widest screen. */
const OPEN = 18;

/**
 * Through the keyhole: the skyline seen through a lock plate on green. Scrolling brings the eye up to the
 * keyhole until the whole view opens. With reduced motion the view is simply there, already open.
 */
export function Escape() {
  const ref = useRef<HTMLElement>(null);
  const b = useBooking();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Exponential, so the approach feels even rather than rushing at the end
  const scale = useTransform(p, (v) => OPEN ** Math.min(1, v / 0.62));
  const wall = useTransform(p, [0.56, 0.62], [1, 0]);
  const photoY = useTransform(p, [0, 0.3], ["18%", "0%"]);
  const hint = useTransform(p, [0.06, 0.24], [1, 0]);
  const hintX = useTransform(p, [0.06, 0.24], [0, -60]);
  const card = useTransform(p, [0.6, 0.74], [0, 1]);
  const cardY = useTransform(p, [0.6, 0.78], [70, 0]);

  /** Tabbing to the card's buttons early brings the open view with it. */
  const reveal = () => {
    const el = ref.current;
    if (el && p.get() < 0.78) scrollToY(el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * 0.9);
  };

  return (
    <section ref={ref} data-booking-zone aria-labelledby="escape-title" className="relative h-[250svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh min-h-[560px] overflow-hidden bg-palm-700">
        <motion.div style={{ y: photoY }} className="absolute inset-0 motion-reduce:!transform-none">
          <Image src="/photos/creek-rise-1br/01.jpg" alt="The Burj Khalifa and the Dubai skyline across the creek" fill sizes="100vw" quality={85} className="object-cover object-[85%_50%] lg:object-center" />
        </motion.div>

        {/* The wall: green with a keyhole cut out, inside the logo's capsule. One unit is 1% of the screen height. */}
        <motion.div aria-hidden style={{ scale, opacity: wall }} className="absolute left-1/2 top-[52%] size-0 motion-reduce:hidden lg:left-[73%] lg:top-[38%]">
          <svg viewBox="0 0 1 1" className="block h-[1svh] w-[1svh] overflow-visible">
            <path fillRule="evenodd" fill="var(--color-palm-700)" d="M-500-500H500V500H-500ZM-5 10.36A11.500 11.500 0 1 1 5 10.360L10 33H-10Z" />
            <g fill="none" stroke="var(--color-timeless)" strokeWidth=".180">
              <rect x="-18.500" y="-20" width="37" height="62" rx="18.500" />
              <rect x="-17.600" y="-19.100" width="35.200" height="60.200" rx="17.600" />
            </g>
            <path d="M-18.050 10.100l.9.9-.9.9-.9-.9ZM18.050 10.100l.9.9-.9.9-.9-.9Z" fill="var(--color-timeless)" />
          </svg>
        </motion.div>

        <motion.div aria-hidden style={{ opacity: hint, x: hintX }} className="pointer-events-none absolute inset-x-0 top-[104px] text-timeless motion-reduce:hidden lg:bottom-0 lg:flex lg:items-center">
          <div className="container-x">
            <p className="font-display text-[clamp(2.7rem,1.4rem+4.4vw,6rem)] font-medium leading-[.95] tracking-[-.02em] max-lg:text-center">Go on,<br /><span className="italic-accent">have a look.</span></p>
            <p className="mt-6 max-w-[34ch] text-[1.1rem] max-lg:hidden">Keep scrolling. The view gets bigger.</p>
          </div>
        </motion.div>

        <motion.div style={{ opacity: card, y: cardY }} onFocus={reveal} className="absolute inset-x-4 bottom-5 motion-reduce:!transform-none motion-reduce:!opacity-100 md:inset-x-auto md:bottom-12 md:left-10 md:w-[470px] lg:left-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]">
          <div aria-hidden className="notch absolute inset-0 bg-ivory" />
          <DoubleLine className="text-velvet/60" />
          <div className="relative px-9 py-10 md:px-12 md:py-12">
            <h2 id="escape-title" className="t-h2">Your perfect stay <span className="italic-accent">starts here.</span></h2>
            <p className="mt-4">Sea air at Dubai Harbour, fountain light in Downtown, the skyline across the creek. Pick the view; we&rsquo;ll have the rest ready.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <button type="button" onClick={() => b.open()} className="btn btn-primary"><span>Book now</span></button>
              <a href="#neighbourhoods" className="paren-link">the neighbourhoods</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
