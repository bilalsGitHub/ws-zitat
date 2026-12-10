/**
 * Ladeanzeige für das Zitat: ein drehender Kreis mit Hinweistext.
 * Wird beim ersten Laden (Suspense-Fallback) und beim Laden eines neuen Zitats verwendet.
 */
export default function QuoteLoading() {
  return (
    <div role="status" className="flex min-h-24 items-center gap-3 text-zinc-500">
      <span
        aria-hidden="true"
        className="size-6 animate-spin rounded-full border-2 border-zinc-300 border-t-brand motion-reduce:animate-none"
      />
      Zitat wird geladen …
    </div>
  );
}
