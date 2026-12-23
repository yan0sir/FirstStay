import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/home/hero";
import { KeyRing } from "@/components/home/key-ring";
import { Day } from "@/components/home/day";
import { Escape } from "@/components/home/escape";
import { Doors } from "@/components/home/doors";
import { Places } from "@/components/home/homes";
import { BookCta } from "@/components/home/story";
import { Faq, Invitation, Owners, Reviews } from "@/components/home/more";
import { FloatingBook } from "@/components/floating-book";
import { JsonLd } from "@/components/json-ld";
import { faqs } from "@/lib/faq";
import { faqJsonLd, homesListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// The page is one errand: pick a key (hero), turn the ring (homes), live a day there (hosting),
// step out (city), look inside (front doors), hear from others (reviews), book. Owners, questions and contact follow.
export default function HomePage() {
  return (
    <>
      <Header pill={false} />
      <main id="main">
        <Hero />
        <KeyRing />
        <Day />
        <Escape />
        <Places />
        <Doors />
        <Reviews />
        <BookCta />
        <Owners />
        <Faq />
        <Invitation />
      </main>
      <Footer />
      <FloatingBook />
      <JsonLd data={homesListJsonLd()} />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
