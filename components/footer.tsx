"use client";

import { useState } from "react";
import { homes } from "@/lib/homes";
import { nav, site } from "@/lib/site";
import { Directory } from "./ds";
import { Reveal } from "./motion";
import { ArrowRight } from "./icons";

export function Footer() {
  return (
    <>
      <Newsletter />
      {/* Room at the foot on phones for the floating booking button */}
      <footer className="bg-velvet max-md:pb-20">
        <Directory
          tag={<><span className="font-display text-[1.25rem] italic leading-tight">Guest line</span><span className="mt-1.5 text-[0.8rem] leading-tight">day and night</span></>}
          columns={[
            { title: "Homes", links: homes.map((h) => ({ label: h.name, href: `/stays/${h.slug}` })) },
            { title: "The house", links: nav.slice(1, 6) },
            { title: "Reach us", links: [{ label: site.phone.display, href: site.phone.href }, { label: "WhatsApp", href: site.whatsapp }, { label: site.email, href: `mailto:${site.email}` }] },
            { title: "Follow", links: site.social.map(({ label, href }) => ({ label, href })) },
          ]}
          foot={
            <>
              <p>© {new Date().getFullYear()} {site.name}</p>
              <address className="not-italic">{site.address.full}</address>
              <p>{site.hours}</p>
            </>
          }
        />
      </footer>
    </>
  );
}

function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const res = await fetch("/api/newsletter", { method: "POST", body: new FormData(e.currentTarget) }).catch(() => null);
    setState(res?.ok ? "done" : "error");
  }

  return (
    <section aria-labelledby="newsletter-title" className="section-y border-t border-line">
      <div className="container-x grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal><p className="eyebrow">Letters from Dubai</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="newsletter-title" className="t-h2 mt-6">Now and again, <span className="italic-accent">a note from Dubai.</span></h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md">New homes, quieter weeks with better rates, and the places we send our own friends.</p>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8">
          {state === "done" ? (
            <p role="status" className="font-display text-3xl text-velvet">Thank you. You&rsquo;re on the list.</p>
          ) : (
            <form onSubmit={submit} noValidate={false}>
              <label htmlFor="nl-email" className="mb-2 block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-leather">Email address</label>
              <div className="flex border-b border-velvet">
                <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="min-h-14 min-w-0 flex-1 bg-transparent font-display text-2xl text-velvet outline-none placeholder:text-leather/45" />
                <button type="submit" disabled={state === "sending"} aria-label="Subscribe" className="group flex items-center gap-3 pl-4 text-[0.78rem] font-medium uppercase tracking-[0.2em] text-velvet disabled:opacity-50">
                  {state === "sending" ? "Sending" : "Subscribe"} <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </button>
              </div>
              <label className="mt-5 flex items-start gap-3 text-sm">
                <input type="checkbox" name="consent" required className="mt-1 size-4 accent-velvet" />
                I agree to receive occasional emails from FirstStay and can unsubscribe at any time.
              </label>
              {state === "error" && <p role="alert" className="mt-3 text-sm text-velvet">Something went wrong. Please check your email and try again.</p>}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
