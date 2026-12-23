"use client";

import { homes } from "@/lib/homes";
import { GuestStepper, useBooking, useStaySummary } from "../booking/booking";
import { Monogram } from "../brand";

/**
 * The reservation slip, wired to the site's booking dialog and calendar: home and dates open the dialog,
 * the velvet stub books. `stacked` puts the stub underneath, for narrow columns.
 */
export function StaySlip({ stacked = false }: { stacked?: boolean }) {
  const b = useBooking();
  const { dates, nights } = useStaySummary();
  const home = homes.find((h) => h.slug === b.home);
  const ready = Boolean(b.checkIn && b.checkOut);
  const cell = "flex min-h-[84px] min-w-0 flex-col justify-center gap-0.5 px-7 text-left transition-colors duration-300 hover:bg-timeless-200/70";
  const label = "font-display text-[1.15rem] italic leading-tight text-palm-700";
  const rule = stacked ? "border-line-strong" : "border-line";

  return (
    <div role="search" aria-label="Check availability" className={`flex flex-col drop-shadow-[0_18px_22px_rgba(66,18,30,.22)] ${stacked ? "" : "lg:flex-row"}`}>
      <div className={`notch grid min-w-0 flex-1 bg-ivory px-2 [--n:14px]! ${stacked ? "py-2 sm:grid-cols-2" : "grid-cols-[1.1fr_1.3fr_auto]"}`}>
        <button type="button" onClick={() => b.open()} className={`${cell} ${stacked ? `border-b sm:border-r ${rule}` : ""}`}>
          <span className={label}>Home</span>
          <span className="w-full truncate text-velvet">{home ? home.name : "Any of the four"}</span>
        </button>
        <button type="button" onClick={() => b.open()} className={`${cell} ${stacked ? "border-b" : "border-l"} ${rule}`}>
          <span className={label}>Dates</span>
          <span className="w-full truncate text-velvet">{dates || "Choose your dates"}</span>
        </button>
        <div className={`flex min-h-[84px] items-center px-7 ${stacked ? "justify-between sm:col-span-2" : `border-l ${rule}`}`}>
          {stacked && <span className={label}>Guests</span>}
          <GuestStepper size={stacked ? "md" : "sm"} />
        </div>
      </div>
      <button
        type="button"
        onClick={() => (ready ? b.go() : b.open())}
        className={`notch relative flex min-h-[84px] items-center justify-center gap-4 bg-velvet px-9 text-timeless transition-[transform,background-color] duration-700 ease-[var(--ease-soft)] [--n:14px]! hover:bg-velvet-700 focus-visible:underline focus-visible:underline-offset-4 ${stacked ? "origin-top-left hover:translate-y-1" : "origin-bottom-left lg:hover:translate-x-2 lg:hover:rotate-1"}`}
      >
        <span aria-hidden className={`absolute border-dotted border-timeless/60 ${stacked ? "inset-x-5 top-0 border-t-2" : "inset-x-5 top-0 border-t-2 lg:inset-x-auto lg:inset-y-4 lg:left-0 lg:border-l-2 lg:border-t-0"}`} />
        <Monogram tone="light" className="h-12 w-auto" />
        <span className="font-display text-[1.45rem] font-medium leading-tight">{ready ? `Book ${nights} ${nights === 1 ? "night" : "nights"}` : "Find your dates"}</span>
      </button>
    </div>
  );
}
