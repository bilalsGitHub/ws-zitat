/** Endpunkt der Chuck-Norris-API für ein zufälliges Zitat aus der Kategorie "dev". */
const RANDOM_DEV_QUOTE_URL = "https://api.chucknorris.io/jokes/random?category=dev";

/** Maximale Wartezeit auf die externe API in Millisekunden. */
const REQUEST_TIMEOUT_MS = 5000;

/** Ein Zitat, reduziert auf die Felder, die die Anwendung benötigt. */
export type Quote = {
  id: string;
  value: string;
};

/**
 * Prüft, ob die API-Antwort die erwarteten Felder enthält.
 * Externe Daten werden nicht ungeprüft weitergegeben.
 */
function isQuote(data: unknown): data is Quote {
  if (typeof data !== "object" || data === null) return false;
  const { id, value } = data as Record<string, unknown>;
  return typeof id === "string" && typeof value === "string" && value.length > 0;
}

/**
 * Lädt ein zufälliges Zitat aus der Kategorie "dev" von api.chucknorris.io.
 *
 * @throws {Error} wenn die API nicht erreichbar ist, mit einem Fehlerstatus
 *   antwortet oder ein unerwartetes Format liefert.
 */
export async function fetchRandomDevQuote(): Promise<Quote> {
  const response = await fetch(RANDOM_DEV_QUOTE_URL, {
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Chuck-Norris-API antwortete mit Status ${response.status}.`);
  }

  const data: unknown = await response.json();
  if (!isQuote(data)) {
    throw new Error("Chuck-Norris-API lieferte ein unerwartetes Format.");
  }

  return { id: data.id, value: data.value };
}
