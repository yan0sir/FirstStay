"use client";

import { animate, useReducedMotion, type AnimationPlaybackControls } from "motion/react";
import { useRef, type DragEvent, type MouseEvent, type PointerEvent } from "react";

/** Makes a sideways scroller draggable with a mouse, with a glide after letting go. Touch already swipes. */
export function useDragScroll<T extends HTMLElement>() {
  const box = useRef<T>(null);
  const reduce = useReducedMotion();
  const run = useRef<AnimationPlaybackControls | null>(null);
  const drag = useRef({ on: false, moved: false, from: 0, left: 0, last: 0, t: 0, v: 0 });

  const glide = (to: number, duration = 0.9) => {
    const el = box.current;
    if (!el) return;
    run.current?.stop();
    const end = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, to));
    if (reduce) { el.scrollLeft = end; return; }
    run.current = animate(el.scrollLeft, end, { duration, ease: [0.3, 0, 0.2, 1], onUpdate: (v) => { el.scrollLeft = v; } });
  };
  const stop = () => run.current?.stop();

  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    const el = box.current!;
    if (!d.moved || reduce || e.timeStamp - d.t > 80 || Math.abs(d.v) < 80) return;
    const to = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + d.v * 0.35));
    run.current = animate(el.scrollLeft, to, { duration: 1.2, ease: [0.16, 0.8, 0.3, 1], onUpdate: (v) => { el.scrollLeft = v; } });
  };

  const handlers = {
    onPointerDown: (e: PointerEvent) => {
      stop();
      drag.current.moved = false;
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag.current = { on: true, moved: false, from: e.clientX, left: box.current!.scrollLeft, last: e.clientX, t: e.timeStamp, v: 0 };
    },
    onPointerMove: (e: PointerEvent) => {
      const d = drag.current;
      if (!d.on) return;
      if (!d.moved && Math.abs(e.clientX - d.from) > 5) { d.moved = true; box.current!.setPointerCapture(e.pointerId); }
      if (!d.moved) return;
      box.current!.scrollLeft = d.left - (e.clientX - d.from);
      const dt = e.timeStamp - d.t;
      if (dt > 0) d.v = 0.6 * d.v + 0.4 * ((d.last - e.clientX) / dt) * 1000;
      d.last = e.clientX;
      d.t = e.timeStamp;
    },
    onPointerUp: up,
    onPointerCancel: up,
    onWheel: stop,
    onDragStart: (e: DragEvent) => e.preventDefault(),
    // Letting go over a link after a drag is not a click on it
    onClickCapture: (e: MouseEvent) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } },
  };
  return { box, glide, handlers };
}
