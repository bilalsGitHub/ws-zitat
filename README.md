# W&S Probeaufgabe: Dev-Zitat mit Besucherzähler

Die Seite holt bei jedem Aufruf ein zufälliges Chuck-Norris-Zitat aus der Kategorie „dev“ von
[api.chucknorris.io](https://api.chucknorris.io/) und zählt mit, wie oft sie aufgerufen wurde.
Über einen Button lässt sich ein neues Zitat laden.

Gebaut habe ich das mit Next.js 16 (App Router, TypeScript) und Tailwind CSS 4. Der Zähler liegt
in einer SQLite-Datenbank, angesprochen über Prisma 7. Getestet wird mit Vitest.

![Startseite mit Zitat und Besucherzähler](docs/screenshot.png)

## Starten

Man braucht Node.js 22.12 oder neuer.

```bash
npm install
cp .env.example .env      # unter Windows: copy .env.example .env
npm run db:migrate
npm run dev
```

Danach läuft die Seite unter http://localhost:3000. Außerdem gibt es `npm test`, `npm run lint`,
`npm run typecheck` und `npm run build`.

## Wo was liegt

- `src/lib/quotes.ts` holt das Zitat von der API, mit Timeout und Prüfung der Antwort.
- `src/lib/visitors.ts` zählt den Besucher hoch.
- `src/app/api/quote/route.ts` ist die Route hinter dem Button „Neues Zitat“.
- `src/components/` enthält Header, Footer und den Zitatbereich.

Die Tests liegen direkt neben dem Code (`*.test.ts`).

## Entscheidungen

Wie die Seite im Detail abläuft, steht in [FUNKTIONSWEISE.md](FUNKTIONSWEISE.md).

Das erste Zitat lade ich auf dem Server, damit es schon in der Antwort steckt und der Browser es
nicht erst selbst anfragen muss. Logo und Bild sind für alle gleich und werden beim Build
vorgerendert, Zitat und Besucherzahl kommen pro Anfrage dazu.

Der Button ruft nicht direkt die Chuck-Norris-API auf, sondern die eigene Route `/api/quote`. So
wird die externe API nur an einer Stelle angesprochen.

Die Ladeanzeige bleibt mindestens eine Sekunde stehen, weil sie sonst nur kurz flackert. Das
kostet beim Laden bis zu einer Sekunde, ist mir aber lieber als ein unruhiges Bild.

Der Zähler wird mit einem einzigen `upsert` direkt in der Datenbank erhöht. Kommen zwei Leute
gleichzeitig, geht keiner verloren.

SQLite habe ich genommen, weil es ohne Server und ohne Einrichtung läuft. Für einen echten Betrieb
würde ich auf PostgreSQL wechseln. Dafür müsste man den Provider in `schema.prisma` und den
Adapter in `src/lib/prisma.ts` ändern und die Migrationen neu erzeugen.

Fällt die API aus, erscheint ein Hinweis und man kann es erneut versuchen. Hat die Datenbank ein
Problem, steht im Footer „nicht verfügbar“, der Rest der Seite läuft weiter.

## Logo

`public/images/ws-logo.svg` ist das W&S-Logo von [wus.de](https://www.wus.de/).
