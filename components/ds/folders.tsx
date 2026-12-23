"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Folder = { tab: string; photo: { src: string; alt: string }; content: ReactNode };
const paper = ["bg-velvet text-timeless on-dark", "bg-palm-700 text-timeless on-dark", "bg-timeless-300 text-leather", "bg-ivory text-leather"];

/** Reservation folders: pull a tab and that folder comes to the front in its own colour. */
export function Folders({ label, folders }: { label: string; folders: Folder[] }) {
  const id = useId();
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = folders.length;
  const key = (e: KeyboardEvent) => {
    const to = { ArrowRight: (on + 1) % n, ArrowLeft: (on + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setOn(to);
    tabs.current[to]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={key} className="flex items-end gap-1 md:gap-2 md:px-6">
        {folders.map((f, i) => (
          <button key={f.tab} ref={(e) => { tabs.current[i] = e; }} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p`} aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}
            className={`min-w-0 flex-1 px-2 font-display text-[1.05rem] font-medium leading-[1.05] transition-[padding] duration-500 ease-[var(--ease-soft)] [clip-path:polygon(14px_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%,0_14px)] focus-visible:underline focus-visible:underline-offset-4 md:px-6 md:text-[1.35rem] ${paper[i % 4]} ${i === on ? "pb-6 pt-5" : "pb-3 pt-3 hover:pb-5"}`}>
            {f.tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${on}`} className={`grid gap-8 p-5 transition-colors duration-500 md:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14 ${paper[on % 4]}`}>
        <div className="relative min-h-[260px] overflow-hidden bg-timeless-300 md:min-h-[460px]">
          <Image key={folders[on].photo.src} src={folders[on].photo.src} alt={folders[on].photo.alt} fill sizes="(min-width:1024px) 55vw, 90vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center pb-4 lg:pr-8">{folders[on].content}</div>
      </div>
    </div>
  );
}
