"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Home } from "@/lib/homes";

/** The lobby tariff board: every home and its price on one panel, with a picture of the row you are on. */
export function TariffBoard({ homes, title }: { homes: Home[]; title: string }) {
  const [on, setOn] = useState(0);
  return (
    <div className="on-dark relative bg-palm-700 text-timeless lg:mb-10 lg:grid lg:grid-cols-[1.7fr_1fr]">
      <div className="px-7 py-12 md:px-14 md:py-16">
        <h3 className="t-h2 text-timeless!">{title}</h3>
        <ul className="lining mt-9 border-t border-timeless/45">
          {homes.map((h, i) => (
            <li key={h.slug} className="border-b border-timeless/30">
              <Link href={`/stays/${h.slug}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className="flex min-h-[84px] items-center gap-4 py-3">
                <span className="relative size-[62px] shrink-0 overflow-hidden lg:hidden"><Image src={h.photos[0].src} alt="" fill sizes="62px" className="object-cover" /></span>
                <span>
                  <span className={`block font-display text-[1.3rem] font-medium leading-tight sm:text-[1.45rem] md:text-[1.75rem] ${i === on ? "lg:italic" : ""}`}>{h.name}</span>
                  <span className="text-[0.95rem]">{h.neighbourhood}<span className="max-sm:hidden">, {h.guests} guests</span></span>
                </span>
                <span aria-hidden className="leader mb-0! self-center! max-sm:hidden" />
                <span className="ml-auto shrink-0 text-right"><span className="text-[0.85rem]">from AED</span> <span className="block font-display text-[1.75rem] font-medium leading-none">{h.fromAed.toLocaleString("en-AE")}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[0.95rem]">Lowest price for a night. Live prices and secure payment on the next step.</p>
      </div>
      {/* The photograph hangs past the foot of the board */}
      <div className="relative hidden lg:block">
        <div className="absolute -bottom-10 left-0 right-12 top-14 rotate-2 bg-ivory p-3 shadow-[0_28px_44px_-20px_rgba(30,10,14,.7)]">
          <div className="relative size-full overflow-hidden">
            {homes.map((h, i) => <Image key={h.slug} src={h.photos[0].src} alt={i === on ? h.photos[0].alt : ""} fill sizes="32vw" className={`object-cover transition-opacity duration-700 ${i === on ? "opacity-100" : "opacity-0"}`} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
