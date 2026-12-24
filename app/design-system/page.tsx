import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Lockup, Monogram } from "@/components/brand";
import {
  Agreement, ReviewTicket, AmenityTile, AreaMap, Bill, BookingSlip, BracketLink, Button, CallingCard, CapsuleFob, Check, Directory, DoorHanger, DoubleLine, EmptyState, Envelope, Fact, Field, Folders, GalleryWall, GuestBook, GuestLetter, HomeCard, Invitation, KeyBunch, KeyCutter, KeyFolder, KeyPaper, KeyRack, KeyRoute, KeyRule, KeySleeve,
  KeyTag, KeyTicket, KeyWall, LoadingCard, LogoKey, LogoPart, Mantel, Matchbox, MenuCard, NextHome, Notice, Overlap, Pager, Paper, PlaceLabel, PlaceStamp, Postcard, Question, Rail, Register, ScoreNote, Screen, ServiceCard, Spread, StampSheet, StayDates, Stepper, Tabletop, TagCard, TagChoice, TariffBoard, Ticket, Vignette,
} from "@/components/ds";
import { homes, neighbourhoods, reviews } from "@/lib/homes";
import { nav as siteNav, site } from "@/lib/site";

// Internal reference page: never indexed, whatever ALLOW_INDEXING says, and not in the sitemap.
export const metadata: Metadata = {
  title: "Design system",
  description: "The FirstStay design system: colours, type, cards, layouts and controls.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/design-system" },
};

const nav = [["Idea", "#idea"], ["Colour", "#colour"], ["Type", "#type"], ["Cards", "#cards"], ["More cards", "#more-cards"], ["Keys", "#keys"], ["Layouts", "#layouts"], ["More layouts", "#more-layouts"], ["Working pages", "#working"], ["Controls", "#controls"]];

/* Contrast is worked out here from the hex values, so the figures on the page can't drift from the palette. */
const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return ((x + 0.05) / (y + 0.05)).toFixed(1);
};

const palette = [
  { name: "Timeless", hex: "#eae5dc", bg: "bg-timeless", ink: "#42121e", text: "text-velvet", use: "The page. Most of what a guest sees.", grow: "lg:flex-[5]" },
  { name: "Ivory", hex: "#f4f0e9", bg: "bg-ivory", ink: "#42121e", text: "text-velvet", use: "Paper that lies on the page: letters, bills, cards.", grow: "lg:flex-[2.2]" },
  { name: "Palm", hex: "#5a604c", bg: "bg-palm-700", ink: "#eae5dc", text: "text-timeless", use: "Whole panels, icons, second buttons.", grow: "lg:flex-[2.4]" },
  { name: "Velvet", hex: "#42121e", bg: "bg-velvet", ink: "#eae5dc", text: "text-timeless", use: "Keys, headings and the book button.", grow: "lg:flex-[1.7]" },
  { name: "Leather", hex: "#5e504b", bg: "bg-leather", ink: "#eae5dc", text: "text-timeless", use: "Body text only.", grow: "lg:flex-[1.2]" },
];

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-16 pt-24 md:pt-36">
      <div className="container-x">
        <div aria-hidden className="double-rule text-velvet" />
        <div className="grid gap-5 pb-14 pt-8 md:grid-cols-2 md:pb-20">
          <h2 id={`${id}-t`} className="t-h1 italic">{title}</h2>
          <p className="t-body-lg max-w-[46ch] md:pt-4">{intro}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

/** Specimen caption: component name in code, and when to reach for it. */
function Spec({ name, when, className = "", children }: { name: string; when: string; className?: string; children: ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col ${className}`} data-spec={name}>
      <div className="flex flex-1 flex-col justify-center">{children}</div>
      <p className="mt-8 border-t border-line pt-3 text-[0.95rem]"><code className="mr-2 font-sans font-medium text-velvet">{name}</code>{when}</p>
    </div>
  );
}

export default function DesignSystemPage() {
  const [royale2, royale1, bleu, creek] = homes;
  const drawing = { "downtown-dubai": "key", "dubai-harbour": "palm", "dubai-creek-harbour": "bird" } as const;
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-timeless">
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Link href="/" aria-label="FirstStay, home"><Lockup size="sm" /></Link>
          <nav aria-label="Design system" className="hidden gap-6 xl:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="inline-flex min-h-11 items-center text-velvet hover:underline hover:underline-offset-4">{l}</a>)}
          </nav>
        </div>
      </header>

      <main id="main" className="overflow-x-clip pb-32">
        {/* Cover: the desk, with everything a guest is handed laid out on it */}
        <section id="cover" aria-labelledby="ds-title" className="grid lg:h-[828px] lg:grid-cols-[1fr_1.35fr]">
          <div className="on-dark flex flex-col justify-end bg-palm-700 px-6 pb-14 pt-20 text-timeless md:px-14">
            <h1 id="ds-title" className="text-[clamp(3.4rem,2rem+4.6vw,6.6rem)] leading-[.88] tracking-[-.03em] text-timeless!">The <br /><em className="font-normal">Front</em> <br />Desk</h1>
            <p className="t-body-lg mt-10 max-w-[38ch]">The FirstStay design system. Every card on the site is something a guest could be handed at check-in.</p>
          </div>
          <div className="relative h-[393px] bg-timeless-200 sm:h-[563px] max-lg:overflow-hidden lg:h-auto" aria-hidden inert>
            <div className="absolute inset-0 origin-top-left max-lg:h-[828px] max-lg:w-[822px] max-lg:scale-[.68] max-sm:scale-[.475] lg:origin-center xl:scale-100">
              <PlaceStamp src="/photos/creek-rise-1br/01.jpg" alt="" name="Creek Harbour" className="absolute left-[7%] top-[4.5%] w-[214px] -rotate-6" />
              <div className="absolute left-[42%] top-[46%] w-[53%] rotate-2"><Bill home={royale1} nights={3} dates="12 to 15 March" /></div>
              <div className="absolute left-[7%] top-[41%]"><DoorHanger home={bleu} index={1} className="w-[246px]" /></div>
              <Vignette name="bird" oval={266} className="absolute! right-[8%] top-[6%]" />
              <KeyTag className="absolute! left-[39%] top-0 w-[122px]!" cord={92}><span className="font-display text-lg italic leading-tight">Your key to Dubai</span></KeyTag>
            </div>
          </div>
        </section>

        <Section id="idea" title="Something always slips the frame" intro="In the brand's engravings the bird's tail, the palm fronds and the hand with the key all cross their double oval. Three habits carry that through every component.">
          <div className="grid gap-16 lg:grid-cols-3 lg:gap-12">
            <div>
              <div className="relative h-[250px]"><Paper className="h-full"><span /></Paper></div>
              <h3 className="t-h3 mt-7">Two fine lines</h3>
              <p className="mt-2 max-w-[38ch]">The logo&rsquo;s double line frames cards, sits under a focused field and closes a bill. One heavy border is never used.</p>
            </div>
            <div>
              <div className="relative h-[250px]"><div className="notch h-full bg-velvet [--n:52px]" /><DoubleLine className="text-timeless/80 [--n:52px]" /></div>
              <h3 className="t-h3 mt-7">Bitten corners</h3>
              <p className="mt-2 max-w-[38ch]">Corners curve inwards, like a door hanger or a ticket. No card has a rounded corner. Ovals belong to the drawings.</p>
            </div>
            <div>
              <div className="relative h-[250px]"><Paper surface="palm" className="h-full"><span /></Paper><div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><Vignette name="palm" oval={292} plate /></div></div>
              <h3 className="t-h3 mt-7">One thing gets out</h3>
              <p className="mt-2 max-w-[38ch]">A tag hangs, a drawing leans, a card slides. Exactly one part of each component crosses its edge, and that part is what moves.</p>
            </div>
          </div>
        </Section>

        <Section id="colour" title="Cream, green, red" intro="The brand colours, with two adjustments: Ivory is a lighter Timeless, and Palm is deepened from #7B826C so cream text stays readable on it. Widths show roughly how much of a page each one covers.">
          <ul className="lining flex flex-col lg:h-[430px] lg:flex-row">
            {palette.map((c) => (
              <li key={c.name} className={`flex min-w-0 flex-col justify-between gap-10 border border-line p-6 lg:-ml-px ${c.bg} ${c.text} ${c.grow}`}>
                <h3 className="font-display text-[1.9rem] font-medium leading-none text-current!">{c.name}</h3>
                <div className="text-[0.95rem] leading-snug">
                  <p className="max-w-[26ch]">{c.use}</p>
                  <p className="mt-4 uppercase">{c.hex}</p>
                  <p>Text contrast {contrast(c.hex, c.ink)}:1</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="type" title="Two voices" intro="Cormorant Garamond speaks for the house, in upright for names and italic for asides. Alegreya Sans gives the facts. PP Cirka takes over from Cormorant once it is licensed.">
          <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[1.5fr_1fr]">
            <div className="min-w-0">
              <p className="t-display font-display font-medium leading-none! text-velvet">Your key <br /><em className="font-normal">to Dubai</em></p>
              <p className="t-lead mt-10 max-w-[30ch]">The full Burj Khalifa and fountain view, from the sofa and the bed.</p>
            </div>
            <dl className="self-end">
              {[
                ["Heading one", <span key="1" className="font-display text-[3.4rem] font-medium leading-none tracking-[-.025em]">Stay high</span>],
                ["Heading two", <span key="2" className="font-display text-[2.6rem] font-medium leading-none">Creek Harbour</span>],
                ["Card title", <span key="3" className="font-display text-[1.95rem] font-medium leading-none">Grand Bleu</span>],
                ["Aside", <em key="4" className="font-display text-[1.35rem]">two balconies, one skyline</em>],
                ["Text", <span key="5" className="text-[1.0625rem] text-leather">Check-in from 15:00</span>],
                ["Button", <span key="6" className="text-[.8rem] font-medium uppercase tracking-[.2em]">Book your stay</span>],
              ].map(([k, v]) => (
                <div key={k as string} className="flex min-h-[68px] items-center justify-between gap-6 border-b border-line py-3"><dt className="shrink-0">{k}</dt><dd className="text-right text-velvet">{v}</dd></div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="cards" title="Things you are handed" intro="Each card has one job, and its shape tells you which. Hover or tab through them: the part outside the frame moves, the rest stays still.">
          <div id="cards-homes">
            <Spec name="HomeCard" when="The homes, in any list. The price hangs on the key tag.">
              <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">{[royale2, bleu, creek].map((h) => <HomeCard key={h.slug} home={h} />)}</div>
            </Spec>
          </div>
          <div id="cards-places" className="mt-24">
            <Spec name="PlaceLabel" when="Neighbourhoods. A luggage label with the area's engraving.">
              <div className="grid gap-8 xl:grid-cols-3">
                {neighbourhoods.map((n) => {
                  const c = homes.filter((h) => h.area === n.slug).length;
                  return <PlaceLabel key={n.slug} name={n.name} title={n.title} drawing={drawing[n.slug]} meta={`${c} ${c === 1 ? "home" : "homes"}`} href="/#neighbourhoods" />;
                })}
              </div>
            </Spec>
          </div>
          <div id="cards-stay" className="mt-24 grid gap-x-12 gap-y-20 md:grid-cols-2 xl:grid-cols-12">
            <Spec name="DoorHanger" when="One home, featured." className="xl:col-span-4"><div className="flex justify-center pl-16"><DoorHanger home={creek} index={0} className="w-[250px]" /></div></Spec>
            <Spec name="Bill" when="Price before booking." className="xl:col-span-4"><Bill home={royale1} nights={3} dates="12 to 15 March" action={<Button className="w-full">Book these dates</Button>} /></Spec>
            <Spec name="KeySleeve" when="Arrival details. The card slides up." className="xl:col-span-4"><KeySleeve home={royale2} /></Spec>
          </div>
          <div id="cards-people" className="mt-24 grid gap-x-12 gap-y-20 xl:grid-cols-12">
            <Spec name="GuestLetter" when="Reviews, in the guest's own words." className="xl:col-span-7"><GuestLetter quote={reviews[0].quote} name={reviews[0].name} date={reviews[0].date} home={royale2.name} photo={royale2.photos[0].src} /></Spec>
            <Spec name="CallingCard" when="Any time a person is on offer." className="xl:col-span-5">
              <CallingCard name="Your host" role="day and night, for anything you need" lines={[{ label: "phone", value: site.phone.display, href: site.phone.href }, { label: "WhatsApp", value: "Message on WhatsApp", href: site.whatsapp }, { label: "email", value: site.email, href: `mailto:${site.email}` }]} />
            </Spec>
          </div>
          <div id="cards-service" className="mt-24">
            <Spec name="ServiceCard" when="One promise per card, three at most in a row.">
              <div className="grid gap-10 lg:grid-cols-3">
                <ServiceCard drawing="armchair" surface="palm" title="Ready before you are" body="Hotel linen, fresh towels and a stocked kitchen, checked by us before you arrive." />
                <ServiceCard drawing="palm" surface="velvet" title="Out by the water" body="A pool in every building, and a private beach below the home at Dubai Harbour." />
                <ServiceCard drawing="key" surface="cream" title="Your key, any hour" body="Directions and your way in are sent before you land, however late the flight." />
              </div>
            </Spec>
          </div>
        </Section>

        <Section id="more-cards" title="More from the drawer" intro="The same jobs in other shapes, so two pages never have to look alike. Choose one card per job on a page and stay with it.">
          <div id="more-tickets">
            <Spec name="Ticket" when="Homes in a list, read side by side. The stub pulls away.">
              <div className="grid gap-10 xl:grid-cols-2"><Ticket home={royale2} /><Ticket home={bleu} /></div>
            </Spec>
          </div>
          <div id="more-hangers" className="mt-24">
            <Spec name="DoorHanger" when="Now in three papers: Velvet, Palm and Ivory.">
              <div className="grid justify-items-center gap-y-10 pl-6 sm:grid-cols-2 sm:pl-16 lg:pb-10 xl:grid-cols-3">
                <DoorHanger home={royale1} index={0} tone="palm" className="w-[250px]" /><DoorHanger home={bleu} index={1} tone="ivory" className="w-[250px]" /><DoorHanger home={creek} index={2} className="w-[250px]" />
              </div>
            </Spec>
          </div>
          <div id="more-places" className="mt-24 grid gap-x-12 gap-y-20">
            <Spec name="Matchbox" when="Neighbourhoods. The view slides out of the box.">
              <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
                <Matchbox name="Downtown Dubai" drawing="armchair" photo={{ src: neighbourhoods[0].image, alt: neighbourhoods[0].alt }} href="/#neighbourhoods" />
                <Matchbox name="Dubai Harbour" drawing="palm" tone="palm" photo={{ src: neighbourhoods[1].image, alt: neighbourhoods[1].alt }} href="/#neighbourhoods" />
                <Matchbox name="Creek Harbour" drawing="bird" tone="cream" photo={{ src: neighbourhoods[2].image, alt: neighbourhoods[2].alt }} href="/#neighbourhoods" />
              </div>
            </Spec>
            <div className="grid gap-x-12 gap-y-20 xl:grid-cols-12">
              <Spec name="Postcard" when="A neighbourhood with more to say." className="xl:col-span-7">
                <Postcard photo={{ src: neighbourhoods[1].image, alt: neighbourhoods[1].alt }} title={neighbourhoods[1].title} body={neighbourhoods[1].body} address={["Grand Bleu Tower", "Emaar Beachfront", "Dubai Harbour"]} href="/stays/grand-bleu-elie-saab-2br" link="See the home here" />
              </Spec>
              <Spec name="Envelope" when="Confirmations and the newsletter. The letter rises." className="xl:col-span-5">
                <Envelope title="A note before you land" body="Directions, your way in and who to call, sent before you arrive." to="For our guest" action={<BracketLink href="#more-cards">read it</BracketLink>} />
              </Spec>
            </div>
          </div>
          <div id="more-people" className="mt-24 space-y-24">
            <Spec name="GuestBook" when="Two reviews together, once on a page.">
              <GuestBook left={{ ...reviews[0], home: royale2.name }} right={{ ...reviews[1], home: royale1.name }} />
            </Spec>
            <Spec name="ScoreNote" when="A review with the home's guest score hanging beside it.">
              <div className="grid gap-10 xl:grid-cols-2"><ScoreNote {...reviews[0]} home={royale2.name} score={royale2.rating!} /><ScoreNote {...reviews[1]} home={royale1.name} score={royale1.rating!} tone="palm" /></div>
            </Spec>
          </div>
          <div id="more-stay" className="mt-24 grid gap-x-12 gap-y-20 xl:grid-cols-12">
            <Spec name="MenuCard" when="Everything a home offers, by course." className="xl:col-span-5">
              <div className="mx-auto w-full max-w-[430px] pb-10"><MenuCard title={royale1.name} note="to be enjoyed at any hour" courses={[{ name: "In the home", items: royale1.icons.filter((i) => i.icon !== "pool").map((i) => i.label) }, { name: "In the building", items: royale1.building_amenities.slice(0, 4) }]} /></div>
            </Spec>
            <Spec name="AmenityTile" when="Four to eight amenities, to be scanned." className="xl:col-span-7">
              <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
                <AmenityTile icon="wifi" name="Wi-Fi" detail="500 Mbps fibre" /><AmenityTile icon="pool" name="Pools" detail="Heated, Burj views" />
                <AmenityTile icon="bed" name="Bedrooms" detail="Two, both king size" /><AmenityTile icon="dining" name="Kitchen" detail="Fully equipped" />
                <AmenityTile icon="tv" name="Television" detail={'65" OLED with Netflix'} /><AmenityTile icon="bathroom" name="Bathrooms" detail="Two, one with a bath" />
              </div>
            </Spec>
          </div>
        </Section>

        <Section id="keys" title="The logo is a key" intro="The S is the bow, the 1 is the shaft and its foot is the teeth. These pieces are traced from the logo file. Use them freely around the site, and leave the logo itself whole.">
          <div className="space-y-28">
            <div id="keys-parts">
              <Spec name="LogoPart, LogoKey" when="Ornament. Take one part at a time, and never put two together to make a new logo.">
                <div className="grid items-end gap-x-10 gap-y-12 lg:grid-cols-[auto_1fr]">
                  <div className="flex flex-col items-center gap-5 lg:border-r lg:border-line-strong lg:pr-16"><Monogram className="h-[360px] w-auto" /><span className="font-display text-lg italic text-velvet">The logo, whole</span></div>
                  <ul className="grid grid-cols-2 items-end gap-x-6 gap-y-12 text-center sm:grid-cols-5">
                    {([["s", "The bow", "h-[130px] text-velvet"], ["one", "The shaft", "h-[300px] text-palm"], ["teeth", "The teeth", "h-[96px] text-palm"], ["capsule", "The capsule", "h-[300px] text-velvet"], ["diamond", "The diamond", "h-[44px] text-palm"]] as const).map(([part, label, c]) => (
                      <li key={part} className="flex flex-col items-center gap-5"><LogoPart part={part} className={`w-auto ${c}`} /><span className="font-display text-lg italic text-velvet">{label}</span></li>
                    ))}
                  </ul>
                </div>
              </Spec>
            </div>
            <div id="keys-wall"><Spec name="KeyWall, HomeKey" when="One key per home: the tower, the diamond, the sea and the sunrise. The teeth are always the logo's."><KeyWall homes={homes} /></Spec></div>
            <div id="keys-tickets">
              <Spec name="KeyTicket, ReviewTicket" when="A home, or a guest's words, on a ticket with its key. The stub tears off to book.">
                <div className="flex flex-wrap items-start gap-10"><KeyTicket home={bleu} /><KeyTicket home={royale2} paper="velvet" photo={150} /><div className="min-w-0 max-w-[720px] flex-1 basis-[300px]"><ReviewTicket quote={reviews[0].quote} name={reviews[0].name} date={reviews[0].date} home={royale2} /></div></div>
              </Spec>
            </div>
            <div id="keys-hang" className="grid gap-x-12 gap-y-20 xl:grid-cols-12">
              <Spec name="KeyBunch" when="A confirmed stay. The keys fan out." className="xl:col-span-5"><KeyBunch home={bleu} className="mx-auto" /></Spec>
              <Spec name="CapsuleFob" when="A number worth hanging up, in the logo's own frame." className="xl:col-span-7">
                <div className="flex justify-center gap-x-1 border-t-[7px] border-velvet sm:gap-x-10">
                  {([["velvet", "4", "homes", 40], ["palm", "24/7", "guest line", 84], ["ivory", "3 pm", "check-in", 56]] as const).map(([tone, big, small, cord]) => (
                    <div key={small} className="group"><CapsuleFob tone={tone} cord={cord}><span className="lining font-display text-[2.1rem] font-medium leading-none">{big}</span><span className="mt-2 leading-none">{small}</span></CapsuleFob></div>
                  ))}
                </div>
              </Spec>
            </div>
            <div id="keys-cutter"><Spec name="KeyCutter" when="Booking progress. Each finished step cuts a tooth."><KeyCutter defaultDone={2} steps={[["Pick a home", "Four to choose from"], ["Choose dates", "Check-in from 3 pm"], ["Add guests", "Up to four"]]} /></Spec></div>
            <div id="keys-folder" className="grid gap-x-12 gap-y-20 xl:grid-cols-12">
              <Spec name="KeyFolder" when="Booking confirmed. The card slides out of its pocket." className="xl:col-span-6"><KeyFolder home={creek} checkIn="Thursday, from 3 pm" checkOut="Sunday, by 11 am" className="mx-auto w-full max-w-[540px]" /></Spec>
              <Spec name="KeyPaper" when="Lining: behind a panel, inside an envelope, under a footer." className="xl:col-span-6">
                <div className="grid gap-4"><div className="bg-velvet text-timeless"><KeyPaper cols={8} rows={1} /></div><div className="grid grid-cols-2 gap-4"><div className="bg-palm-700 text-timeless"><KeyPaper cols={4} rows={1} /></div><div className="bg-ivory text-velvet"><KeyPaper cols={4} rows={1} /></div></div></div>
              </Spec>
            </div>
            <div id="keys-rule">
              <Spec name="KeyRule" when="Between two sections, once or twice on a page. It stretches to any width.">
                <div className="space-y-10"><KeyRule /><div className="flex items-center gap-10"><KeyRule tone="velvet" /><LogoKey tone="palm" className="h-24 shrink-0" /></div><div className="bg-velvet px-6 py-8 md:px-12"><KeyRule tone="light" /></div></div>
              </Spec>
            </div>
          </div>
        </Section>

        <Section id="layouts" title="Ways to lay the table" intro="Five arrangements to start with. Alternate a coloured one with a cream one, and never run the same layout twice in a row.">
          <div className="space-y-28">
            <div id="layout-rack"><Spec name="KeyRack" when="Choosing between homes. Take a key and it turns red."><KeyRack homes={homes} defaultHome={bleu.slug} /></Spec></div>
            <div id="layout-spread">
              <Spec name="Spread" when="Openings and big moments. Words left, photograph right, or flipped.">
                <Spread photo={{ src: neighbourhoods[2].image, alt: neighbourhoods[2].alt }} tone="velvet">
                  <h3 className="t-h1 text-timeless!">The skyline, <br /><em className="font-normal">across the water</em></h3>
                  <p className="t-body-lg mt-6 max-w-[40ch]">{neighbourhoods[2].body}</p>
                  <div className="mt-9 flex flex-wrap items-center gap-8"><Button variant="light" href="/stays/creek-rise-1br">See Creek Rise</Button><BracketLink href="/#neighbourhoods">all three areas</BracketLink></div>
                </Spread>
              </Spec>
            </div>
            <div id="layout-mantel"><Spec name="Mantel" when="A set of photographs. They stand on one shelf, and a drawing stands with them."><Mantel photos={[royale1.photos[2], royale2.photos[2], bleu.photos[1], royale1.photos[1]]} /></Spec></div>
            <div id="layout-overlap">
              <Spec name="Overlap" when="One photograph with something to say about it.">
                <Overlap photo={bleu.photos[1]}>
                  <h3 className="t-h2">A terrace for long evenings</h3>
                  <p className="mt-5">{bleu.hook}</p>
                  <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3"><Fact icon="bed">{bleu.bedrooms} bedrooms</Fact><Fact icon="dining">Outdoor kitchen</Fact></div>
                </Overlap>
              </Spec>
            </div>
            <div id="layout-register">
              <Spec name="Register" when="Amenities, house rules, rates: any list longer than four.">
                <Register items={[
                  { icon: "wifi", name: "Wi-Fi", detail: "500 Mbps fibre" }, { icon: "tv", name: "Television", detail: "65\" OLED with Netflix" },
                  { icon: "bed", name: "Bedrooms", detail: "2, both king size" }, { icon: "bathroom", name: "Bathrooms", detail: "2, one with a bath" },
                  { icon: "pool", name: "Pools", detail: "Heated, Burj views" }, { icon: "dining", name: "Kitchen", detail: "Fully equipped" },
                ]} />
              </Spec>
            </div>
          </div>
        </Section>

        <Section id="more-layouts" title="Other rooms" intro="Six more arrangements. Use one of these when a page already has a half-and-half panel or an overlapping card.">
          <div className="space-y-28">
            <div id="more-rail"><Spec name="Rail, TagCard" when="Homes that scroll sideways, hung on one line."><Rail label="Our homes"><TagCard home={royale2} /><TagCard home={bleu} tone="ivory" /><TagCard home={creek} tone="palm" /><TagCard home={royale1} /></Rail></Spec></div>
            <div id="more-folders">
              <Spec name="Folders" when="Comparing homes without leaving the page. Each folder has its own colour.">
                <Folders label="Our homes" folders={[royale2, bleu, creek, royale1].map((h) => ({
                  tab: h.short, photo: h.photos[1],
                  content: <><h3 className={`t-h2 ${h === royale2 || h === bleu ? "text-timeless!" : ""}`}>{h.name}</h3><p className="t-body-lg mt-5">{h.hook}</p><p className="lining mt-6">{h.neighbourhood}, from AED {h.fromAed.toLocaleString("en-AE")} a night</p><div className="mt-8"><Button variant={h === royale2 || h === bleu ? "light" : "primary"} href={`/stays/${h.slug}`}>See the home</Button></div></>,
                }))} />
              </Spec>
            </div>
            <div id="more-route">
              <Spec name="KeyRoute" when="Things that happen in order, such as booking to arrival.">
                <KeyRoute end="Your key" steps={[
                  { title: "Choose your dates", body: "Pick a home and your nights here." }, { title: "Book and pay", body: "See the live price, with every fee, before you pay." },
                  { title: "Send your ID", body: "A passport or Emirates ID for each guest, as Dubai requires." }, { title: "Arrive from 3pm", body: "Directions and your way in are already with you." },
                ]} />
              </Spec>
            </div>
            <div id="more-screen">
              <Spec name="Screen" when="One home or area, shown from two sides.">
                <Screen photos={[bleu.photos[3], bleu.photos[4]]} tone="palm">
                  <h3 className="t-h2 text-timeless!">Grand Bleu <br /><em className="font-normal">by Elie Saab</em></h3><p className="mt-6 max-w-[34ch]">{bleu.hook}</p><div className="mt-8"><Button variant="light" href="/stays/grand-bleu-elie-saab-2br">See the home</Button></div>
                </Screen>
              </Spec>
            </div>
            <div id="more-tabletop">
              <Spec name="Tabletop" when="The feeling of a place, in four pictures.">
                <Tabletop photos={[{ ...creek.photos[1], caption: "the skyline" }, { ...creek.photos[2], caption: "breakfast, outside" }, { ...bleu.photos[0], caption: "the terrace" }, { ...royale2.photos[1], caption: "good morning, Burj" }]}>
                  <h3 className="t-h1">Wish you <br /><em className="font-normal">were here</em></h3><p className="mx-auto mt-5 max-w-[34ch]">Four homes in three neighbourhoods, each with a view worth sending home.</p>
                </Tabletop>
              </Spec>
            </div>
            <div id="more-invitation">
              <Spec name="Invitation" when="The last thing on a page. One line, one button.">
                <Invitation><h3 className="t-h1 text-timeless!">Your key <em className="font-normal">is waiting</em></h3><p className="t-body-lg mt-5 max-w-[40ch]">Choose your dates and see the live price before you pay.</p><div className="mt-9 flex flex-wrap items-center gap-8"><Button variant="light" href="/#homes">Find your dates</Button><BracketLink href={site.whatsapp}>ask us first</BracketLink></div></Invitation>
              </Spec>
            </div>
          </div>
        </Section>

        <Section id="working" title="Behind the desk" intro="The working parts of the site: dates, prices, booking, the map, owners, the footer, and what a guest sees while waiting or when nothing is free.">
          <div className="space-y-28">
            <div id="desk-slip"><Spec name="BookingSlip" when="Booking, anywhere on the site. The stub counts the nights and leads to live prices."><BookingSlip homes={homes} /></Spec></div>
            <div id="desk-dates" className="grid gap-x-16 gap-y-20 xl:grid-cols-12">
              <Spec name="StayDates" when="Chosen dates, confirmed back to the guest." className="xl:col-span-5"><StayDates arrive="2027-03-12" leave="2027-03-15" /></Spec>
              <Spec name="Agreement" when="For owners. Terms in plain sight, closed with a seal." className="xl:col-span-7">
                <Agreement title="We look after your home" intro="Full management for owners, from the first photograph to the payout." terms={[["Our fee", "20%"], ["Pricing and guest messages", "included"], ["Cleaning and maintenance", "arranged by us"], ["Holiday-home registration", "handled for you"]]} action={<Button variant="palm" href="/#owners">Talk to us</Button>} />
              </Spec>
            </div>
            <div id="desk-tariff"><Spec name="TariffBoard" when="All prices at once. The photograph follows the row."><TariffBoard homes={homes} title="Four homes, four prices" /></Spec></div>
            <div id="desk-map">
              <Spec name="AreaMap" when="Where the homes are. Pins use real coordinates.">
                <AreaMap pins={neighbourhoods.map((n) => { const l = homes.filter((h) => h.area === n.slug); return { name: n.name, note: `${l.length} ${l.length === 1 ? "home" : "homes"}`, href: "/#neighbourhoods", geo: l[0].geo }; })}>
                  <h3 className="t-h3">Three places to wake up</h3><p className="mt-4">The tallest tower, the beach, or the skyline from across the water.</p><div className="mt-4"><BracketLink href="/#neighbourhoods">compare them</BracketLink></div>
                </AreaMap>
              </Spec>
            </div>
            <div id="desk-stamps"><Spec name="StampSheet" when="All the homes in one small block. The one you point at tears off."><StampSheet homes={homes} /></Spec></div>
            <div id="desk-wall"><Spec name="GalleryWall" when="A home's best photographs, hung from one rail."><GalleryWall photos={[creek.photos[0], bleu.photos[1], royale2.photos[2], royale1.photos[1]]} /></Spec></div>
            <div id="desk-next"><Spec name="NextHome" when="The foot of every home page."><NextHome home={bleu} /></Spec></div>
            <div id="desk-states" className="grid gap-x-16 gap-y-20 lg:grid-cols-12">
              <Spec name="LoadingCard" when="While homes load. The key sways." className="lg:col-span-5"><div className="mx-auto w-full max-w-[400px]"><LoadingCard /></div></Spec>
              <Spec name="EmptyState" when="Nothing found. Say so, then offer a way on." className="lg:col-span-7"><EmptyState title="Nothing free that week" body="Try a day either side, or ask us. We hear about cancellations first."><Button href="#desk-slip">Change dates</Button><BracketLink href={site.whatsapp}>ask us</BracketLink></EmptyState></Spec>
            </div>
            <div id="desk-directory" className="pt-6">
              <Spec name="Directory" when="The footer, on every page.">
                <Directory tag={<><span className="font-display text-[1.25rem] italic leading-tight">Guest line</span><span className="mt-1.5 text-[0.8rem] leading-tight">day and night</span></>}
                  columns={[{ title: "Homes", links: homes.map((h) => ({ label: h.name, href: `/stays/${h.slug}` })) }, { title: "The house", links: siteNav.slice(1, 5) }, { title: "Reach us", links: [{ label: site.phone.display, href: site.phone.href }, { label: "WhatsApp", href: site.whatsapp }, { label: site.email, href: `mailto:${site.email}` }, { label: "Instagram", href: site.social[0].href }] }]}
                  foot={<><span>{site.name}</span><span>{site.address.full}</span></>} />
              </Spec>
            </div>
          </div>
        </Section>

        <Section id="controls" title="At the desk" intro="Buttons, fields and messages. Targets are at least 44 pixels, problems are spelled out in words, and all of it works from the keyboard.">
          <div className="grid gap-x-16 gap-y-20 lg:grid-cols-2">
            <Spec name="Button, BracketLink" when="One red button per view.">
              <div className="flex flex-wrap items-center gap-4"><Button>Book your stay</Button><Button variant="palm">Talk to us</Button><Button variant="outline">See the photos</Button><Button disabled>Fully booked</Button><BracketLink href="#cards">meet the homes</BracketLink></div>
              <div className="on-dark notch mt-6 flex flex-wrap items-center gap-6 bg-palm-700 px-9 py-8"><Button variant="light">Book your stay</Button><Button variant="ghost">See the photos</Button><BracketLink href="#cards">meet the homes</BracketLink></div>
            </Spec>
            <Spec name="Field" when="Label above, help or error below.">
              <div className="space-y-8">
                <Field label="Your name" placeholder="As on your passport" autoComplete="off" />
                <Field label="Email" type="email" defaultValue="amira@example" error="Add the end of the address, such as .com" autoComplete="off" />
              </div>
            </Spec>
            <Spec name="TagChoice, Check" when="Pick one with tags, tick many with diamonds.">
              <TagChoice legend="Where would you like to wake up?" options={["Anywhere", "Downtown", "Dubai Harbour", "Creek Harbour"]} defaultValue="Downtown" />
              <div className="mt-7"><Check defaultChecked>We are arriving after midnight</Check><Check>Please set up a cot</Check></div>
            </Spec>
            <Spec name="Stepper, Pager" when="Counting guests, turning pages.">
              <div className="flex flex-wrap gap-x-20 gap-y-8"><Stepper label="Guests" /><Pager label="Photographs" total={5} /></div>
            </Spec>
            <Spec name="Question" when="Answers that can stay folded.">
              <div className="border-t border-line-strong"><Question q="What time are check-in and check-out?" open>Check-in is from 3pm and check-out is by 11am. If you need longer, ask us and we will help when the calendar allows.</Question><Question q="Is there parking?">Ask us before you arrive and we will tell you what your building offers.</Question></div>
            </Spec>
            <Spec name="Notice" when="Say what happened, then what to do.">
              <div className="space-y-8"><Notice title="Your dates are free">Three nights at Burj Royale, 12 to 15 March. Book to hold them.</Notice><Notice tone="problem" title="Those dates are taken">Creek Rise is free from 18 March. Change your dates, or look at another home.</Notice></div>
            </Spec>
          </div>
        </Section>
      </main>
    </>
  );
}
