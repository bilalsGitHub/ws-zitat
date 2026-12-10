# W&S Probeaufgabe – Zufälliges Dev-Zitat mit Besucherzähler

Kleine Webseite, die ein zufälliges Chuck-Norris-Zitat aus der Kategorie **„dev“** anzeigt
([api.chucknorris.io](https://api.chucknorris.io/)) und die Besucher zählt.

- **Header:** W&S-Logo
- **Inhalt:** Bild und Zitat; per Button lässt sich ein neues Zitat laden
- **Footer:** Anzahl der Besucher (jeder Seitenaufruf zählt)

## Tech-Stack

| Bereich   | Technologie                                 |
| --------- | ------------------------------------------- |
| Framework | Next.js 16 (App Router, TypeScript)         |
| Styling   | Tailwind CSS 4                              |
| Datenbank | Prisma 7 mit SQLite (`better-sqlite3`-Adapter) |
| Tests     | Vitest                                      |

## Voraussetzungen

- Node.js 22.12 oder neuer
- npm

## Setup

```bash
npm install                # installiert Abhängigkeiten und generiert den Prisma Client
cp .env.example .env       # Umgebungsvariablen anlegen (Windows: copy .env.example .env)
npm run db:migrate         # legt die SQLite-Datenbank an (dev.db)
npm run dev                # http://localhost:3000
```

## Scripts

| Befehl               | Zweck                                        |
| -------------------- | -------------------------------------------- |
| `npm run dev`        | Entwicklungsserver                           |
| `npm run build`      | Produktions-Build                            |
| `npm run start`      | Produktions-Server (nach `build`)            |
| `npm run lint`       | ESLint                                       |
| `npm run typecheck`  | TypeScript-Prüfung                           |
| `npm test`           | Unit-Tests (Vitest)                          |
| `npm run db:migrate` | Wendet die Prisma-Migrationen an             |

## Projektstruktur

```
prisma/
  schema.prisma          Datenmodell (VisitorCounter)
  migrations/            Datenbank-Migrationen
prisma.config.ts         Prisma-Konfiguration (Schema-Pfad, DATABASE_URL)
vitest.config.mts        Test-Konfiguration
public/images/           Logo und Illustration
src/
  app/
    layout.tsx           Root-Layout (Sprache, Schrift, Hintergrund)
    icon.svg             Favicon (W&S-Logo)
    page.tsx             Startseite: Header, Inhalt, Footer
    globals.css          Tailwind und Design-Tokens
    api/quote/route.ts   GET /api/quote – liefert ein neues Zitat
  components/
    Header.tsx           Seitenkopf mit Logo
    QuoteSection.tsx     Lädt das erste Zitat auf dem Server
    QuoteCard.tsx        Zitat und Button „Neues Zitat“ (Client)
    QuoteLoading.tsx     Ladeanzeige (drehender Kreis) für das Zitat
    Footer.tsx           Seitenfuß mit Besucherzähler
  lib/
    quotes.ts            Zugriff auf die Chuck-Norris-API inkl. Prüfung der Antwort
    quotes.test.ts       Tests: gültige Antwort, Fehlerstatus, falsches Format, Netzwerkfehler
    visitors.ts          Besucherzähler (atomares Hochzählen)
    minDuration.ts       Mindestdauer der Ladeanzeige (1 Sekunde)
    minDuration.test.ts  Tests der Mindestdauer
    prisma.ts            Gemeinsame PrismaClient-Instanz
```

## Architekturentscheidungen

- **Erstes Zitat serverseitig:** Das Zitat wird auf dem Server geladen und direkt ins HTML
  gestreamt, die Seite funktioniert also auch ohne JavaScript.
- **Neues Zitat über eine eigene API-Route:** Der Button ruft `/api/quote` auf, nicht die
  externe API direkt. Der Zugriff auf die externe API (Timeout, Prüfung der Antwort,
  Fehlerbehandlung) liegt damit an einer einzigen Stelle: `src/lib/quotes.ts`.
- **Statisch, wo möglich; dynamisch, wo nötig:** Rahmen, Logo und Bild werden beim Build
  vorgerendert (Next.js Cache Components). Zitat und Besucherzahl werden pro Anfrage geladen
  und über `<Suspense>` nachgestreamt.
- **Ladeanzeige mit fester Mindestdauer:** Beim ersten Laden und beim Klick auf „Neues Zitat“
  erscheint ein drehender Kreis, immer mindestens eine Sekunde lang (`withMinDuration`). So
  wirkt der Wechsel ruhig und gleichmäßig, auch wenn die API sehr schnell antwortet. Nutzer
  mit „Bewegung reduzieren“ sehen den Kreis ohne Animation.
- **Besucherzähler:** Eine einzige Zeile in der Tabelle `VisitorCounter` wird per `upsert`
  mit `increment` atomar in der Datenbank erhöht. Gleichzeitige Aufrufe gehen nicht verloren.
- **SQLite:** Die Datenbank braucht weder Server noch Konfiguration. Für den Produktivbetrieb
  lässt sich der Provider in `schema.prisma` auf z. B. PostgreSQL umstellen.
- **Fehlerfälle:** Ist die externe API nicht erreichbar, bleibt die Seite benutzbar. Es
  erscheint ein Hinweis, und der Button lädt erneut. Ein Datenbankfehler blendet nur die
  Besucherzahl aus.

## Hinweis zum Logo

`public/images/ws-logo.svg` ist das W&S-Logo in der schwarzen Variante, übernommen von
[wus.de](https://www.wus.de/).
