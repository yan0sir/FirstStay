import { homes } from "@/lib/homes";
import { FrontDoor } from "../ds";
import { SectionHead } from "../section-head";
import { SplitLines } from "../motion";

// A room or terrace the guest hasn't already seen higher up the page
const behind: Record<string, number> = { "burj-royale-2br": 3, "burj-royale-1br": 2, "grand-bleu-elie-saab-2br": 3, "creek-rise-1br": 2 };

/** Four front doors on one landing. Turn a key and look inside. The first opens by itself, to show how. */
export function Doors() {
  return (
    <section id="inside" aria-labelledby="doors-title" className="scroll-mt-24 overflow-x-clip pb-16 pt-[5.5rem] md:pb-24 md:pt-[8.5rem]">
      <div className="container-x">
        <SectionHead label="Inside the homes" />
        <SplitLines id="doors-title" className="t-h2 mt-6" lines={["Four front doors.", <span key="b" className="italic-accent">Turn a key and look in.</span>]} />
        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-proximity scroll-px-5 gap-6 overflow-x-auto px-5 pb-6 md:-mx-10 md:scroll-px-10 md:px-10 xl:mx-0 xl:grid xl:grid-cols-4 xl:gap-8 xl:overflow-visible xl:px-0">
          {homes.map((h, i) => (
            <li key={h.slug} className="w-[74vw] max-w-[290px] shrink-0 snap-start xl:w-auto xl:max-w-none">
              <FrontDoor home={h} tone={i % 2 ? "palm" : "velvet"} photo={h.photos[behind[h.slug]]} invite={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
