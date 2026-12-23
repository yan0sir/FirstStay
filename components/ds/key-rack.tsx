"use client";

import { useId, useState } from "react";
import type { Home } from "@/lib/homes";
import { KeyTag } from "./shapes";

/**
 * The key rack behind the front desk: choose a home by taking its key. Native radio buttons
 * underneath, so arrow keys and screen readers work as they do on any form.
 */
export function KeyRack({ homes, legend = "Choose your home", defaultHome, onChange }: { homes: Home[]; legend?: string; defaultHome?: string; onChange?: (slug: string) => void }) {
  const name = useId();
  const [taken, setTaken] = useState(defaultHome ?? homes[0].slug);
  return (
    <fieldset className="on-dark bg-palm-700 p-3 text-timeless md:p-4">
      <legend className="sr-only">{legend}</legend>
      <div className="grid grid-cols-2 gap-px border border-timeless/40 bg-timeless/40 lg:grid-cols-4">
        {homes.map((h) => {
          const on = taken === h.slug;
          return (
            <label key={h.slug} className={`group relative flex cursor-pointer flex-col items-center overflow-hidden transition-colors duration-500 has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-timeless ${on ? "bg-timeless text-velvet" : "bg-palm-700 hover:bg-[#525845]"}`}>
              <input type="radio" name={name} value={h.slug} checked={on} onChange={() => { setTaken(h.slug); onChange?.(h.slug); }} className="sr-only" />
              <div className={`pt-5 transition-transform duration-700 ease-[var(--ease-soft)] ${on ? "translate-y-3" : ""}`}>
                <KeyTag tone={on ? "velvet" : "ivory"} cord={34}>
                  <span className="lining font-display text-[2.1rem] font-medium leading-none">{h.guests}</span>
                  <span className="mt-1 text-[0.8rem] leading-none">guests</span>
                </KeyTag>
              </div>
              <span className="mt-7 flex w-full flex-1 flex-col border-t border-current/30 px-4 py-4 text-center">
                <span className="font-display text-[1.35rem] font-medium leading-tight">{h.name}</span>
                <span className="mt-1 text-[0.95rem]">{on ? "Your choice" : h.neighbourhood}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
