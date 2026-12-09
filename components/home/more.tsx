"use client";

import Image from "next/image";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { averageRating, homes, reviews } from "@/lib/homes";
import { faqs } from "@/lib/faq";
import { site, whatsappWith } from "@/lib/site";
import { SectionHead } from "../section-head";
import { Parallax, Reveal, SplitLines, Unmask } from "../motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus } from "../icons";

/** Number that counts up once when it scrolls into view. */
function CountUp({ to, decimals = 0, className = "" }: { to: number; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) { el.textContent = to.toFixed(decimals); return; }
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (el.textContent = v.toFixed(decimals)) });
    return () => c.stop();
  }, [inView, to, decimals, reduce]);
  return <span ref={ref} className={className}>{to.toFixed(decimals)}</span>;
}

/* ------------------------------------------------------------------ */

export function Reviews() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const r = reviews[i];
  const home = homes.find((h) => h.slug === r.home);
  const go = (d: number) => setI((n) => (n + d + reviews.length) % reviews.length);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-24 pb-[5.5rem] md:pb-[8.5rem]">
      <FilmStrip />
      <div className="container-x mt-20 grid gap-16 md:mt-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead n={6} label="Guests say" />
          <h2 id="reviews-title" className="sr-only">Guest reviews</h2>
          <Reveal delay={0.1} className="mt-8 flex items-end gap-4">
            <CountUp to={averageRating} decimals={1} className="font-display text-[clamp(5rem,3rem+7vw,9rem)] font-medium leading-[0.8] text-velvet" />
            <span className="pb-2 text-[0.95rem]">average guest<br />rating out of 10</span>
          </Reveal>
          <ul className="mt-10 border-t border-line">
            {homes.map((h, k) => (
              <Reveal as="li" key={h.slug} delay={0.05 * k} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                <span>{h.name}</span>
                <span className="font-display text-2xl text-palm-700">{h.rating?.toFixed(1)}</span>
              </Reveal>
            ))}
          </ul>
          <p className="mt-3 text-sm text-leather/80">Ratings from guests on our booking platform.</p>
        </div>

        <div className="flex flex-col lg:col-span-7 lg:col-start-6">
          {/* The review as a letter, with a snapshot of the home clipped to its corner */}
          <div className="relative pr-6 pt-10 md:pr-24">
            <div className="relative rotate-[-1deg] bg-ivory px-7 pb-10 pt-12 shadow-[0_30px_60px_-34px_rgba(66,18,30,.45)] md:px-12 md:pb-12 md:pt-14">
              <span aria-hidden className="absolute -top-3 left-10 h-7 w-28 rotate-[-4deg] bg-timeless-300/80" />
              <p className="font-display text-lg italic text-palm-700 md:pr-28">Dear FirstStay,</p>
              <div className="mt-4 min-h-[13rem] md:min-h-[14rem] md:pr-28" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.figure key={i} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                    <blockquote className="font-display text-[clamp(1.5rem,1.15rem+1.4vw,2.4rem)] font-medium leading-[1.18] text-velvet">{r.quote}</blockquote>
                    <figcaption className="mt-7 font-display text-xl italic text-velvet">
                      — {r.name}<span className="mt-1 block font-sans text-[0.9rem] not-italic text-leather">{r.date} · {home?.name}</span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={i}
                aria-hidden
                initial={reduce ? false : { opacity: 0, rotate: 14, y: -20 }}
                animate={{ opacity: 1, rotate: 6, y: 0 }}
                exit={{ opacity: 0, rotate: 10 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -top-2 right-0 w-[min(34%,190px)] bg-ivory p-2.5 pb-9 shadow-[0_20px_40px_-18px_rgba(66,18,30,.5)]"
              >
                <div className="relative aspect-square overflow-hidden bg-timeless-300">
                  <Image src={home?.photos[0].src ?? "/photos/burj-royale-2br/01.jpg"} alt="" fill sizes="190px" className="object-cover" />
                </div>
                <p className="absolute inset-x-0 bottom-2 text-center font-display text-sm italic text-leather">{home?.building.split(",")[0]}</p>
                <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-[3deg] bg-timeless-300/80" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex items-center gap-6">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="flex size-12 items-center justify-center rounded-full border border-line-strong text-velvet transition-colors hover:bg-velvet hover:text-timeless">
              <ChevronLeft />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next review" className="flex size-12 items-center justify-center rounded-full border border-line-strong text-velvet transition-colors hover:bg-velvet hover:text-timeless">
              <ChevronRight />
            </button>
            <span className="text-sm tracking-[0.2em] text-leather">0{i + 1} / 0{reviews.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const strip = [
  "burj-royale-2br/02", "grand-bleu-elie-saab-2br/02", "creek-rise-1br/03", "burj-royale-1br/01",
  "grand-bleu-elie-saab-2br/04", "creek-rise-1br/04", "burj-royale-2br/03", "burj-royale-1br/05",
];

/** A strip of film running across the page, with a paper tag pinned on it. */
function FilmStrip() {
  const frames = (hidden: boolean) => (
    <div className="flex shrink-0 gap-3 pr-3" aria-hidden={hidden}>
      {strip.map((p) => (
        <div key={p} className="relative h-[120px] w-[180px] shrink-0 overflow-hidden bg-velvet-700 md:h-[150px] md:w-[220px]">
          <Image src={`/photos/${p}.jpg`} alt="" fill sizes="220px" className="object-cover sepia-[.15]" />
        </div>
      ))}
    </div>
  );
  return (
    <div className="relative">
      <div className="marquee relative -mx-[3%] w-[106%] -rotate-[1.2deg] overflow-hidden bg-velvet py-[26px] shadow-[0_20px_40px_-24px_rgba(66,18,30,.6)]">
        <div aria-hidden className="sprockets absolute inset-x-0 top-[8px]" />
        <div aria-hidden className="sprockets absolute inset-x-0 bottom-[8px]" />
        <div className="marquee-track flex w-max [animation-duration:70s]">
          {frames(true)}
          {frames(true)}
        </div>
      </div>
      {/* Paper tag */}
      <div className="container-x pointer-events-none absolute inset-x-0 -bottom-6">
        <p className="ml-auto w-fit rotate-[4deg] border border-velvet/40 bg-ivory px-5 py-2 font-display text-lg italic text-velvet shadow-[0_10px_20px_-12px_rgba(66,18,30,.5)] md:mr-[10%]">
          {"{"} guest moments {"}"}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */

const ownerFacts = [
  { big: "20%", label: "Full management fee: pricing, guests, cleaning, maintenance and payouts." },
  { big: "5", label: "Channels: Airbnb, Booking.com, Expedia, Vrbo and Tripadvisor, plus direct." },
  { big: "24/7", label: "Guest care, so your neighbours and your home are looked after." },
];

export function Owners() {
  return (
    <section id="owners" aria-labelledby="owners-title" className="scroll-mt-24">
      {/* Colour-block spread: cream page of text, green page with the photograph in a scalloped frame */}
      <div className="grid lg:min-h-svh lg:grid-cols-2">
        <div className="relative flex flex-col justify-center bg-timeless-200 px-5 py-20 md:px-10 lg:py-24 lg:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] lg:pr-16">
          <Image src="/brand/monogram.png" alt="" width={40} height={60} aria-hidden className="absolute right-6 top-6 h-12 w-auto opacity-80" />
          <SectionHead n={8} label="For property owners" />
          <SplitLines id="owners-title" className="t-h2 mt-6" lines={["Own a home in Dubai?", <span key="b" className="italic-accent">Let us look after it.</span>]} />
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-lg text-[1.05rem] leading-relaxed">
              We manage short-stay homes the way we run our own: <em className="font-display text-[1.15em]">properly furnished</em>, <em className="font-display text-[1.15em]">carefully priced</em> and <em className="font-display text-[1.15em]">kept spotless</em>. In our experience, short lets can earn 20–40% more than a 12-month tenancy.
            </p>
          </Reveal>
          <dl className="mt-10 grid border-t border-line sm:grid-cols-3">
            {ownerFacts.map((f, i) => (
              <Reveal key={f.big} delay={0.08 * i} className="border-b border-line py-6 sm:border-b-0 sm:pr-6">
                <dt className="font-display text-5xl font-medium text-palm-700">{f.big}</dt>
                <dd className="mt-3 text-[0.95rem]">{f.label}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-7">
            <a href={whatsappWith("Hello FirstStay, I'd like to talk about managing my property.")} target="_blank" rel="noopener" className="btn btn-palm">
              <span>Talk to our team</span>
            </a>
            <a href={`mailto:${site.email}?subject=${encodeURIComponent("Property management enquiry")}`} className="paren-link">
              or email us
            </a>
          </Reveal>
        </div>

        <div className="relative flex items-center justify-center overflow-hidden bg-palm-700 px-8 py-20">
          <Image src="/brand/monogram-light.png" alt="" width={40} height={60} aria-hidden className="absolute right-6 top-6 h-12 w-auto opacity-80" />
          <div className="relative w-[min(78%,400px)] bg-velvet px-[9%] py-[10%] shadow-[0_40px_70px_-40px_rgba(20,6,10,.7)]">
            <Unmask>
              <div className="relative">
                <svg aria-hidden viewBox="0 0 300 380" className="pointer-events-none absolute inset-[-4%] z-10 size-[108%] overflow-visible text-timeless/60" fill="none">
                  <path d="M150 12C190 12 205 40 240 40C275 40 290 70 290 105C290 140 270 160 270 190C270 220 290 240 290 275C290 310 275 340 240 340C205 340 190 368 150 368C110 368 95 340 60 340C25 340 10 310 10 275C10 240 30 220 30 190C30 160 10 140 10 105C10 70 25 40 60 40C95 40 110 12 150 12Z" stroke="currentColor" strokeWidth="1" />
                </svg>
                <div className="scallop relative aspect-[300/380]">
                  <Parallax amount={24} className="absolute inset-0">
                    <Image src="/photos/grand-bleu-elie-saab-2br/03.jpg" alt="Sea-view terrace kitchen at Grand Bleu, Dubai Harbour" fill sizes="(min-width:1024px) 26vw, 70vw" className="object-cover" />
                  </Parallax>
                </div>
              </div>
            </Unmask>
            <p className="mt-6 text-center font-display text-lg italic text-timeless/85">Grand Bleu, Dubai Harbour</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y scroll-mt-24 bg-ivory">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead n={9} label="Good to know" />
          <SplitLines id="faq-title" className="t-h2 mt-6" lines={["Questions,", <span key="b" className="italic-accent">answered.</span>]} />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xs">Something else? <a className="link" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp us</a> and we&rsquo;ll reply quickly.</p>
          </Reveal>
        </div>
        <div className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(1.3rem,1.15rem+0.6vw,1.75rem)] font-medium leading-snug text-velvet"
                  >
                    {f.q}
                    <span aria-hidden className={`flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-all duration-500 ${isOpen ? "rotate-45 bg-velvet text-timeless" : ""}`}>
                      <Plus />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-14">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/** Invitation band (from Tinholt): full-bleed photo, the 24/7 promise. */
export function Invitation() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark relative scroll-mt-24 overflow-hidden text-timeless">
      <Parallax amount={80} className="absolute inset-0">
        <Image src="/photos/burj-royale-2br/04.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,12,18,.08)_0%,rgba(40,12,18,.58)_45%,rgba(40,12,18,.72)_100%)] md:bg-[linear-gradient(90deg,rgba(40,12,18,.78)_0%,rgba(40,12,18,.55)_38%,rgba(40,12,18,0)_72%)]" />
      <div className="container-x relative flex min-h-[92svh] flex-col justify-end py-20 md:py-28">
        <SectionHead n={10} label="Day or night" light />
        <SplitLines id="contact-title" className="t-h1 mt-6 max-w-4xl text-timeless" lines={["Landing late?", <span key="b" className="italic-accent">We&rsquo;re up.</span>]} />
        <Reveal delay={0.2}>
          <p className="t-body-lg mt-7 max-w-xl text-timeless/90">
            Our team in Business Bay is on call around the clock: directions from the airport, an early check-in, or somewhere good for dinner tonight.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-light"><span>WhatsApp us</span></a>
          <a href={site.phone.href} className="btn btn-palm"><span>Call {site.phone.display}</span></a>
          <a href={`mailto:${site.email}`} className="link self-center text-timeless">Email us <ArrowUpRight /></a>
        </Reveal>
      </div>
    </section>
  );
}
