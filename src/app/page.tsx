import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import QuoteSection from "@/components/QuoteSection";

/**
 * Startseite: Header, Inhalt (Bild + Zitat) und Footer mit Besucherzähler.
 *
 * Statische Teile (Logo, Bild, Rahmen) werden beim Build vorgerendert.
 * Zitat und Besucherzahl werden pro Anfrage geladen und nachgestreamt.
 */
export default function Home() {
  return (
    <div className="w-full max-w-5xl rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <Header />

      <main className="grid items-center gap-8 px-6 py-8 md:grid-cols-[2fr_3fr] md:gap-12 md:px-12">
        <Image
          src="/images/developer.svg"
          alt="Illustration eines Entwickler-Arbeitsplatzes mit Code-Editor"
          width={480}
          height={560}
          loading="eager"
          className="mx-auto h-auto w-full max-w-xs md:max-w-none"
        />
        <QuoteSection />
      </main>

      <Footer />
    </div>
  );
}
