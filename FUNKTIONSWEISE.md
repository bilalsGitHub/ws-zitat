# Wie die Seite funktioniert

Hier beschreibe ich, was beim Aufruf der Seite und beim Klick auf „Neues Zitat“ passiert.

## Seite öffnen oder neu laden

Ob jemand die Seite zum ersten Mal öffnet oder F5 drückt, macht keinen Unterschied. Es läuft
jedes Mal dasselbe ab.

Logo und Bild sind beim Build vorgerendert und kommen sofort. Beim Zitat dreht sich so lange ein
Ladekreis. Parallel dazu holt der Server ein Zitat von der Chuck-Norris-API, wartet darauf
höchstens fünf Sekunden und prüft, ob die Antwort brauchbar ist. Außerdem erhöht er den Zähler.
Sobald beides fertig ist, schickt er Zitat und Besucherzahl in derselben Antwort hinterher.

Der Ladekreis bleibt mindestens eine Sekunde stehen, auch wenn die API schneller war. Sonst würde
er nur kurz aufblitzen.

## Der Zähler

In der SQLite-Datenbank gibt es eine Tabelle mit genau einer Zeile für die Gesamtzahl. Bei jedem
Aufruf erhöht die Datenbank den Wert in einem Schritt um eins (oder legt die Zeile beim ersten
Mal an). Deshalb wird auch bei zwei gleichzeitigen Aufrufen richtig gezählt.

Gezählt wird nur bei echten Anfragen, nicht beim Build. Sonst würde die Zahl beim Build einmal
festgeschrieben.

| Aktion                            | Wird gezählt? | Neues Zitat? |
| --------------------------------- | ------------- | ------------ |
| Seite öffnen oder neu laden       | ja            | ja           |
| Seite in einem zweiten Tab öffnen | ja            | ja           |
| Button „Neues Zitat“ klicken      | nein          | ja           |

Gezählt werden also Seitenaufrufe, nicht Personen.

## Klick auf „Neues Zitat“

Es wird nur der Zitatbereich neu geladen, nicht die ganze Seite. Der Button ist währenddessen
gesperrt. Der Browser fragt unsere eigene Route `/api/quote` an, die das Zitat mit demselben Code
holt wie beim ersten Laden. Die Besucherzahl bleibt gleich.

## Wenn etwas schiefgeht

Ist die Chuck-Norris-API nicht erreichbar, erscheint ein Hinweis und man kann es mit dem Button
erneut versuchen. Klappt nur das Nachladen nicht, bleibt das alte Zitat stehen.

Hat die Datenbank ein Problem, steht im Footer „nicht verfügbar“. Der Rest der Seite funktioniert
normal.
