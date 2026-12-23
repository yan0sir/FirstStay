"use client";

import Link from "next/link";
import { AnimatePresence, motion, MotionConfig, useMotionValue, useTransform } from "motion/react";
import { useRef } from "react";
import { homes } from "@/lib/homes";
import { useBooking } from "../booking/booking";
import { HomeKey, KeyRule, TagCard } from "../ds";
import { SectionHead } from "../section-head";
import { SplitLines } from "../motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "../icons";

const tones = ["velvet", "palm", "ivory", "velvet"] as const;
/** What each home wakes up to, in the words a guest would use. */
const wake: Record<string, string> = {
  "burj-royale-2br": "The Burj Khalifa",
  "burj-royale-1br": "The city, all around",
  "grand-bleu-elie-saab-2br": "The sea",
  "creek-rise-1br": "The skyline over the creek",
};
const n = homes.length;

/** The four homes as tags on one nail. Swipe, use the arrows, or say what you want to wake up to and the ring turns. */
export function KeyRing() {
  const b = useBooking();
  const dragged = useRef(false);
  const x = useMotionValue(0);
  const turn = useTransform(x, [-160, 160], [9, -9]);
  const at = Math.max(0, homes.findIndex((h) => h.slug === b.home));
  const h = homes[at];
  const show = (i: number) => b.setStay({ home: homes[(i + n) % n].slug });
  const arrow = "flex size-12 items-center justify-center border border-line-strong text-velvet transition-colors duration-300 hover:bg-velvet hover:text-timeless";

  return (
    <MotionConfig reducedMotion="user">
      <section id="homes" data-booking-zone aria-labelledby="homes-title" className="relative scroll-mt-24 overflow-x-clip pb-[5.5rem] pt-14 md:pb-[8.5rem] md:pt-20">
        {/* The key slides in from the left as the section arrives */}
        <motion.div
          className="motion-in container-x mb-14 md:mb-20"
          initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
        ><KeyRule /></motion.div>
        <div className="container-x grid items-center gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead label="The key ring" />
            <SplitLines id="homes-title" className="t-h2 mt-6" lines={["What would you like", <span key="b" className="italic-accent">to wake up to?</span>]} />
            <div role="group" aria-labelledby="homes-title" className="mt-8 flex flex-wrap gap-3">
              {homes.map((o, i) => (
                <button
                  key={o.slug}
                  type="button"
                  aria-pressed={i === at}
                  onClick={() => show(i)}
                  className={`min-h-12 border px-5 font-display text-[1.2rem] italic transition-colors duration-300 ${i === at ? "border-velvet bg-velvet text-timeless" : "border-line-strong text-velvet hover:border-velvet hover:bg-ivory"}`}
                >
                  {wake[o.slug]}
                </button>
              ))}
            </div>
          </div>

          {/* The ring */}
          <div className="lg:col-span-7 lg:row-span-2">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              style={{ x }}
              onPointerDownCapture={() => { dragged.current = false; }}
              onDragStart={() => { dragged.current = true; }}
              onDragEnd={(_, d) => { if (Math.abs(d.offset.x) > 45) show(at + (d.offset.x < 0 ? 1 : -1)); }}
              onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); } }}
              onDragStartCapture={(e) => { if ("dataTransfer" in e) (e as unknown as Event).preventDefault(); }}
              className="relative mx-auto h-[calc(var(--w)*1.79)] cursor-grab touch-pan-y select-none [--w:min(66vw,250px)] active:cursor-grabbing md:[--w:300px] xl:[--w:330px]"
            >
              <motion.div style={{ rotate: turn }} className="absolute inset-0 origin-top">
                {homes.map((o, i) => {
                  // Places round the ring: 0 in front, then one either side, the last at the back
                  const d = ((i - at + n + 1) % n) - 1;
                  return (
                    <motion.div
                      key={o.slug}
                      className="absolute left-1/2 top-0 -ml-[calc(var(--w)/2)] w-[var(--w)] origin-[50%_5px]"
                      style={{ zIndex: d === 0 ? 5 : d === 2 ? 1 : 3 }}
                      initial={false}
                      animate={{ rotate: d === 2 ? 31 : d * 16 }}
                      transition={{ type: "spring", stiffness: 70, damping: 11 }}
                    >
                      <div inert={d !== 0}><TagCard home={o} tone={tones[i]} /></div>
                      {d !== 0 && <button type="button" tabIndex={-1} aria-hidden onClick={() => show(i)} className="absolute inset-x-0 bottom-0 top-[14%] cursor-pointer" />}
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
            <div className="mt-8 flex items-center justify-center gap-5">
              <button type="button" aria-label="Previous home" className={arrow} onClick={() => show(at - 1)}><ChevronLeft /></button>
              <p aria-live="polite" className="min-w-[5ch] text-center font-display text-lg italic text-velvet"><span className="sr-only">{h.name}, </span>{at + 1} of {n}</p>
              <button type="button" aria-label="Next home" className={arrow} onClick={() => show(at + 1)}><ChevronRight /></button>
            </div>
          </div>

          <div className="lg:col-span-4 lg:self-start">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={h.slug} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.28 }}>
                <p className="t-body-lg min-h-[3.2em]">{h.hook}</p>
                <div className="mt-5 flex items-center gap-7 border-t border-line pt-6">
                  <HomeKey home={h} className={`h-[190px] w-auto shrink-0 ${at % 2 ? "text-palm-700" : "text-velvet"}`} />
                <dl className="lining min-w-0 flex-1 space-y-2.5">
                  {[["Bedrooms", h.bedrooms], ["Guests", `up to ${h.guests}`], ["Guest score", h.rating?.toFixed(1)], ["A night, from", `AED ${h.fromAed.toLocaleString("en-AE")}`]].filter(([, v]) => v).map(([k, v]) => (
                    <div key={k} className="flex gap-2"><dt>{k}</dt><span aria-hidden className="leader" /><dd className="font-medium text-velvet">{v}</dd></div>
                  ))}
                </dl>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <button type="button" onClick={() => b.open(h.slug)} className="btn btn-primary"><span>Check dates</span></button>
                  <Link href={`/stays/${h.slug}`} className="inline-flex min-h-11 items-center"><span className="link">See the home <ArrowRight /></span></Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
