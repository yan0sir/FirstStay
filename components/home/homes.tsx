import Link from "next/link";
import { homes, neighbourhoods } from "@/lib/homes";
import { Matchbox } from "../ds";
import { SectionHead } from "../section-head";
import { Reveal, SplitLines } from "../motion";
import { ArrowRight } from "../icons";

const boxes = {
  "downtown-dubai": { drawing: "armchair", tone: "velvet" },
  "dubai-harbour": { drawing: "palm", tone: "palm" },
  "dubai-creek-harbour": { drawing: "bird", tone: "cream" },
} as const;

/** A sense of place: each neighbourhood is a matchbox whose tray slides out to show the view. */
export function Places() {
  return (
    <section id="neighbourhoods" aria-labelledby="places-title" className="section-y scroll-mt-24 bg-timeless-200">
      <div className="container-x">
        <SectionHead label="A sense of place" />
        <SplitLines id="places-title" className="t-h2 mt-6" lines={["Three corners", <span key="b" className="italic-accent">of the city.</span>]} />
        <ul className="mt-14 grid gap-x-10 gap-y-16 lg:grid-cols-3">
          {neighbourhoods.map((n, i) => {
            const here = homes.filter((h) => h.area === n.slug);
            return (
              <Reveal as="li" key={n.slug} delay={0.1 * i} className="grid content-start gap-x-10 gap-y-7 md:grid-cols-2 md:items-center lg:grid-cols-1 lg:items-start">
                <Matchbox name={n.name} photo={{ src: n.image, alt: n.alt }} href={`/stays/${here[0].slug}`} {...boxes[n.slug]} />
                <div>
                  <p className="font-display text-[1.6rem] font-medium italic leading-tight text-velvet lg:min-h-[2.5em]">{n.title}</p>
                  <p className="mt-3">{n.body}</p>
                  <ul className="mt-3">
                    {here.map((h) => (
                      <li key={h.slug}><Link href={`/stays/${h.slug}`} className="inline-flex min-h-11 items-center"><span className="link">{h.name} <ArrowRight /></span></Link></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
