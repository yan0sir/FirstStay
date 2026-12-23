"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { homes, type Home } from "@/lib/homes";
import { useBooking } from "../booking/booking";
import { Rail, TagCard } from "../ds";
import { SectionHead } from "../section-head";
import { scrollToY, SplitLines } from "../motion";

/**
 * The collection: four oversized key tags hang from one brass rail. On desktop the section pins and
 * the rail glides past as you scroll; elsewhere it slides by hand.
 */
export function Collection() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [dist, setDist] = useState(0);
  const [pinned, setPinned] = useState(false);

  // Measure how far the track travels; pin only on wide screens
  useEffect(() => {
    const measure = () => {
      const wide = window.innerWidth >= 1024 && !reduce;
      setPinned(wide);
      setDist(wide && track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // A panel's position along the track, whatever it is nested in
  const leftOf = (el: HTMLElement) => el.getBoundingClientRect().left - (track.current?.getBoundingClientRect().left ?? 0);

  // Which home is in the middle of the screen, so the footer label matches the panel's own label
  const [active, setActive] = useState(0);
  useMotionValueEvent(x, "change", (v) => {
    const panels = track.current?.querySelectorAll<HTMLElement>("article");
    if (!panels?.length) return;
    const centre = -v + window.innerWidth / 2;
    let k = 0;
    panels.forEach((p, n) => {
      if (leftOf(p) <= centre) k = n;
    });
    setActive(k);
  });

  // Jump to a home: the scroll position that centres its panel
  const goTo = (k: number) => {
    const panel = track.current?.querySelectorAll<HTMLElement>("article")[k];
    if (!panel || !section.current) return;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + Math.min(dist, Math.max(0, leftOf(panel) - (window.innerWidth - panel.offsetWidth) / 2)));
  };

  return (
    <section
      ref={section}
      id="homes"
      data-booking-zone
      aria-labelledby="homes-title"
      className="relative scroll-mt-24"
      style={pinned ? { height: `calc(100svh + ${dist}px)` } : undefined}
    >
      <div onScroll={(e) => { if (pinned) e.currentTarget.scrollLeft = 0; }} className={pinned ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-[84px]" : "section-y"}>
        <motion.div ref={track} style={pinned ? { x } : undefined} className={pinned ? "flex w-max items-stretch will-change-transform" : "container-x"}>
          {/* Opening page */}
          <div className={pinned ? "flex w-[42vw] max-w-[640px] shrink-0 flex-col justify-center pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] pr-[3vw]" : ""}>
            <SectionHead n={2} label="The collection" />
            <SplitLines
              id="homes-title"
              className="t-h2 mt-6"
              lines={[
                <span key="a">Four homes,</span>,
                <span key="b" className="italic-accent">each with</span>,
                <span key="c" className="italic-accent">a view.</span>,
              ]}
            />
            {/* The homes as a list of names: the one on screen is set in Velvet */}
            {pinned && (
            <ul className="mt-10">
              {homes.map((h, k) => (
                <li key={h.slug}>
                  <button
                    type="button"
                    onClick={() => goTo(k)}
                    className={`text-left font-display text-[clamp(1.6rem,1.2rem+1.1vw,2.3rem)] italic leading-[1.12] transition-colors duration-500 ${k === active ? "text-velvet" : "text-palm/70 hover:text-palm-700"}`}
                  >
                    {h.name}
                  </button>
                </li>
              ))}
            </ul>
            )}
          </div>

          {pinned && (
            <div className="relative flex items-start gap-[6vw] self-center pl-[4vw]">
              {/* The rail itself runs on past the last tag */}
              <span aria-hidden className="absolute -right-[8vw] left-0 top-2 h-[5px] border-y border-velvet" />
              {homes.map((h, i) => <Panel key={h.slug} home={h} index={i} onReach={() => goTo(i)} />)}
            </div>
          )}
          {pinned && <div aria-hidden className="w-[8vw] shrink-0" />}
        </motion.div>

        {!pinned && <HandRail />}
        {pinned && (
          <div className="container-x absolute inset-x-0 bottom-8 flex items-center gap-6" aria-hidden>
            <span className="relative block h-7 w-48 overflow-hidden font-display text-lg italic text-palm-700">
              <AnimatePresence initial={false}>
                <motion.span
                  key={active}
                  className="absolute inset-0"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {homes[active].neighbourhood}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="relative h-px flex-1 bg-line">
              <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-velvet" />
            </span>
            <span className="w-16 text-right font-display text-lg italic text-palm-700">{active + 1} of {homes.length}</span>
          </div>
        )}
      </div>
    </section>
  );
}

const tones = ["velvet", "palm", "ivory", "velvet"] as const;

/** One home on the pinned rail: its tag, and beside it the reason to stay and the way to book. */
function Panel({ home: h, index, onReach }: { home: Home; index: number; onReach: () => void }) {
  const booking = useBooking();
  return (
    <article
      id={`home-${h.slug}`}
      aria-label={h.name}
      // Tabbing to a home that is off to the side brings the rail round to it
      onFocus={(e) => { if (e.target.matches(":focus-visible")) onReach(); }}
      className="flex shrink-0 items-center gap-10 pt-2.5">
      <div className="self-start w-[clamp(205px,calc((100svh-290px)/1.78),370px)]"><TagCard home={h} tone={tones[index]} /></div>
      <div className="w-[clamp(230px,19vw,300px)] pt-[52px]">
        <p className="font-display text-[1.6rem] font-medium italic leading-snug text-velvet">{h.hook}</p>
        <dl className="lining mt-6 space-y-2 border-t border-line pt-5">
          {[["Bedrooms", h.bedrooms], ["Guests", h.guests], ["Guest score", h.rating?.toFixed(1)]].filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="flex gap-2"><dt>{k}</dt><span aria-hidden className="leader" /><dd className="font-medium text-velvet">{v}</dd></div>
          ))}
        </dl>
        <button type="button" onClick={() => booking.open(h.slug)} className="btn btn-primary mt-7"><span>Check dates</span></button>
      </div>
    </article>
  );
}

/** Phones, tablets and reduced motion: the same tags on a rail you slide by hand. */
function HandRail() {
  const booking = useBooking();
  return (
    <div className="container-x mt-12">
      <Rail label="Our homes">
        {homes.map((h, i) => (
          <article key={h.slug} aria-label={h.name}>
            <TagCard home={h} tone={tones[i]} />
            <p className="mt-6 min-h-[4.2em] font-display text-xl italic leading-snug text-velvet">{h.hook}</p>
            <button type="button" onClick={() => booking.open(h.slug)} className="btn btn-outline mt-5 w-full"><span>Check dates</span></button>
          </article>
        ))}
      </Rail>
    </div>
  );
}
