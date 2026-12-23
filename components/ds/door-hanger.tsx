"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Home } from "@/lib/homes";

/** Hotel door-hanger outline (300 × 520): rounded neck with the hole, shoulders, notched foot. */
const HANGER =
  "M60 100A90 90 0 0 1 240 100C240 128 280 122 280 152V480A20 20 0 0 0 260 500H40A20 20 0 0 0 20 480V152C20 122 60 128 60 100Z" +
  "M116 92A34 34 0 1 0 184 92A34 34 0 1 0 116 92Z";

const tones = {
  velvet: { fill: "#42121e", ink: "#eae5dc", text: "text-timeless", rule: "bg-timeless/50" },
  palm: { fill: "#5a604c", ink: "#eae5dc", text: "text-timeless", rule: "bg-timeless/50" },
  ivory: { fill: "#f4f0e9", ink: "#42121e", text: "text-velvet", rule: "bg-velvet/40" },
} as const;

/**
 * Each home as a door hanger (Velvet unless told otherwise) with its key facts, a photograph tucked in at the corner.
 * It swings into place on its hole when it comes into view.
 */
export function DoorHanger({ home: h, index, tone = "velvet", className = "" }: { home: Home; index: number; tone?: keyof typeof tones; className?: string }) {
  const reduce = useReducedMotion();
  const t = tones[tone];
  const words = h.name.split(" ");
  const title = words.slice(0, 2).join(" ");
  const sub = words.slice(2).join(" ");
  const tilt = index % 2 ? -4 : 4;
  return (
    <div className={`relative mb-16 shrink-0 lg:mb-0 ${className}`}>
      <motion.div
        className="relative aspect-[300/520] [container-type:inline-size]"
        style={{ transformOrigin: "50% 17.7%" }}
        initial={reduce ? false : { rotate: tilt * -3 }}
        whileInView={{ rotate: tilt }}
        whileHover={reduce ? undefined : { rotate: tilt * 0.3 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 60, damping: 7, mass: 1 }}
      >
        <svg aria-hidden viewBox="0 0 300 520" className="absolute inset-0 size-full overflow-visible drop-shadow-[0_24px_30px_rgba(66,18,30,.28)]">
          <path d={HANGER} fill={t.fill} fillRule="evenodd" />
          <circle cx="150" cy="92" r="42" fill="none" stroke={t.ink} strokeOpacity=".45" strokeWidth="1" />
          <path d="M40 160H260V470A12 12 0 0 1 248 482H52A12 12 0 0 1 40 470Z" fill="none" stroke={t.ink} strokeOpacity=".35" strokeWidth="1" />
          <rect x="94" y="88" width="8" height="8" transform="rotate(45 98 92)" fill={t.ink} />
          <rect x="198" y="88" width="8" height="8" transform="rotate(45 202 92)" fill={t.ink} />
        </svg>
        <div className={`absolute inset-x-[16%] top-[34%] text-center ${t.text}`}>
          <h3 className="font-display text-[12.5cqw] font-medium italic leading-[0.95] text-inherit">{title}</h3>
          {sub && <p className="mt-[2cqw] font-display text-[6.5cqw] italic opacity-90">{sub}</p>}
          <span aria-hidden className={`mx-auto mt-[5cqw] block h-px w-[40%] ${t.rule}`} />
          <dl className="mt-[5cqw] space-y-[1.6cqw] text-[5cqw] leading-tight">
            <div><dt className="inline font-medium">Bedrooms: </dt><dd className="inline">{h.bedrooms}</dd></div>
            <div><dt className="inline font-medium">Guests: </dt><dd className="inline">up to {h.guests}</dd></div>
            <div><dt className="inline font-medium">Baths: </dt><dd className="inline">{h.bathrooms}</dd></div>
          </dl>
        </div>
      </motion.div>
      {/* Photograph tucked in at the corner, like the reference card */}
      <motion.div
        className="absolute -bottom-[14%] -left-[8%] w-[44%] lg:-left-[34%] lg:bottom-[2%] lg:w-[58%] shadow-[0_22px_40px_-18px_rgba(66,18,30,.55)]"
        initial={reduce ? false : { rotate: -14, y: 30, opacity: 0 }}
        whileInView={{ rotate: -7, y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-[4/5] overflow-hidden border-[6px] border-ivory bg-timeless-300">
          <Image src={h.photos[1].src} alt={h.photos[1].alt} fill sizes="180px" className="object-cover" />
        </div>
      </motion.div>
    </div>
  );
}
