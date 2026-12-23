"use client";

import Image from "next/image";
import Link from "next/link";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity, type AnimationPlaybackControls, type MotionValue } from "motion/react";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { homes } from "@/lib/homes";
import { CapsuleFob, HomeKey } from "../ds";
import { ChevronLeft, ChevronRight } from "../icons";

const prints = [
  { src: "/photos/burj-royale-2br/05.jpg", alt: "King bed beside the Burj Khalifa view" },
  { src: "/photos/burj-royale-1br/01.jpg", alt: "Living room with city view" },
  { src: "/photos/grand-bleu-elie-saab-2br/05.jpg", alt: "Turquoise water and the Palm on the horizon" },
  { src: "/photos/creek-rise-1br/04.jpg", alt: "Open-plan living room and kitchen" },
];
const fobs = [
  { tone: "palm", big: "3 pm", small: "check-in" },
  { tone: "ivory", big: "24/7", small: "guest line" },
  { tone: "velvet", big: "500", small: "Mbps Wi-Fi, at the fastest" },
  { tone: "palm", big: "Beach", small: "private, at Dubai Harbour" },
] as const;

const Cord = ({ h }: { h: number }) => (
  <svg aria-hidden width="30" height={h} viewBox={`0 0 30 ${h}`} className="relative z-10 mx-auto block overflow-visible">
    <path d={`M15 0C9 ${h * 0.4} 10 ${h * 0.8} 14 ${h + 14}M15 0C22 ${h * 0.4} 20 ${h * 0.8} 16 ${h + 14}`} fill="none" stroke="var(--color-palm)" strokeWidth="1.500" />
  </svg>
);

/** One thing on the rail. Everything swings from the same speed, but heavier things swing less. */
function Hung({ swing, weight, children }: { swing: MotionValue<number>; weight: number; children: ReactNode }) {
  const rotate = useTransform(swing, (v) => v * weight);
  return <motion.li style={{ rotate }} className="shrink-0 origin-top">{children}</motion.li>;
}

/**
 * The rail behind the desk: every home's key, a few photographs and the things guests ask about.
 * Drag, swipe, use the arrows or the keyboard; whatever hangs there swings with the movement.
 */
export function HangingRail() {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const speed = useVelocity(x);
  const swing = useSpring(useTransform(speed, [-1800, 1800], reduce ? [0, 0] : [15, -15]), { stiffness: 55, damping: 5, mass: 0.9 });
  const run = useRef<AnimationPlaybackControls | null>(null);
  const drag = useRef({ on: false, moved: false, from: 0, left: 0, last: 0, t: 0, v: 0 });

  const glide = (to: number, duration = 0.9) => {
    const el = box.current;
    if (!el) return;
    run.current?.stop();
    if (reduce) { el.scrollLeft = to; return; }
    run.current = animate(el.scrollLeft, to, { duration, ease: [0.3, 0, 0.2, 1], onUpdate: (v) => { el.scrollLeft = v; } });
  };

  // A small nudge the first time it is seen, so it is clear the rail moves
  const seen = useInView(box, { once: true, amount: 0.7 });
  useEffect(() => {
    const el = box.current;
    if (!seen || reduce || !el || el.scrollLeft > 0) return;
    run.current = animate(0, 150, { duration: 1.3, ease: [0.3, 0, 0.2, 1], onUpdate: (v) => { el.scrollLeft = v; } });
    return () => run.current?.stop();
  }, [seen, reduce]);

  // Mouse only: touch already swipes
  const down = (e: PointerEvent) => {
    run.current?.stop();
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { on: true, moved: false, from: e.clientX, left: box.current!.scrollLeft, last: e.clientX, t: e.timeStamp, v: 0 };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.on) return;
    if (!d.moved && Math.abs(e.clientX - d.from) > 5) { d.moved = true; box.current!.setPointerCapture(e.pointerId); }
    if (!d.moved) return;
    box.current!.scrollLeft = d.left - (e.clientX - d.from);
    const dt = e.timeStamp - d.t;
    if (dt > 0) d.v = 0.6 * d.v + 0.4 * ((d.last - e.clientX) / dt) * 1000;
    d.last = e.clientX;
    d.t = e.timeStamp;
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    const el = box.current!;
    if (d.moved && !reduce && e.timeStamp - d.t < 80 && Math.abs(d.v) > 80) {
      // Let go while moving and it glides on, slowing to a stop
      const to = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + d.v * 0.35));
      run.current = animate(el.scrollLeft, to, { duration: 1.2, ease: [0.16, 0.8, 0.3, 1], onUpdate: (v) => { el.scrollLeft = v; } });
    }
  };

  const arrow = "flex size-12 items-center justify-center border border-line-strong text-velvet transition-colors duration-300 hover:bg-velvet hover:text-timeless";
  return (
    <div className="relative">
      <div aria-hidden className="relative z-20 h-[9px] bg-velvet shadow-[0_6px_10px_-4px_rgba(66,18,30,.5)]" />
      <div
        ref={box}
        role="group"
        tabIndex={0}
        aria-label="Keys, photographs and details, scrolls sideways"
        onScroll={(e) => x.set(e.currentTarget.scrollLeft)}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onWheel={() => run.current?.stop()}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
        className="no-scrollbar cursor-grab select-none overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-4 active:cursor-grabbing"
      >
        <ul className="flex w-max items-start gap-12 px-10 pb-12 md:gap-[4.5rem] md:px-20">
          {homes.flatMap((h, i) => {
            const f = fobs[i], shot = prints[i];
            return [
              <Hung key={h.slug} swing={swing} weight={0.8}>
                <Link href={`/stays/${h.slug}`} draggable={false} className="block w-[150px] text-center">
                  <Cord h={30 + (i % 2) * 34} />
                  <HomeKey home={h} className={`mx-auto h-[230px] w-auto drop-shadow-[0_12px_10px_rgba(66,18,30,.22)] ${i % 2 ? "text-palm-700" : "text-velvet"}`} />
                  <span aria-hidden className="mt-4 block text-balance font-display text-[1.250rem] font-medium leading-tight text-velvet">{h.name}</span>
                </Link>
              </Hung>,
              <Hung key={shot.src} swing={swing} weight={0.55}>
                <Cord h={i % 2 ? 36 : 62} />
                <div className="relative w-[230px] bg-ivory p-2.5 pt-7 shadow-[0_18px_24px_-14px_rgba(66,18,30,.55)] md:w-[270px]">
                  <span aria-hidden className="absolute left-1/2 top-2 size-3 -translate-x-1/2 rounded-full bg-timeless shadow-[inset_0_1px_2px_rgba(66,18,30,.6)]" />
                  <div className="relative aspect-[5/6]"><Image src={shot.src} alt={shot.alt} fill sizes="270px" draggable={false} className="object-cover" /></div>
                </div>
              </Hung>,
              <Hung key={f.big} swing={swing} weight={1.15}>
                <CapsuleFob tone={f.tone} cord={i % 2 ? 90 : 52}>
                  <span className="lining font-display text-[1.900rem] font-medium leading-none">{f.big}</span>
                  <span className="mt-2 text-balance text-[0.950rem] leading-[1.150]">{f.small}</span>
                </CapsuleFob>
              </Hung>,
            ];
          })}
        </ul>
      </div>
      <div className="container-x flex items-center justify-between gap-6">
        <p className="font-display text-xl italic text-velvet">Give them a push.</p>
        <div className="flex gap-3">
          <button type="button" aria-label="Move the rail back" className={arrow} onClick={() => glide(Math.max(0, box.current!.scrollLeft - box.current!.clientWidth * 0.6))}><ChevronLeft /></button>
          <button type="button" aria-label="Move the rail on" className={arrow} onClick={() => glide(Math.min(box.current!.scrollWidth - box.current!.clientWidth, box.current!.scrollLeft + box.current!.clientWidth * 0.6))}><ChevronRight /></button>
        </div>
      </div>
    </div>
  );
}
