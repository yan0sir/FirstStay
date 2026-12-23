"use client";

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "../icons";

type Variant = "primary" | "palm" | "outline" | "light" | "ghost";
type ButtonProps = { variant?: Variant; href?: string; onClick?: () => void; type?: "button" | "submit"; busy?: boolean; disabled?: boolean; className?: string; children: ReactNode };

/** Primary = book. Palm = talk to us. Outline = everything else. Light and ghost are for coloured paper. */
export function Button({ variant = "primary", href, busy, disabled, type = "button", className = "", children, ...p }: ButtonProps) {
  const c = `btn btn-${variant} ${className}`;
  if (href) return <a href={href} className={c}><span>{children}</span></a>;
  return <button type={type} className={c} disabled={disabled || busy} aria-busy={busy || undefined} {...p}><span>{busy ? "One moment" : children}</span></button>;
}

/** Quiet link in brackets. */
export const BracketLink = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} className="paren-link min-h-11">{children}</a>;

/** Text field: label above, ledger line below, help or error underneath. */
export function Field({ label, help, error, ...p }: { label: string; help?: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const note = error ?? help;
  return (
    <div>
      <label htmlFor={id} className="font-display text-xl italic text-velvet">{label}</label>
      <input id={id} aria-invalid={!!error} aria-describedby={note ? `${id}-n` : undefined} className="ds-field" {...p} />
      {note && (
        <p id={`${id}-n`} role={error ? "alert" : undefined} className={`mt-3 text-[0.95rem] ${error ? "font-medium text-velvet" : ""}`}>
          {error && <span aria-hidden className="mr-2.5 inline-block size-[7px] -translate-y-px rotate-45 bg-velvet" />}{error ?? help}
        </p>
      )}
    </div>
  );
}

/** Filter choices as small luggage tags. One can be chosen. */
export function TagChoice({ legend, options, defaultValue }: { legend: string; options: string[]; defaultValue?: string }) {
  const name = useId();
  const [v, setV] = useState(defaultValue ?? options[0]);
  return (
    <fieldset>
      <legend className="font-display text-xl italic text-velvet">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((o) => {
          const on = o === v;
          return (
            <label key={o} className={`relative inline-flex min-h-11 cursor-pointer items-center pl-9 pr-5 transition-colors duration-300 [clip-path:polygon(14px_0,100%_0,100%_100%,14px_100%,0_calc(100%-14px),0_14px)] has-focus-visible:underline has-focus-visible:underline-offset-4 ${on ? "bg-velvet text-timeless" : "bg-timeless-300 text-velvet hover:bg-[#cabfad]"}`}>
              <input type="radio" name={name} checked={on} onChange={() => setV(o)} className="sr-only" />
              <span aria-hidden className="absolute left-4 top-1/2 size-2 -translate-y-1/2 rounded-full bg-timeless" />
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Tick box drawn as the logo's diamond. */
export function Check({ children, defaultChecked }: { children: ReactNode; defaultChecked?: boolean }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-4">
      <input type="checkbox" defaultChecked={defaultChecked} className="peer sr-only" />
      <span aria-hidden className="ml-1 size-4 shrink-0 rotate-45 border border-velvet bg-transparent shadow-[inset_0_0_0_8px_var(--color-timeless)] transition-shadow duration-300 peer-checked:bg-velvet peer-checked:shadow-[inset_0_0_0_2.5px_var(--color-timeless)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-velvet" />
      <span>{children}</span>
    </label>
  );
}

const step = "flex size-11 items-center justify-center border border-line-strong text-velvet transition-colors duration-300 hover:bg-velvet hover:text-timeless disabled:pointer-events-none disabled:opacity-35";

export function Stepper({ label, min = 1, max = 4, defaultValue = 2 }: { label: string; min?: number; max?: number; defaultValue?: number }) {
  const [n, setN] = useState(defaultValue);
  return (
    <div role="group" aria-label={label}>
      <p className="font-display text-xl italic text-velvet">{label}</p>
      <div className="mt-3 flex items-center gap-4">
        <button type="button" className={step} aria-label="One fewer" disabled={n <= min} onClick={() => setN(n - 1)}><Minus /></button>
        <output className="lining w-8 text-center font-display text-3xl leading-none text-velvet">{n}</output>
        <button type="button" className={step} aria-label="One more" disabled={n >= max} onClick={() => setN(n + 1)}><Plus /></button>
      </div>
    </div>
  );
}

/** Previous and next, with the place in the set spelled out. */
export function Pager({ total, label }: { total: number; label: string }) {
  const [i, setI] = useState(0);
  return (
    <div role="group" aria-label={label}>
      <p className="font-display text-xl italic text-velvet">{label}</p>
      <div className="mt-3 flex items-center gap-4">
        <button type="button" className={step} aria-label="Previous" onClick={() => setI((i + total - 1) % total)}><ChevronLeft /></button>
        <button type="button" className={step} aria-label="Next" onClick={() => setI((i + 1) % total)}><ChevronRight /></button>
        <span aria-live="polite" className="lining">{i + 1} of {total}</span>
      </div>
    </div>
  );
}

/** Question and answer. */
export function Question({ q, children, open }: { q: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-line-strong">
      <summary className="flex min-h-16 items-center justify-between gap-6 font-display text-[1.4rem] font-medium leading-tight text-velvet">
        {q}<Plus className="size-5 shrink-0 transition-transform duration-500 group-open:rotate-45" />
      </summary>
      <p className="max-w-[58ch] pb-6">{children}</p>
    </details>
  );
}

/** Message slipped under the door: confirmations and problems. */
export function Notice({ tone = "good", title, children }: { tone?: "good" | "problem"; title: string; children: ReactNode }) {
  return (
    <div role={tone === "problem" ? "alert" : "status"} className={`border-l-[5px] border-double py-1 pl-6 ${tone === "problem" ? "border-velvet" : "border-palm-700"}`}>
      <p className="font-display text-[1.4rem] font-medium leading-tight text-velvet">{title}</p>
      <p className="mt-1">{children}</p>
    </div>
  );
}
