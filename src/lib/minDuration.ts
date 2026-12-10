/** Mindestdauer der Ladeanzeige für ein Zitat in Millisekunden. */
export const QUOTE_MIN_LOADING_MS = 1000;

/**
 * Wartet auf ein Promise, aber mindestens `ms` Millisekunden.
 * So ist die Ladeanzeige immer gleich lang sichtbar und blitzt nicht nur kurz auf.
 * Schlägt das Promise fehl, wird der Fehler ebenfalls erst nach Ablauf der Mindestdauer weitergegeben.
 */
export async function withMinDuration<T>(promise: Promise<T>, ms: number): Promise<T> {
  const minDelay = new Promise<void>((resolve) => setTimeout(resolve, ms));

  try {
    return await promise;
  } finally {
    await minDelay;
  }
}
