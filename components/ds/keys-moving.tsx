"use client";

import Image from "next/image";
import Link from "next/link";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Home } from "@/lib/homes";
import { ArrowRight } from "../icons";
import { HomeKey, LogoKey, SHAFT_RUN } from "./keys";
import { ONE_TOP, S, SHAFT } from "./logo-paths";

/** A front door. Turn the key and it swings open on the home. `invite` opens it once when it scrolls into view, unless the guest got there first. */
export function FrontDoor({ home, tone = "velvet", defaultOpen = false, invite = false, photo = home.photos[0] }: { home: Home; tone?: "velvet" | "palm"; defaultOpen?: boolean; invite?: boolean; photo?: Home["photos"][number] }) {
  const [open, setOpen] = useState(defaultOpen);
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!invite || !seen) return;
    const t = setTimeout(() => { if (!touched.current) setOpen(true); }, 700);
    return () => clearTimeout(t);
  }, [invite, seen]);
  const panel = "absolute inset-x-[13%] border border-timeless/55 outline outline-1 outline-offset-[-5px] outline-timeless/35";
  return (
    <div ref={ref}>
      <div className="relative aspect-[3/4.400] border-[10px] border-b-0 border-ivory bg-timeless-300 shadow-[0_18px_30px_-18px_rgba(66,18,30,.6)] overflow-hidden [perspective:1300px]">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
        <button
          type="button"
          aria-expanded={open}
          onClick={() => { touched.current = true; setOpen(!open); }}
          className={`absolute inset-0 origin-left cursor-pointer text-timeless transition-transform duration-[1300ms] ease-[cubic-bezier(.6,0,.2,1)] motion-reduce:duration-0 ${tone === "velvet" ? "bg-velvet" : "bg-palm-700"} ${open ? "delay-300 [transform:rotateY(68deg)]" : ""}`}
        >
          <span className="sr-only">{open ? "Close" : "Open"} the door to {home.name}</span>
          <span aria-hidden className={`${panel} bottom-[54%] top-[6%]`} />
          <span aria-hidden className={`${panel} bottom-[6%] top-[70%]`} />
          <span aria-hidden className="absolute left-[13%] right-[34%] top-[48.500%] text-balance text-left font-display text-[1.550rem] font-medium leading-[1.050]">{home.name}</span>
          {/* Lock plate and the key in it */}
          <span aria-hidden className="absolute right-[7%] top-[47%] flex h-[104px] w-[56px] items-center justify-center rounded-full border border-timeless/70 bg-ivory shadow-[inset_0_0_0_4px_var(--color-ivory),inset_0_0_0_5px_var(--color-velvet)]">
            <span className={`block transition-transform duration-500 ${open ? "rotate-90" : ""}`}><LogoKey tone="color" className="h-[78px] w-auto" /></span>
          </span>
        </button>
      </div>
      <div className="h-3 bg-velvet" aria-hidden />
      <div className="mt-4 flex min-h-11 items-center justify-between gap-4">
        <span className="font-display text-lg italic text-velvet">{open ? home.neighbourhood : "Turn the key"}</span>
        <Link href={`/stays/${home.slug}`} className={`inline-flex min-h-11 items-center transition-opacity duration-500 ${open ? "" : "invisible opacity-0"}`}><span className="link">Step inside <ArrowRight /></span></Link>
      </div>
    </div>
  );
}

const teeth = ["M0 0H30V30Q18 24 6 25V38H0Z", "M0 0H30V46Q22 38 12 40V32H0Z", "M0 0H30V58Q16 50 0 52Z"];
/**
 * Booking progress as a key being cut: every finished step cuts a tooth. Three steps, like the booking itself.
 * Pass `cuts` (which steps are done) to drive it from real booking details; the step text is then shown as given.
 */
export function KeyCutter({ steps, defaultDone = 0, cuts, onStep }: { steps: [string, string][]; defaultDone?: number; cuts?: boolean[]; onStep?: (i: number) => void }) {
  const [own, setOwn] = useState(defaultDone);
  const is = (i: number) => (cuts ? cuts[i] : i < own);
  const left = steps.filter((_, i) => !is(i)).length;
  const go = (i: number) => { if (!cuts) setOwn(is(i) ? i : i + 1); onStep?.(i); };
  return (
    <div>
      <div aria-hidden className="flex">
        <svg viewBox="0 0 80 54" className="h-[74px] w-auto shrink-0 md:h-[118px]"><g transform="translate(0 54) rotate(-90)"><path d={S} fill="var(--color-velvet)" /><path d={ONE_TOP + SHAFT} fill="var(--color-palm-700)" /></g></svg>
        <div className="relative -ml-px mr-3 flex-1">
          <span className="absolute inset-0 bg-palm-700" style={{ clipPath: SHAFT_RUN }} />
          <div className="absolute inset-x-0 top-[52%] grid grid-cols-3">
            {teeth.map((d, i) => (
              <svg key={d} viewBox="0 0 30 58" className={`ml-[18%] h-[52px] w-auto origin-top text-palm-700 transition-transform duration-700 ease-[cubic-bezier(.3,1.600,.5,1)] md:h-[84px] ${is(i) ? "" : "scale-y-0"}`} fill="currentColor"><path d={d} /></svg>
            ))}
          </div>
          <span className="absolute -right-2 top-1/2 size-4 -translate-y-1/2 rotate-45 bg-velvet md:-right-3 md:size-6" />
        </div>
      </div>
      <ol className="mt-10 grid border-t border-line-strong md:ml-[174px] md:grid-cols-3">
        {steps.map(([title, body], i) => (
          <li key={title} className="border-b border-line md:border-b-0">
            <button type="button" aria-pressed={cuts ? undefined : is(i)} onClick={() => go(i)} className="group w-full py-4 pr-6 text-left">
              <span className={`font-display text-[1.500rem] font-medium leading-tight ${is(i) ? "text-velvet" : "text-leather"}`}><span className="link">{title}</span></span>
              <span className="mt-2 block">{!cuts && is(i) ? "Cut" : body}</span>
            </button>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="mt-5 font-display text-[1.500rem] italic text-velvet md:ml-[174px]">{left ? ["", "One cut", "Two cuts", "Three cuts"][left] + " to go." : "Your key is ready."}</p>
    </div>
  );
}

/** Four homes, four keys, hung on hooks. Point at one, or tab to it, and it comes off the wall. */
export function KeyWall({ homes }: { homes: Home[] }) {
  return (
    <ul className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
      {homes.map((h, i) => (
        <li key={h.slug} className={i % 2 ? "lg:mt-14" : ""}>
          <Link href={`/stays/${h.slug}`} className="group flex flex-col items-center text-center">
            <span aria-hidden className="relative z-10 -mb-[11px] h-5 w-[5px] rounded-b-full bg-palm" />
            <HomeKey home={h} className={`swing h-[250px] w-auto drop-shadow-[0_12px_10px_rgba(66,18,30,.22)] md:h-[330px] ${i % 2 ? "text-palm-700" : "text-velvet"}`} />
            <span className="mt-6 px-2 font-display text-[1.350rem] font-medium leading-tight text-velvet">{h.name}</span>
            <span className="mt-1">{h.neighbourhood}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
