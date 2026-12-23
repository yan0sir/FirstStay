"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { addDays, nightsBetween, todayISO } from "@/lib/dates";
import { listingUrl, searchUrl } from "@/lib/booking";
import type { Home } from "@/lib/homes";
import { Monogram } from "../brand";
import { ChevronDown } from "../icons";

const cell = "ds-field cursor-pointer appearance-none";

/** The reservation slip: home, dates and guests on the paper, the booking button on the stub. */
export function BookingSlip({ homes, defaultHome = "" }: { homes: Home[]; defaultHome?: string }) {
  const id = useId();
  const [slug, setSlug] = useState(defaultHome);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [guests, setGuests] = useState(2);
  const [today, setToday] = useState("");
  const [error, setError] = useState("");
  useEffect(() => setToday(todayISO()), []);
  const home = homes.find((h) => h.slug === slug);
  const most = home?.guests ?? Math.max(...homes.map((h) => h.guests));
  const nights = from && to ? nightsBetween(from, to) : 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!from || !to) return setError("Choose the day you arrive and the day you leave.");
    if (nights < 1) return setError("The day you leave has to be after the day you arrive.");
    const stay = { checkIn: from, checkOut: to, guests: Math.min(guests, most) };
    window.location.href = home ? listingUrl(home.hostawayId, stay) : searchUrl(stay);
  };
  const label = "font-display text-xl italic text-velvet";
  return (
    <form noValidate onSubmit={submit} className="group flex flex-col drop-shadow-[0_20px_24px_rgba(66,18,30,.18)] lg:flex-row">
      <div className="notch min-w-0 flex-1 bg-ivory px-8 py-10 [--color-timeless:var(--color-ivory)] [--n:14px]! md:px-11">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-[1.5fr_1.1fr_1.1fr_.8fr]">
          <div><label htmlFor={`${id}h`} className={label}>Home</label>
            <span className="relative block"><select id={`${id}h`} className={cell} value={slug} onChange={(e) => setSlug(e.target.value)}><option value="">Any of the four</option>{homes.map((h) => <option key={h.slug} value={h.slug}>{h.name}</option>)}</select><ChevronDown className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-velvet" /></span></div>
          <div><label htmlFor={`${id}a`} className={label}>Arrive</label>
            <input id={`${id}a`} type="date" className={cell} min={today || undefined} value={from} aria-invalid={!!error && !from} aria-describedby={error ? `${id}e` : undefined} onChange={(e) => { setFrom(e.target.value); setError(""); }} /></div>
          <div><label htmlFor={`${id}l`} className={label}>Leave</label>
            <input id={`${id}l`} type="date" className={cell} min={from ? addDays(from, 1) : today || undefined} value={to} aria-invalid={!!error && (!to || nights < 1)} aria-describedby={error ? `${id}e` : undefined} onChange={(e) => { setTo(e.target.value); setError(""); }} /></div>
          <div><label htmlFor={`${id}g`} className={label}>Guests</label>
            <span className="relative block"><select id={`${id}g`} className={`${cell} lining`} value={Math.min(guests, most)} onChange={(e) => setGuests(+e.target.value)}>{Array.from({ length: most }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select><ChevronDown className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-velvet" /></span></div>
        </div>
        <p id={`${id}e`} role="alert" className={`text-[0.95rem] font-medium text-velvet ${error ? "mt-5" : ""}`}>{error}</p>
      </div>
      <button type="submit" className="notch relative flex min-h-[92px] items-center justify-center gap-5 bg-velvet px-8 text-timeless transition-transform duration-700 ease-[var(--ease-soft)] [--n:14px]! hover:bg-velvet-700 focus-visible:underline focus-visible:underline-offset-4 lg:w-[190px] lg:origin-bottom-left lg:flex-col lg:gap-4 lg:hover:translate-x-2 lg:hover:rotate-2">
        <span aria-hidden className="absolute inset-x-5 top-0 border-t-2 border-dotted border-timeless/60 lg:inset-x-auto lg:inset-y-5 lg:left-0 lg:border-l-2 lg:border-t-0" />
        <Monogram tone="light" className="h-12 w-auto lg:h-14" />
        <span className="text-center font-display text-[1.45rem] font-medium leading-tight">{nights > 0 ? `Book ${nights} ${nights === 1 ? "night" : "nights"}` : "See live prices"}</span>
      </button>
    </form>
  );
}
