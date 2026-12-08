# Coaching: Lesefluss und grafischer Abgleich

Stand: 08.12.2026, Europe/Berlin. Beauftragte Umsetzung der UX-Prüfung, Ausgangscommit `ca498a9`.

## Umgesetzte Punkte

| Prüfpunkt | Vorher | Jetzt / Nachweis |
|---|---|---|
| Absatzabstand | 20 px, viele einzeln abgesetzte Sätze | 14 px; zusammengehörige Sätze bei Zielgruppen, Praxiserfahrung und Ablauf verbunden. |
| Listenabstände | Je Zeile 12 px vertikaler Innenabstand und zwischen Zeilen 12 px Außenabstand | Jeweils halbiert; grüne CI-Farbe und Gewicht 600 erhalten. |
| Geschlossene Akkordeons | 40 px Innenabstand plus mindestens 44 px Summary | 24 px Innenabstand plus mindestens 44 px Summary; alle 16 nativen Akkordeons mit bisherigen Gruppen erhalten. |
| Inhaltsrahmen | Bis 40 px Außenabstand je Seite, innen bis 56 px | Bis 28 px Außenabstand je Seite und innen bis 40 px; transparenter Weißton, Linien, Rundung und Hintergrund erhalten. |
| Lesebreite | Fließtext ohne Breitenlimit | Längere Absätze und Listen auf 90ch begrenzt; Rahmen und Überschriften nutzen weiter die breite Fläche. Zeilenhöhe bleibt erhalten. |
| Textmenge | Wiederholungen in Einstieg, Zielgruppen, Branchenbezug und Coachingverständnis | Gezielt gekürzt; Branchenbezug sprachlich korrigiert, Qualifikation und alle FAQ erhalten. Die Inhaltsquelle sinkt von 1478 auf 1364 durch Leerraum getrennte Wörter, einschließlich ihrer Markdown-Metatexte. |
| Abschluss | Zwei direkt aufeinanderfolgende Bereiche für Erstgespräch und Kontakt | Ein Kontaktblock mit Einladung, einem zentralen Anfragebutton und Telefonnummer. Das alte Sprungziel `coaching-gespraech` bleibt erreichbar. |
| Orientierung | Kein Verweis auf Inhalte unterhalb des ersten Bildschirms | Link „Mehr über Coaching ↓“ führt zum ersten Inhaltsrahmen. Dieser beginnt weiter unterhalb der ersten Ansicht. |
| Coaching-Kontaktbuttons | Eigenständige flache `.portal-contact`-Darstellung | Zusätzlich die gemeinsamen Klassen `.btn.btn-primary`; dadurch dieselben Glanzverläufe, Innenkanten, Schatten und Hover-/Aktivzustände wie bei KI und Einstieg. Das bisherige CI-Grün bleibt erhalten. |
| Kontakt-Vorauswahl | `einstieg.js` überschrieb alle Zielparameter durch Parameter der aktuellen Seite | Nur fehlende Parameter werden ergänzt. Das Linkziel behält `thema=coaching` und seine Versionskennung. |

## Grafischer Abgleich mit KI

Die gemeinsame `styles.css` liefert auf beiden Seiten Schriftfamilie, Farbtokens, Logo, Headercontainer, Headerhöhe, Typografie, Buttonschimmer und die drei Schattenzustände. Diese Regeln wurden direkt verglichen. KI und Coaching wurden in der lokalen Browseransicht nacheinander angesehen; Logoausrichtung und Glasbuttons beobachtet. Die Coaching-Buttons bleiben grün, die KI-Anfrage dunkelblau. Coaching behält das gewünschte feste Lounge-Bild und transparente Inhaltsrahmen.

## Prüfungen und Grenzen

Gesamturteil: Umsetzung im automatisiert und am Desktop geprüften Umfang erfüllt; **mobile Sichtabnahme weiterhin offen**.

- `node scripts/check-coaching.mjs`: 116 Abgleiche mit der aktualisierten Inhaltsquelle, lokale Ziele, ARIA, Header/Claim/Footer/Sicherheit und alle 16 Akkordeons bestanden.
- `node scripts/check-kontakt.mjs`: bisherige gemeinsame Kontaktfälle und neu ergänzte Regressionstests für `einstieg.js` bestanden. Getestet wurden konkurrierende Themen-/Versionsparameter, ergänzte Zugangsparameter, Links ohne Query sowie alte KI-Sprungziele. Kein echter Versand.
- `git diff --check` und JavaScript-Syntaxprüfung bestanden.
- Lokale Browseransicht: `http://127.0.0.1:8776/coaching.html?v=20261208-2#coaching-anliegen`, Screenshotgröße 1920 × 1032 Bildpunkte. Kompaktere Aufzählung, begrenzte Textbreite, Glasbutton im Kopf und im Hero sowie der neue Weiterleselink sichtbar.
- Tatsächlicher Klick auf den Coaching-Kontaktbutton führte zu `ki.html?thema=coaching&v=kontakt-1#kontakt`. In der AX-Ansicht und im Screenshot war „Coaching für mich“ ausgewählt.
- Eine mobile Viewportgröße konnte in dieser Runde nicht zuverlässig eingestellt werden. Deshalb keine Behauptung einer geprüften mobilen Darstellung. Die vorhandenen mobilen Regeln wurden im Quellcode kontrolliert.

Vorheriger Stand für Rücksprünge: Git-Commit `ca498a9`; zusätzliche betroffene Dateisicherung im lokalen TEMP-Verzeichnis vor Beginn der Änderungen angelegt.

## Nachkorrektur: volle Textbreite

Auf ausdrücklichen Nutzerwunsch wurde die Begrenzung auf 90ch wieder entfernt. Absätze und Aufzählungen nutzen die verfügbare Breite innerhalb der weißen Felder. Zeilen brechen abhängig von der Fensterbreite natürlich um; es werden keine festen Umbrüche oder erzwungenen einzeiligen Absätze eingeführt. Die verdichteten vertikalen Abstände bleiben erhalten. Stylesheet-Version 9, Startseitenlink `coaching-ux-2`.
