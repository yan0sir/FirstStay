"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "../icons";

const btn = "flex size-11 items-center justify-center border border-line-strong text-velvet transition-colors duration-300 hover:bg-velvet hover:text-timeless disabled:pointer-events-none disabled:opacity-35";

/** A clothes rail for cards: they hang from one line and slide sideways by touch, trackpad, keyboard or button. */
export function Rail({ label, children, item = "w-[min(74vw,300px)]" }: { label: string; children: ReactNode; item?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const read = () => {
    const e = ref.current;
    if (e) setEdge({ start: e.scrollLeft < 8, end: e.scrollLeft + e.clientWidth > e.scrollWidth - 8 });
  };
  const go = (d: number) => {
    const e = ref.current;
    const first = e?.firstElementChild as HTMLElement | null;
    if (!e || !first) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    e.scrollBy({ left: d * (first.offsetWidth + 36), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div role="group" aria-label={label} className="relative">
      <span aria-hidden className="absolute inset-x-0 top-2 h-[5px] border-y border-velvet" />
      <ul ref={(e) => { ref.current = e; if (e) requestAnimationFrame(read); }} onScroll={read} className="no-scrollbar -mx-5 flex snap-x snap-proximity scroll-px-5 gap-9 overflow-x-auto px-5 pb-14 pt-2.5">
        {Children.map(children, (c) => <li className={`shrink-0 snap-start ${item}`}>{c}</li>)}
      </ul>
      <div className={`flex gap-3 ${edge.start && edge.end ? "hidden" : ""}`}>
        <button type="button" className={btn} aria-label="Previous" disabled={edge.start} onClick={() => go(-1)}><ChevronLeft /></button>
        <button type="button" className={btn} aria-label="Next" disabled={edge.end} onClick={() => go(1)}><ChevronRight /></button>
      </div>
    </div>
  );
}
