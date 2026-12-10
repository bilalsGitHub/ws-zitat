import { connection } from "next/server";
import { fetchRandomDevQuote } from "@/lib/quotes";

/**
 * GET /api/quote
 *
 * Liefert ein neues zufälliges Zitat als JSON ({ id, value }).
 * Wird vom Button "Neues Zitat" im Browser aufgerufen, damit der Zugriff auf
 * die externe API gekapselt an einer Stelle auf dem Server bleibt.
 */
export async function GET() {
  // Bei jeder Anfrage neu ausführen, nie beim Build vorrendern.
  await connection();

  try {
    const quote = await fetchRandomDevQuote();
    return Response.json(quote);
  } catch (error) {
    console.error("Zitat konnte nicht geladen werden:", error);
    return Response.json(
      { error: "Zitat konnte nicht geladen werden." },
      { status: 502 },
    );
  }
}
