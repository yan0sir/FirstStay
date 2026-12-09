"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { homes, neighbourhoods, type Home } from "@/lib/homes";
import { useBooking } from "../booking/booking";
import { SectionHead } from "../section-head";
import { Reveal, scrollToId, scrollToY, SplitLines } from "../motion";
import { ArrowRight } from "../icons";

/**
 * The collection: on desktop the section pins and the four homes glide past horizontally,
 * like turning the pages of a magazine. On smaller screens they stack.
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

  // Which home is in the middle of the screen, so the footer label matches the panel's own label
  const [active, setActive] = useState(0);
  useMotionValueEvent(x, "change", (v) => {
    const panels = track.current?.querySelectorAll<HTMLElement>("article");
    if (!panels?.length) return;
    const centre = -v + window.innerWidth / 2;
    let k = 0;
    panels.forEach((p, n) => {
      if (p.offsetLeft <= centre) k = n;
    });
    setActive(k);
  });

  // Jump to a home: on desktop, the scroll position that centres its panel; otherwise its anchor
  const goTo = (k: number) => {
    const panel = track.current?.querySelectorAll<HTMLElement>("article")[k];
    if (!panel || !section.current) return;
    if (!pinned) return scrollToId(panel.id);
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + Math.min(dist, Math.max(0, panel.offsetLeft - (window.innerWidth - panel.offsetWidth) / 2)));
  };

  return (
    <section
      ref={section}
      id="homes"
      aria-labelledby="homes-title"
      className="relative scroll-mt-24"
      style={pinned ? { height: `calc(100svh + ${dist}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-[84px]" : "section-y"}>
        <motion.div ref={track} style={pinned ? { x } : undefined} className={pinned ? "flex w-max items-stretch will-change-transform" : "container-x flex flex-col gap-20"}>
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
            {/* Price card, like a hotel's rate card */}
            <Reveal delay={0.15} className="mt-8 w-fit border border-line-strong px-5 py-3.5 text-[0.95rem] leading-relaxed">
              {neighbourhoods.map((n) => (
                <p key={n.slug}>
                  {n.name}: from AED {Math.min(...homes.filter((h) => h.area === n.slug).map((h) => h.fromAed)).toLocaleString("en-AE")} / night
                </p>
              ))}
            </Reveal>
            {/* The homes as a list of names: the one on screen is set in Velvet */}
            <ul className="mt-8">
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
          </div>

          {homes.map((h, i) => (
            <Panel key={h.slug} home={h} index={i} pinned={pinned} />
          ))}
          {pinned && <div aria-hidden className="w-[8vw] shrink-0" />}
        </motion.div>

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

function Panel({ home: h, index, pinned }: { home: Home; index: number; pinned: boolean }) {
  const booking = useBooking();
  return (
    <article
      id={`home-${h.slug}`}
      aria-label={h.name}
      className={
        pinned
          ? "ml-[6vw] flex shrink-0 items-center gap-[3vw]"
          : "flex flex-col gap-10 border-t border-line pt-14 md:grid md:grid-cols-[1.2fr_1fr] md:items-center md:gap-12"
      }
    >
      {/* Main photograph */}
      <Link href={`/stays/${h.slug}`} className={`group relative block shrink-0 ${pinned ? "w-[40vw] max-w-[700px]" : ""}`} tabIndex={-1} aria-hidden>
        <div className={`relative overflow-hidden bg-timeless-300 ${pinned ? "h-[min(64svh,660px)]" : "aspect-[4/5] md:aspect-[4/5]"}`}>
          <Image src={h.photos[0].src} alt={h.photos[0].alt} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]" />
        </div>
        {h.rating && (
          <span className="absolute left-5 top-5 bg-ivory/95 px-3.5 py-1.5 text-[0.8rem] font-medium tracking-[0.08em] text-velvet">
            <span aria-hidden className="mr-1.5 inline-block size-[6px] -translate-y-px rotate-45 bg-palm-700" />
            {h.rating.toFixed(1)} <span className="sr-only">out of 10 guest rating</span>
          </span>
        )}
      </Link>

      <div className={pinned ? "flex items-center gap-[3vw]" : "flex flex-col items-center gap-10 sm:flex-row sm:items-center"}>
        <DoorHanger home={h} index={index} className={pinned ? "w-[clamp(230px,19vw,300px)]" : "w-[min(64vw,280px)]"} />

        <div className={pinned ? "w-[clamp(220px,18vw,300px)]" : "max-w-sm"}>
          <p className="font-display text-lg italic text-palm-700">{h.neighbourhood}</p>
          <p className="mt-3 font-display text-[1.45rem] italic leading-snug text-velvet">{h.hook}</p>
          <p className="mt-6 border-t border-line pt-4 text-[0.95rem]">
            From <span className="font-display text-3xl font-medium text-velvet">AED {h.fromAed.toLocaleString("en-AE")}</span> a night
          </p>
          <div className="mt-6 flex flex-col items-start gap-5">
            <button type="button" onClick={() => booking.open(h.slug)} className="btn btn-primary">
              <span>Check dates</span>
            </button>
            <Link href={`/stays/${h.slug}`} className="link">
              Explore the home <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/** Hotel door-hanger outline (300 × 520): rounded neck with the hole, shoulders, notched foot. */
const HANGER =
  "M60 100A90 90 0 0 1 240 100C240 128 280 122 280 152V480A20 20 0 0 0 260 500H40A20 20 0 0 0 20 480V152C20 122 60 128 60 100Z" +
  "M116 92A34 34 0 1 0 184 92A34 34 0 1 0 116 92Z";

/**
 * Each home as a Velvet door hanger with its key facts, a photograph tucked in at the corner.
 * It swings into place on its hole when it comes into view.
 */
function DoorHanger({ home: h, index, className = "" }: { home: Home; index: number; className?: string }) {
  const reduce = useReducedMotion();
  const words = h.name.split(" ");
  const title = words.slice(0, 2).join(" ");
  const sub = words.slice(2).join(" ");
  const tilt = index % 2 ? -4 : 4;
  return (
    <div className={`relative mb-16 shrink-0 lg:mb-0 ${className}`}>
      <motion.div
        className="relative aspect-[300/520] [container-type:inline-size]"
        style={{ transformOrigin: "50% 17.7%" }}
        initial={reduce ? false : { rotate: tilt * -3 }}
        whileInView={{ rotate: tilt }}
        whileHover={reduce ? undefined : { rotate: tilt * 0.3 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 60, damping: 7, mass: 1 }}
      >
        <svg aria-hidden viewBox="0 0 300 520" className="absolute inset-0 size-full overflow-visible drop-shadow-[0_24px_30px_rgba(66,18,30,.28)]">
          <path d={HANGER} fill="#42121e" fillRule="evenodd" />
          <circle cx="150" cy="92" r="42" fill="none" stroke="#eae5dc" strokeOpacity=".45" strokeWidth="1" />
          <path d="M40 160H260V470A12 12 0 0 1 248 482H52A12 12 0 0 1 40 470Z" fill="none" stroke="#eae5dc" strokeOpacity=".35" strokeWidth="1" />
          <rect x="94" y="88" width="8" height="8" transform="rotate(45 98 92)" fill="#eae5dc" />
          <rect x="198" y="88" width="8" height="8" transform="rotate(45 202 92)" fill="#eae5dc" />
        </svg>
        <div className="absolute inset-x-[16%] top-[34%] text-center text-timeless">
          <h3 className="font-display text-[12.5cqw] font-medium italic leading-[0.95] text-timeless">{title}</h3>
          {sub && <p className="mt-[2cqw] font-display text-[6.5cqw] italic text-timeless/85">{sub}</p>}
          <span aria-hidden className="mx-auto mt-[5cqw] block h-px w-[40%] bg-timeless/50" />
          <dl className="mt-[5cqw] space-y-[1.6cqw] text-[5cqw] leading-tight">
            <div><dt className="inline font-semibold">Bedrooms: </dt><dd className="inline">{h.bedrooms}</dd></div>
            <div><dt className="inline font-semibold">Guests: </dt><dd className="inline">up to {h.guests}</dd></div>
            <div><dt className="inline font-semibold">Baths: </dt><dd className="inline">{h.bathrooms}</dd></div>
          </dl>
        </div>
      </motion.div>
      {/* Photograph tucked in at the corner, like the reference card */}
      <motion.div
        className="absolute -bottom-[14%] -left-[8%] w-[44%] lg:-left-[34%] lg:bottom-[2%] lg:w-[58%] shadow-[0_22px_40px_-18px_rgba(66,18,30,.55)]"
        initial={reduce ? false : { rotate: -14, y: 30, opacity: 0 }}
        whileInView={{ rotate: -7, y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-[4/5] overflow-hidden border-[6px] border-ivory bg-timeless-300">
          <Image src={h.photos[1].src} alt={h.photos[1].alt} fill sizes="180px" className="object-cover" />
        </div>
      </motion.div>
    </div>
  );
}
