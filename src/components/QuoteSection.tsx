import { connection } from "next/server";
import { Suspense } from "react";
import QuoteCard from "@/components/QuoteCard";
import QuoteLoading from "@/components/QuoteLoading";
import { QUOTE_MIN_LOADING_MS, withMinDuration } from "@/lib/minDuration";
import { fetchRandomDevQuote, type Quote } from "@/lib/quotes";

/**
 * Lädt das erste Zitat auf dem Server, damit es direkt im HTML steht.
 * Bis dahin zeigt die Suspense-Grenze mindestens eine Sekunde lang die Ladeanzeige.
 * Schlägt die API fehl, zeigt QuoteCard einen Hinweis und die Möglichkeit, es erneut zu versuchen.
 */
async function InitialQuote() {
  // Bei jeder Anfrage ein neues Zitat, nicht beim Build festschreiben.
  await connection();

  let quote: Quote | null = null;
  try {
    quote = await withMinDuration(fetchRandomDevQuote(), QUOTE_MIN_LOADING_MS);
  } catch (error) {
    console.error("Erstes Zitat konnte nicht geladen werden:", error);
  }

  return <QuoteCard initialQuote={quote} />;
}

/** Zitatbereich mit Ladeanzeige, solange das erste Zitat geladen wird. */
export default function QuoteSection() {
  return (
    <section aria-labelledby="quote-heading">
      <h1
        id="quote-heading"
        className="mb-4 text-xs font-semibold tracking-widest text-brand uppercase"
      >
        Zufälliges Dev-Zitat
      </h1>
      <Suspense fallback={<QuoteLoading />}>
        <InitialQuote />
      </Suspense>
    </section>
  );
}
