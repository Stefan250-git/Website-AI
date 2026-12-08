# Gemeinsamer Kontakt für Coaching und KI

Stand: 08.12.2026, Europe/Berlin. Nachfolgeauftrag zur bisherigen getrennten Coaching-Kontaktlösung. Die historischen Coaching-Umsetzungsberichte beschreiben den früheren Stand.

## Umsetzung

Der vorhandene Bereich `ki.html#kontakt` ist die zentrale Kontaktstelle. Der Kontaktbutton der Startseite führt dorthin. Die Coaching-CTAs führen mit `thema=coaching` und Versionskennung dorthin; alte Links auf `coaching.html#coaching-kontakt` erreichen weiterhin einen Hinweis mit direktem Absprung und Telefonnummer. Das zweite Coaching-Formular und sein separates Skript wurden entfernt.

Die sieben Themen: Coaching für mich, Coaching für Mitarbeitende/Führungskräfte, KI für Unternehmen, KI für Bildungsträger, KI im Alltag, erste KI-Orientierung sowie offenes/anderes Anliegen. Die bestehenden KI-CTAs und der KI-Check wählen weiterhin ihre passenden Themen vor.

Antwortweg: E-Mail oder Rückruf. Erforderlich sind die Themenwahl, der Antwortweg, die dafür benötigte Kontaktangabe und die bestehende Datenschutzbestätigung. Name, Organisation und Nachricht sind freiwillig. Ein Rückruf-Wunschtermin schaltet auf telefonische Antwort um; er stellt keine Buchung dar. Auch ohne genaue Einordnung ist eine Anfrage möglich.

Die Texte laden zu einer kurzen ersten Kontaktaufnahme ein. Persönliche Coachingdetails, Gesundheitsdaten, Angaben über andere Personen und vertrauliche Unternehmensinformationen werden nicht abgefragt. Es werden keine unbelegten Verschlüsselungs-, Vertraulichkeits- oder Antwortzeitgarantien gegeben. Der vertrauliche Rahmen wird im Gespräch geklärt.

Ein vorhandenes KI-Check-Ergebnis erscheint ausschließlich bei KI-Themen, wird angezeigt und nur nach ausdrücklichem Anhaken übertragen. Bei Themenwechsel wird der Haken entfernt. Bei Coaching und offenen Anliegen wird kein KI-Ergebnis beigefügt. Formularinhalte werden nicht in localStorage/sessionStorage gespeichert; die bestehende KI-Check-/Termin-Speicherung bleibt bestehen.

## Aktuelle Versandkonfiguration

`SITE_CONFIG.contact.email` und `formEndpoint` sind auf ausdrücklichen früheren Wunsch weiterhin leer. Deshalb bleiben die Eingaben, der Sende-Button und die Terminauswahl gesperrt. Der Hinweis steht vor den Eingaben, die Telefonnummer ist direkt anklickbar. Auch ein programmgesteuertes Submit löst keinen Versand aus. Ohne JavaScript ist ebenfalls kein Versand möglich.

Für die spätere Aktivierung genügt technisch die bestehende Kontaktkonfiguration. Vorher ist der Kontaktabschnitt der Datenschutzerklärung an den tatsächlich gewählten Transport/Empfänger anzupassen; aktuell beschreibt er den deaktivierten Zustand. Andere bestehende rechtliche Platzhalter und Rechtsgrundlagen wurden nicht als geprüft oder freigegeben erklärt.

Beim E-Mail-Weg lautet der Button „E-Mail vorbereiten“. Es wird ausdrücklich erklärt, dass die Anfrage noch nicht versendet wurde und im eigenen E-Mail-Programm geprüft und abgesendet werden muss. Beim POST-Weg wird Erfolg erst nach erfolgreicher Serverantwort angezeigt. Fehler erhalten die Eingaben. Wunschtermintexte versprechen keine automatische Bestätigung.

## Prüfung

Gesamturteil: **Abnahme offen für die mobile Sichtprüfung und den später einzurichtenden echten Versand.** Im automatisiert geprüften Umfang keine Fehler gefunden. Es wurde keine echte Anfrage gesendet.

| ID | Priorität | Befund / Soll | Nachprüfung |
|---|---|---|---|
| KON-01 | P1 | Zuvor nur KI-Themen und separates Coaching-Formular; erforderlich ist ein gemeinsamer Kontakt. | Behoben: ein Formular, Coaching-Vorauswahl, bestehende KI-CTAs, anklickbare Ziele geprüft. |
| KON-02 | P1 | Zuvor war der Versand erst nach Ausfüllen als nicht eingerichtet erkennbar. | Behoben: sichtbarer Hinweis vor den Feldern, disabled als HTML-Grundzustand, Telefonalternative, kein Versand bei leerer Konfiguration getestet. |
| KON-03 | P1 | Gespeichertes KI-Check-Ergebnis wurde zuvor automatisch angehakt. | Behoben: ausdrückliche Auswahl nur bei KI-Themen; Ausschluss bei Coaching und nach Themenwechsel getestet. |
| KON-04 | P2 | Unternehmens- und Kontaktpflichten passten nicht für private Coaching-Anliegen. | Behoben: Organisation/Name freiwillig, E-Mail oder Rückruf, wechselnde Pflichtmarker, Fehlerfokus und Eingabenerhalt geprüft. |
| KON-05 | P2 | Schmale Darstellung und reale Transportzustellung. | Nicht abschließend geprüft: Browserprüfung per physischem Escape beendet; kein realer Versandweg konfiguriert. |

Automatisiert: `node scripts/check-kontakt.mjs`, `node scripts/check-coaching.mjs`, JavaScript-Syntaxprüfung, `git diff --check`. Getestet wurden lokale Ziele, ARIA-Ziele, doppelte IDs, deaktivierter Ausgangszustand, gültige/ungültige URL-Vorauswahl, KI-CTA-Vorauswahl, Pflichtfeldwechsel, fehlende Kontaktangaben, KI-Anhang inklusive gesperrtem Browserspeicher, POST-Erfolg/-Fehler und E-Mail-Vorbereitung. Transportaufrufe und Testdaten ausschließlich in einer isolierten VM ohne Netzwerk. Der Vergleich mit Commit `a34c1b9` bestätigt unveränderte KI-Angebotsinhalte und unveränderte übrige Logik von `main.js` außerhalb des ausgelagerten Kontaktblocks. Coaching-Inhalte und die 16 Akkordeons sind weiterhin vollständig.

Browser: Lokale Vorschau `http://127.0.0.1:8776/ki.html?thema=coaching#kontakt` in Edge geöffnet, AX-Zustand und Screenshot kontrolliert (Fensteraufnahme 1295 × 717 Bildpunkte). Vorauswahl „Coaching für mich“, Kontakttexte, Telefonnummer, deaktivierte Felder und ausgeschlossener KI-Anhang beobachtet. Keine Aussage über getestete mobile Viewportmaße. Die weitere Browserprüfung wurde vom Nutzer per Escape beendet.

Inhaltliche Grundlage zur sparsamen Feldgestaltung: [TLfDI, 5. Tätigkeitsbericht 2022, Abschnitt 3.9, Seite 123](https://www.tlfdi.de/fileadmin/tlfdi/Infothek/Taetigkeitsberichte/5._Taetigkeitsbericht_2022.pdf#page=125). Die Quelle erläutert die Erforderlichkeit und Transparenz von Kontaktpflichtfeldern. Dies ersetzt keine rechtliche Gesamtfreigabe der Website.
