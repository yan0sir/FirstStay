"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { useBooking, useStaySummary, GuestStepper } from "../booking/booking";
import { Illustration, KeyReveal } from "../illustration";
import { OvalPattern } from "../brand";
import { SectionHead } from "../section-head";
import { Parallax, Reveal, ScrollWord, SplitLines, Unmask } from "../motion";
import { BrandIcon, Calendar } from "../icons";

const statement =
  "We look after four homes in Dubai the way we would want to be looked after: fresh hotel linen, a stocked kitchen, fast Wi-Fi and someone on call at any hour.";

/**
 * The welcome, laid out like a hotel brochure: a centred note, then a large photograph with a
 * braced label, a giant pale word with a small photo set into it, and a hand-drawn arrow that
 * leads from a line of italic to a postage stamp.
 */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = statement.split(" ");
  return (
    <section aria-label="Welcome to FirstStay" className="section-y relative overflow-x-clip">
      <div className="container-x">
        {/* Centred note */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <SectionHead n={1} label="A key to serenity" />
          <p ref={ref} className="t-lead mt-8 text-[clamp(1.5rem,1.1rem+1.5vw,2.4rem)] leading-[1.2]">
            {words.map((w, i) => (
              <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </ScrollWord>
            ))}
          </p>
          <Reveal className="mt-7">
            <p className="font-display text-xl italic text-palm-700">— The FirstStay team, Business Bay</p>
          </Reveal>
        </div>

        {/* Photograph + giant word */}
        <div className="mt-20 grid items-center gap-14 md:mt-28 lg:grid-cols-2 lg:gap-10">
          <Unmask className="relative aspect-[4/5] overflow-hidden bg-timeless-300 lg:mr-6">
            <Parallax amount={40} className="absolute inset-0">
              <Image src="/photos/creek-rise-1br/02.jpg" alt="Living room at Creek Rise, Dubai Creek Harbour" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </Parallax>
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(40,12,18,.38),rgba(40,12,18,.08)_70%)]" />
            <p aria-hidden className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[clamp(2.2rem,1.6rem+2vw,3.4rem)] italic text-timeless [text-shadow:0_2px_24px_rgba(40,12,18,.45)]">
              {"{"}&nbsp;&nbsp;at home&nbsp;&nbsp;{"}"}
            </p>
          </Unmask>

          <div className="relative flex flex-col items-center text-center">
            <div className="relative">
              <p aria-hidden className="select-none font-display text-[clamp(6rem,3rem+10vw,12.5rem)] font-medium italic leading-[0.86] tracking-[-0.04em] text-palm/35">
                city
                <span className="block pl-[0.6em]">calm</span>
              </p>
              <motion.div
                initial={reduce ? false : { opacity: 0, rotate: -8, y: 30 }}
                whileInView={{ opacity: 1, rotate: 3, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-[46%] top-[34%] w-[30%] shadow-[0_24px_40px_-20px_rgba(66,18,30,.5)]"
              >
                <div className="relative aspect-square overflow-hidden border-[5px] border-ivory">
                  <Image src="/photos/burj-royale-2br/05.jpg" alt="" fill sizes="200px" className="object-cover" />
                </div>
              </motion.div>
            </div>
            <Reveal delay={0.1}>
              <p className="mt-10 max-w-md text-[1.05rem] leading-relaxed">
                A handful of homes above the busiest city in the Gulf, where the noise stays outside and the view comes in. Hotel linen, your own kitchen, and nobody knocking at eight.
              </p>
            </Reveal>
            <Illustration name="peony" drift={16} className="pointer-events-none absolute -right-4 -top-16 hidden w-[130px] xl:block" />
          </div>
        </div>

        {/* Hand-drawn arrow from a note to a stamp */}
        <div className="relative mt-24 grid items-center gap-10 md:mt-32 md:grid-cols-[1fr_auto_1fr]">
          <Reveal>
            <p className="font-display text-[clamp(1.8rem,1.3rem+1.6vw,2.8rem)] italic leading-[1.05] text-velvet">
              your key is ready<br />before you land,
            </p>
          </Reveal>
          <div className="relative mx-auto w-[min(60vw,230px)]">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30, rotate: 6 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="drop-shadow-[0_18px_24px_rgba(66,18,30,.25)]"
            >
              <div className="stamp bg-ivory">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image src="/photos/burj-royale-1br/04.jpg" alt="Bedroom at Burj Royale, Downtown Dubai" fill sizes="230px" className="object-cover" />
                </div>
              </div>
            </motion.div>
          </div>
          <Reveal delay={0.3} className="md:text-right">
            <p className="font-display text-[clamp(1.8rem,1.3rem+1.6vw,2.8rem)] italic leading-[1.05] text-velvet">
              and someone is<br />on call at any hour.
            </p>
            <a href="#homes" className="paren-link mt-6">meet the homes</a>
          </Reveal>
          {/* The arrow: draws itself from the first line towards the stamp */}
          <svg aria-hidden viewBox="0 0 420 170" className="pointer-events-none absolute left-[6%] top-[62%] hidden w-[34%] overflow-visible text-velvet md:block" fill="none">
            <motion.path
              d="M8 6C30 120 140 168 250 140C320 122 360 96 404 62"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            />
            <motion.path
              d="M380 58L406 60L396 84"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.3, delay: 1.5 }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

const facilities = [
  { icon: "wifi", title: "Fast fibre Wi-Fi", body: "Up to 500 Mbps, for calls, streaming and everyone at once." },
  { icon: "bed", title: "Hotel-grade linen", body: "Crisp sheets, hypoallergenic duvets, fresh towels for every stay." },
  { icon: "key-card", title: "Check in at any hour", body: "Your key and directions arrive before you land." },
  { icon: "housekeeping", title: "Spotless, every time", body: "Professionally cleaned and checked by our team before you arrive." },
  { icon: "dining", title: "Fully equipped kitchens", body: "Cook a proper dinner, or make coffee on the balcony at sunrise." },
  { icon: "tv", title: "Smart TVs", body: "Large screens with your streaming apps ready to sign in." },
  { icon: "pool", title: "Pools & gyms", body: "In every building, some with Burj Khalifa views." },
  { icon: "bathroom", title: "Thoughtful touches", body: "Complimentary toiletries and fresh towels, set out for your arrival." },
];

/** N° 04: what every stay includes. Sticky title + armchair illustration, list of facilities. */
export function Facilities() {
  const booking = useBooking();
  return (
    <section id="ready" aria-labelledby="ready-title" className="section-y scroll-mt-24">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <div className="flex items-start justify-between gap-6">
              <div>
                <SectionHead n={4} label="How we host" />
                <SplitLines id="ready-title" className="t-h2 mt-8" lines={["Everything's ready,", <span key="b" className="italic-accent">before you are.</span>]} />
              </div>
              <Illustration name="armchair" drift={12} className="hidden w-[110px] shrink-0 lg:block xl:w-[140px]" />
            </div>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm">The comforts of a good hotel, the space and privacy of your own home, in every one of our apartments.</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <button type="button" onClick={() => booking.open()} className="btn btn-outline"><span>Check availability</span></button>
            </Reveal>
          </div>
        </div>
        <ul className="border-t border-line lg:col-span-6 lg:col-start-7">
          {facilities.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 4) * 0.05} y={16} className="group grid grid-cols-[3.5rem_1fr] items-start gap-5 border-b border-line py-7 transition-colors duration-500 hover:bg-ivory md:grid-cols-[4.5rem_1fr_auto] md:px-4">
              <BrandIcon name={f.icon} className="size-9 text-palm-700 transition-[color,transform] duration-500 group-hover:-translate-y-0.5 group-hover:text-velvet" />
              <div>
                <h3 className="font-display text-[1.65rem] font-medium leading-tight">{f.title}</h3>
                <p className="mt-1.5 text-[0.98rem]">{f.body}</p>
              </div>
              <span aria-hidden className="hidden pt-2 font-display text-sm italic text-palm-700 md:block">0{i + 1}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  { title: "Choose your dates", body: "Pick a home and dates here. Live prices and secure payment on the next step." },
  { title: "Receive your key", body: "Check-in details, directions and our neighbourhood guide arrive before you land." },
  { title: "Settle in", body: "Our team in Business Bay is on call day and night for anything you need." },
];

/** N° 07: the booking moment. The key illustration animates; booking controls sit right beside it. */
export function BookCta() {
  const b = useBooking();
  const { dates, nights } = useStaySummary();
  const reduce = useReducedMotion();
  return (
    <section id="book" data-booking-zone aria-labelledby="book-title" className="section-y relative scroll-mt-24 overflow-hidden bg-ivory">
      <OvalPattern className="text-velvet" opacity={0.035} />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <KeyReveal className="mx-auto w-full max-w-[520px]" />
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <SectionHead n={7} label="Book direct" />
          <SplitLines id="book-title" className="t-h1 mt-8" lines={["Your key", <span key="b" className="italic-accent">is waiting.</span>]} />
          <Reveal delay={0.1}>
            <p className="t-body-lg mt-6 max-w-md">Book directly with the team that hosts you, and we&rsquo;ll have everything ready when you arrive.</p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 border border-line-strong bg-timeless/60 backdrop-blur-sm">
            <div className="grid sm:grid-cols-[1fr_auto]">
              <button type="button" onClick={() => b.open()} className="flex items-center gap-4 border-b border-line-strong px-5 py-4 text-left transition-colors hover:bg-timeless sm:border-b-0 sm:border-r">
                <Calendar className="size-5 shrink-0 text-palm-700" />
                <span className="flex flex-col">
                  <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-leather">Dates</span>
                  <span className="text-velvet">{dates || "Add your dates"}{nights > 0 ? ` · ${nights} nights` : ""}</span>
                </span>
              </button>
              <div className="flex items-center justify-between gap-4 px-5 py-3">
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-leather sm:hidden">Guests</span>
                <GuestStepper size="sm" />
              </div>
            </div>
            <button type="button" onClick={() => (b.checkIn && b.checkOut ? b.go() : b.open())} className="btn btn-primary w-full">
              <span>{b.checkIn && b.checkOut ? "Check availability" : "Find your dates"}</span>
            </button>
          </Reveal>

          <ol className="mt-12 grid gap-8 sm:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={0.1 * i}>
                <motion.span
                  className="block h-px origin-left bg-velvet"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
                <p className="mt-4 font-display text-sm italic text-palm-700">Step 0{i + 1}</p>
                <h3 className="mt-1 font-display text-2xl font-medium">{s.title}</h3>
                <p className="mt-2 text-[0.95rem]">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

