"use client";

import { motion, useReducedMotion } from "motion/react";
import { StaySlip } from "./stay-slip";
import { KeyReveal } from "../illustration";
import { OvalPattern } from "../brand";
import { SectionHead } from "../section-head";
import { Reveal, SplitLines } from "../motion";

const steps = [
  { title: "Choose your dates", body: "Pick a home and dates here. Live prices and secure payment on the next step." },
  { title: "Receive your key", body: "Check-in details, directions and our neighbourhood guide arrive before you land." },
  { title: "Settle in", body: "Our team in Business Bay is on call day and night for anything you need." },
];

/** N° 07: the booking moment. The key illustration animates; booking controls sit right beside it. */
export function BookCta() {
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

          <Reveal delay={0.2} className="mt-10"><StaySlip stacked /></Reveal>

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

