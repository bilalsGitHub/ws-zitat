import { connection } from "next/server";
import { Suspense } from "react";
import { registerVisit } from "@/lib/visitors";

/** Formatiert Zahlen im deutschen Format (z. B. 1.234). */
const numberFormat = new Intl.NumberFormat("de-DE");

/**
 * Zählt den aktuellen Seitenaufruf und zeigt die neue Besucheranzahl an.
 * Läuft bei jeder Anfrage auf dem Server, nie beim Build.
 */
async function VisitorCount() {
  // Erst bei einer echten Anfrage zählen, nicht beim Vorrendern.
  await connection();

  let count: number | null = null;
  try {
    count = await registerVisit();
  } catch (error) {
    // Ein Datenbankfehler soll die Seite nicht unbrauchbar machen.
    console.error("Besucherzähler konnte nicht aktualisiert werden:", error);
  }

  if (count === null) return <span>nicht verfügbar</span>;

  return <strong className="font-semibold text-zinc-900">{numberFormat.format(count)}</strong>;
}

/** Seitenfuß mit der Besucheranzahl. */
export default function Footer() {
  return (
    <footer className="mx-6 mb-6 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-center text-sm text-zinc-600 md:mx-12">
      Besucher:{" "}
      <Suspense fallback={<span>…</span>}>
        <VisitorCount />
      </Suspense>
    </footer>
  );
}
