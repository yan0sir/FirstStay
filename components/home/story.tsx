"use client";

import { homes } from "@/lib/homes";
import { useBooking, useStaySummary } from "../booking/booking";
import { KeyCutter } from "../ds";
import { StaySlip } from "./stay-slip";
import { KeyReveal } from "../illustration";
import { OvalPattern } from "../brand";
import { SectionHead } from "../section-head";
import { Reveal, SplitLines } from "../motion";

/** The booking moment. Whatever the guest has chosen so far, anywhere on the page, is already cut into the key. */
export function BookCta() {
  const b = useBooking();
  const { dates, nights } = useStaySummary();
  const home = homes.find((h) => h.slug === b.home);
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
        </div>
      </div>
      <Reveal className="container-x relative mt-16 md:mt-20">
        <KeyCutter
          cuts={[!!home, nights > 0, !!home && nights > 0]}
          onStep={() => b.open()}
          steps={[["Pick a home", home?.name ?? "Four to choose from"], ["Choose dates", dates || "Check-in is from 3 pm"], ["Check guests", `${b.guests} ${b.guests === 1 ? "guest" : "guests"}, then live prices`]]}
        />
      </Reveal>
    </section>
  );
}

