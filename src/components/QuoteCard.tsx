"use client";

import { useState } from "react";
import QuoteLoading from "@/components/QuoteLoading";
import { QUOTE_MIN_LOADING_MS, withMinDuration } from "@/lib/minDuration";
import type { Quote } from "@/lib/quotes";

type QuoteCardProps = {
  /** Vom Server geladenes Zitat; null, wenn die API beim ersten Laden nicht erreichbar war. */
  initialQuote: Quote | null;
};

/** Fragt über die eigene API-Route ein neues Zitat ab. */
async function requestQuote(): Promise<Quote> {
  const response = await fetch("/api/quote", { cache: "no-store" });
  if (!response.ok) throw new Error(`Status ${response.status}`);
  return (await response.json()) as Quote;
}

/**
 * Zeigt das aktuelle Zitat und einen Button, der über /api/quote ein neues lädt.
 * Während des Ladens erscheint mindestens eine Sekunde lang die Ladeanzeige.
 * Bei einem Fehler bleibt das bisherige Zitat stehen und ein Hinweis erscheint.
 */
export default function QuoteCard({ initialQuote }: QuoteCardProps) {
  const [quote, setQuote] = useState<Quote | null>(initialQuote);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    initialQuote ? null : "Zitat konnte nicht geladen werden.",
  );

  /** Lädt ein neues Zitat und zeigt währenddessen die Ladeanzeige. */
  async function loadNewQuote() {
    setIsLoading(true);
    setError(null);

    try {
      setQuote(await withMinDuration(requestQuote(), QUOTE_MIN_LOADING_MS));
    } catch {
      setError("Neues Zitat konnte nicht geladen werden. Bitte erneut versuchen.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div aria-live="polite">
        {isLoading ? (
          <QuoteLoading />
        ) : (
          quote && (
            <figure>
              <blockquote className="text-xl leading-relaxed font-medium text-balance md:text-2xl">
                <p>„{quote.value}“</p>
              </blockquote>
              <figcaption className="mt-3 text-sm text-zinc-500">
                Quelle: <cite>api.chucknorris.io</cite>
              </figcaption>
            </figure>
          )
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={loadNewQuote}
        disabled={isLoading}
        className="mt-6 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-70"
      >
        {isLoading ? "Lädt …" : "Neues Zitat"}
      </button>
    </>
  );
}
