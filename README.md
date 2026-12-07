# Website-AI

## Einstieg ab Dezember 2026

- `index.html`: Auswahl zwischen Coaching und KI/AI.
- `coaching.html`: Coaching mit dem freigegebenen Claim.
- `ki.html`: bisherige vollständige KI-Startseite mit allen Funktionen und Unterseiten.
- `assets/css/einstieg.css` und `assets/js/einstieg.js`: ausschließlich für den neuen Einstieg und Coaching.

Bestehende Direktlinks wie `index.html#kontakt` oder `/#unternehmen` werden zum jeweiligen Abschnitt auf `ki.html` weitergeleitet. Interne KI-Links zeigen direkt auf `ki.html`. Vorhandene URL-Parameter werden beim Wechsel in den KI-Bereich übernommen.

## Zur Ursprungsversion zurückkehren

Der unveränderte Stand vor dem Einstieg ist mit `vor-einstiegsseite-2026-12-07` markiert (Commit `38442af`). Der Einstieg wird als eigener Commit mit dem Titel „Einstiegsseite für Coaching und KI/AI vorschalten“ gespeichert. Um ihn zurückzunehmen, diesen Commit mit `git revert <Commit-ID>` rückgängig machen und den Revert pushen. Dadurch wird die bisherige `index.html` samt ursprünglicher Verlinkung wiederhergestellt; die bestehende Git-Historie bleibt erhalten.
