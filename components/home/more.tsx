"use client";

import Image from "next/image";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { averageRating, homes, reviews } from "@/lib/homes";
import { faqs } from "@/lib/faq";
import { site, whatsappWith } from "@/lib/site";
import { SectionHead } from "../section-head";
import { Agreement, GuestBook } from "../ds";
import { Parallax, Reveal, SplitLines } from "../motion";
import { ArrowUpRight, Plus } from "../icons";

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
  const [left, right] = reviews.map((r) => ({ ...r, home: homes.find((h) => h.slug === r.home)?.name ?? "" }));
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-24 pb-[5.5rem] md:pb-[8.5rem]">
      <FilmStrip />
      <div className="container-x mt-20 md:mt-28">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div>
            <SectionHead label="Guests say" />
            <SplitLines id="reviews-title" className="t-h2 mt-6" lines={["Signed", <span key="b" className="italic-accent">in the guest book.</span>]} />
          </div>
          <Reveal className="flex items-end gap-4">
            <CountUp to={averageRating} decimals={1} className="font-display text-[clamp(4.5rem,3rem+5vw,7.5rem)] font-medium leading-[0.8] text-velvet" />
            <span className="pb-1 text-[0.95rem]">average guest rating out of 10,<br />from our booking platform</span>
          </Reveal>
        </div>
        <Reveal className="mt-12"><GuestBook left={left} right={right} /></Reveal>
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
          {"{"} inside the homes {"}"}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */

export function Owners() {
  return (
    <section id="owners" aria-labelledby="owners-title" className="section-y scroll-mt-24 bg-timeless-200">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead label="For property owners" />
          <SplitLines id="owners-title" className="t-h2 mt-6" lines={["Own a home in Dubai?", <span key="b" className="italic-accent">Leave us a key.</span>]} />
          <Reveal delay={0.1}>
            <p className="t-body-lg mt-7 max-w-lg">
              We manage short-stay homes the way we run our own: properly furnished, carefully priced and kept spotless. In our experience, short lets can earn 20&ndash;40% more than a 12-month tenancy.
            </p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7 lg:pl-8">
          <Agreement
            title="We look after it all"
            intro="Everything below is covered by one fee."
            terms={[["Our fee", "20%"], ["Pricing and guest messages", "included"], ["Cleaning and maintenance", "included"], ["Dubai registration", "included"], ["Listed on", "five sites, plus direct"], ["Guest care", "24/7"]]}
            action={
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pr-20">
                <a href={whatsappWith("Hello FirstStay, I'd like to talk about managing my property.")} target="_blank" rel="noopener" className="btn btn-palm"><span>Talk to our team</span></a>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent("Property management enquiry")}`} className="inline-flex min-h-11 items-center"><span className="paren-link">or email us</span></a>
              </div>
            }
          />
        </Reveal>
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
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center self-center"><span className="link text-timeless">Email us <ArrowUpRight /></span></a>
        </Reveal>
      </div>
    </section>
  );
}
