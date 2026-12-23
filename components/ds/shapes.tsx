import type { ReactNode } from "react";

/** The logo's two fine lines, drawn just inside a notched surface. */
export function DoubleLine({ className = "", single = false }: { className?: string; single?: boolean }) {
  return <span aria-hidden className={`double-line ${single ? "single" : ""} ${className}`} />;
}

const surfaces = {
  ivory: "bg-ivory text-leather",
  cream: "bg-timeless-200 text-leather",
  palm: "bg-palm-700 text-timeless on-dark",
  velvet: "bg-velvet text-timeless on-dark",
} as const;
export type Surface = keyof typeof surfaces;

/** Base card surface: bitten corners, double line, one of the four brand papers. */
export function Paper({ surface = "ivory", line = true, className = "", children }: { surface?: Surface; line?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className={`notch absolute inset-0 ${surfaces[surface]}`} />
      {line && <DoubleLine className={surface === "ivory" || surface === "cream" ? "text-velvet/60" : "text-timeless/70"} />}
      <div className={`relative h-full ${surfaces[surface].replace(/bg-\S+/, "")}`}>{children}</div>
    </div>
  );
}

/** Hotel key fob on a cord. Hangs from its hole; put it inside a `.group` to make it swing. */
export function KeyTag({ tone = "velvet", cord = 46, className = "", children }: { tone?: "velvet" | "ivory"; cord?: number; className?: string; children: ReactNode }) {
  const dark = tone === "velvet";
  return (
    <div className={`swing relative w-[104px] ${className}`}>
      <svg aria-hidden viewBox={`0 0 104 ${cord}`} width="104" height={cord} className="block overflow-visible">
        <path d={`M52 0C44 ${cord * 0.4} 46 ${cord * 0.8} 51 ${cord + 16}M52 0C62 ${cord * 0.45} 58 ${cord * 0.8} 53 ${cord + 16}`} fill="none" stroke={dark ? "#7b826c" : "#eae5dc"} strokeWidth="1.4" />
        <rect x="48.5" y="-3.5" width="7" height="7" transform="rotate(45 52 0)" fill={dark ? "#42121e" : "#eae5dc"} />
      </svg>
      <div className="relative">
        <svg aria-hidden viewBox="0 0 104 158" className="block w-full drop-shadow-[0_12px_14px_rgba(66,18,30,.28)]">
          <path fillRule="evenodd" d="M52 0C64 0 70 9 72 20L98 42V144A14 14 0 0 0 84 158H20A14 14 0 0 0 6 144V42L32 20C34 9 40 0 52 0ZM45 16A7 7 0 1 0 59 16A7 7 0 1 0 45 16Z" fill={dark ? "#42121e" : "#f4f0e9"} />
          <path d="M52 33L92 50V140A16 16 0 0 0 80 152H24A16 16 0 0 0 12 140V50Z" fill="none" stroke={dark ? "#eae5dc" : "#42121e"} strokeOpacity=".45" />
        </svg>
        <div className={`absolute inset-x-3 bottom-4 top-[34%] flex flex-col items-center justify-center text-center ${dark ? "text-timeless" : "text-velvet"}`}>{children}</div>
      </div>
    </div>
  );
}

/** Perforated postage-stamp edge around anything. */
export function Stamp({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`drop-shadow-[0_16px_22px_rgba(40,12,18,.28)] ${className}`}>
      <div className="stamp bg-ivory">{children}</div>
    </div>
  );
}

/** A strip of paper tape. Position it with className. */
export const Tape = ({ className = "" }: { className?: string }) => <span aria-hidden className={`absolute h-7 w-24 bg-timeless-300/85 ${className}`} />;
