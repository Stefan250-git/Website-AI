# Coaching-Erweiterung – Prüf- und Abschlussbericht

Prüftag: 08.12.2026, Europe/Berlin. Geprüft wurde der lokale Entwicklungsstand auf `coaching-ausbau-2026-12-08`, ausgehend von `5d01c74`. Keine Veröffentlichung, kein Push und kein Merge auf `main`.

## Ergebnis

Technische und redaktionelle Umsetzung abgeschlossen; vollständige Abnahme offen. Im automatisiert und redaktionell geprüften Umfang wurden nach den Korrekturen keine Fehler gefunden. Die visuelle Desktop-/Mobilabnahme und die unten genannten Freigaben stehen aus. Die E-Mail-Adresse trägt der Auftraggeber später ein.

## Geänderte Dateien

| Datei | Änderung |
|---|---|
| [coaching.html](../coaching.html) | Alle gelieferten Themen unterhalb des vorhandenen Banners, Textfluss mit Akkordeons, FAQ und eigener Coachingkontakt. |
| [coaching.css](../assets/css/coaching.css) | Ausschließlich neue Coachinginhalte; vorhandene CI-Variablen, H2-Typografie und Breakpoints. |
| [coaching-kontakt.js](../assets/js/coaching-kontakt.js) | Nutzt SITE_CONFIG.contact und dieselben Transportarten wie der KI-Kontakt. Keine neuen Dienste und kein Browser-Speicher. |
| [check-coaching.mjs](../scripts/check-coaching.mjs) | Wiederholbare Inhalts-, Bestands-, Sicherheits-, Link- und Kontaktprüfung ohne externen Versand. Aufruf: node scripts/check-coaching.mjs. |
| [coaching-inhalte.md](coaching-inhalte.md) | Unveränderte redaktionelle Grundlage aus dem Implementierungsauftrag. |
| [coaching-umsetzung.md](coaching-umsetzung.md) | Sicherungen, Entwicklungsstufen, Bestandsaufnahme und Freigaben. |
| Dieser Bericht | Prüfmethoden, Grenzen, Befunde und Rücknahme. |

## Durchgeführte Prüfungen

- Redaktioneller Durchgang 1: Alle Abschnitte mit der bereitgestellten Grundlage verglichen. Enthalten sind sieben Einstiegsfragen, vier Zielgruppen, sechs Themenfelder, Unternehmensanlässe, vier Arbeitsschritte und sechs FAQ. Zwei zusammengehörige Kurzabsätze wurden verbunden; eine FAQ-Antwort wurde ohne Änderung ihrer Aussage lesbarer formuliert. Der Bannerclaim bleibt wörtlich erhalten.
- Redaktioneller Durchgang 2: Sichtbare Texte erneut auf Sie-Form, Wiederholungen, Werbefloskeln, Erfolgsversprechen, therapeutische Aussagen und erfundene Leistungsangaben gelesen. Healthcare wird im Text als Gesundheitswirtschaft eingeordnet. Anlassfragen, Themenbeispiele und FAQ erfüllen unterschiedliche Funktionen; keine wesentlichen Inhalte wurden wegen dieser Überschneidungen gestrichen. Keine fremden Coachingtexte oder neuen Bilder übernommen. Eine externe Plagiatsvollprüfung fand nicht statt.
- Automatisierter Inhaltsabgleich: 131 Text-/Inhaltsabgleiche gegen die verbindliche Grundlage erfolgreich; keine sichtbare Abschnittsnummerierung, genau eine H1 und keine verbotenen Formulierungen aus dem Auftrag.
- Bestandsschutz: Header-/Logo-Markup, Banner und Footer mit dem Ausgangsstand verglichen. Nur die beiden Kontaktziele im Header/Banner führen jetzt auf #coaching-kontakt. Gemeinsame Stile, Hintergrunddatei, Zertifikat, Zertifikats-Skript, KI-Dateien und bestehende Kontaktkonfiguration sind über Git unverändert nachgewiesen. Das ist ein Quellstandvergleich; ein erneuter KI-Laufzeittest wurde nicht durchgeführt.
- Sicherheit und Verlinkung: CSP unverändert, noindex/nofollow erhalten, keine Inline-Skripte oder Ereignisattribute ergänzt. 19 lokale Link-/Dateiziele sowie IDs, Formularlabels, ARIA- und Popover-Verweise geprüft. Syntax aller in Coaching eingebundenen JavaScript-Dateien geprüft.
- Kontakt, isolierte Ausführung: Ohne Konfiguration bleibt das Formular verborgen und der bestehende Telefonkontakt sichtbar. Fehlerhafte Pflichtfelder verhindern das Vorbereiten/Senden und setzen den Fokus auf das erste Fehlerfeld. E-Mail-Modus erzeugt die Coaching-Betreffzeile und erklärt ausdrücklich, dass noch nichts versendet wurde. Simulierte HTTP-Erfolgs- und Fehlerantworten getestet: nur Erfolg setzt das Formular zurück; Fehler erhält Eingaben. Keine KI-Checkdaten oder Termine werden angehängt. Es gab keinen echten Versand, keine echte E-Mail-Navigation und keinen Telefonanruf.
- Barrierearme Grundlage: Semantische Abschnitte, H2/H3, native details/summary, beschriftete Felder, Pflichtfeldhinweise, Fokusregeln und Live-Status vorhanden. Keine vollständige WCAG-/Screenreader-Abnahme behauptet.

## Nicht durchführbare Prüfungen

Die visuelle Prüfung der lokalen Seite über Microsoft Edge wurde versucht. Der Browserzugriff über die Browser-Schnittstelle war nicht verfügbar; die native Interaktion endete mit Zeitüberschreitungen und der Meldung, dass das Fenster minimiert sei. Auch der Wiederanlauf über die dokumentierte App-Funktion lief in eine Zeitüberschreitung.

Damit nicht geprüft: tatsächliche Darstellung des fertigen Inhalts auf Desktop und Mobilgeräten, reale Umbrüche und Überlagerungen, tatsächliche Tastaturbedienung/Screenreader-Ausgabe und die Zertifikats-Vergrößerung in der erweiterten Seite. Vor Abnahme sind mindestens 320, 390, 768 und 1440 Pixel sowie alle Textabschnitte und der Kontaktanker anzusehen. Die unveränderten Dateien und die statischen Zugänglichkeitsprüfungen ersetzen diese Sichtprüfung nicht.

## Offene Befunde und Freigaben

| ID | Priorität / Evidenz | Fundstelle und Istzustand | Nächster Schritt / Abnahmekriterium | Status |
|---|---|---|---|---|
| QA-001 | P1 / nachgewiesen | assets/js/config.js: Empfängeradresse und Endpunkt leer. Auftraggeber trägt E-Mail später ein. | Bestätigte Empfangsadresse ergänzen; anschließend E-Mail-Vorbereitung bzw. echten Zustellweg freigegeben prüfen. Bis dahin steht der Telefonkontakt bereit. | Versand offen; transparenter Ausweichweg umgesetzt |
| QA-002 | P1 / fehlender Nachweis | coaching.html: Aussage zur Coachingausbildung und vorhandenes Badge stammen aus dem Auftrag. Ein Abschlussdokument wurde nicht geprüft. | Tatsächlichen Abschluss, Bezeichnung und Badge-Nutzungsrecht vor Veröffentlichung bestätigen. Keine weiteren Qualifikationen ergänzt. | Freigabe offen |
| QA-003 | P1 / nachgewiesen | impressum.html: E-Mail-Platzhalter DEINE-EMAIL@ADRESSE.DE. § 5 DDG nennt die elektronische Postadresse ausdrücklich. | E-Mail-Adresse einsetzen; tatsächliche Anbieter-/Tätigkeitsangaben und gegebenenfalls zusätzliche Angaben fachlich prüfen. Keine neuen Berufs- oder Registerpflichten pauschal behaupten. | Vor Veröffentlichung zu vervollständigen |
| QA-004 | P1 / nachgewiesen | datenschutz.html: offene Verantwortlichen-/Empfängerangaben und alternative Versandbeschreibungen. Coaching wird noch nicht ausdrücklich als Anfragezweck benannt. | Coachinganfragen ergänzen und mit dem tatsächlichen Verfahren abgleichen: Zweck, Rechtsgrundlage, Empfänger, Speicherung/Löschung, Rechte und gegebenenfalls Auftragsverarbeitung. Den Hinweis auf KI-Checkdaten nicht auf das Coachingformular übertragen. Rechtliche Prüfung erforderlich. | Freigabe offen; globale Seite bewusst nicht verändert |
| QA-005 | P1 / nicht geprüft | Fertige lokale Desktop-/Mobilansicht und Interaktionen. Browserwerkzeug konnte den Test nicht abschließen. | Sichtprüfung der genannten Größen, Textabschnitte, Kontaktanker und Zertifikatsansicht; Befunde danach gegebenenfalls korrigieren. | Abnahme offen |

Die P1-Einstufungen betreffen eine spätere verlässliche Veröffentlichung, nicht einen nachgewiesenen Fehler der neuen Inhalte. noindex bleibt erhalten; es wird keine rechtliche Freigabe erteilt.

### Konkreter rechtlicher Ergänzungsbedarf

Das Coachingangebot benötigt keine erfundene zusätzliche Berufsbezeichnung im Impressum. Die bestehenden Anbieterinformationen müssen jedoch vollständig sein. Welche beruflichen, steuerlichen oder verbraucherrechtlichen Informationen im konkreten Geschäft erforderlich sind, hängt vom tatsächlichen Status und Vertragsabschluss ab und bleibt fachlich zu klären.

Für die Datenschutzerklärung ist insbesondere zu dokumentieren, dass die Coachinganfrage Name, E-Mail und gewähltes Thema sowie optional Unternehmen, Telefon und Nachricht umfasst. Das Formular fordert keine Gesundheitsdaten an. Bei einer Nachricht über das eigene E-Mail-Programm findet der Versand erst durch die anfragende Person dort statt. Falls später stattdessen ein Dienst eingerichtet wird, müssen dessen Empfänger-/Vertrags- und Übermittlungsangaben vorher ergänzt werden. Es werden hier keine Aufbewahrungsfrist oder Rechtsgrundlage ohne Abgleich mit der tatsächlichen Verarbeitung festgelegt.

Gelesene Quellen am 08.12.2026: [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html) sowie die [behördliche Erläuterung zu Informationspflichten nach Art. 13 DSGVO](https://www.datenschutz.sachsen.de/informationspflichten.html). Der direkte EUR-Lex-Abruf und ein alternativer BMF-Abruf waren nicht zugänglich. Die Prüfung umfasst damit die benannten Informationslücken, keine umfassende juristische Abnahme.

## Commits und Rücknahme

| Stufe | Commit | Inhalt |
|---|---|---|
| 1 | c79afa0 | Sicherung, redaktionelle Grundlage und Freigabepunkte |
| 2 | aaeaf41 | Anliegen, Zielgruppen und berufliche Themen |
| 3 | b71c842 | Haltung, Erfahrung, Zusammenarbeit und FAQ |
| 4 | b2b1eeb | Coachingkontakt über vorhandene Konfiguration |
| 5 | 80f9ec8 | Prüfskript, Abschlussprüfung und Bericht |

Jede Entwicklungsstufe ist separat rücknehmbar. Abhängige Änderungen in umgekehrter Reihenfolge mit git revert zurücknehmen. main bleibt auf 5d01c74. Nicht versionierte IDE-Notizen wurden nicht verändert.
## Nachtrag: Textfluss über feststehendem Hintergrund

Auf Wunsch vom 08.12.2026 laufen alle Coachingtexte direkt sichtbar über dem bestehenden Lounge-Hintergrund. Die bisher 16 aufklappbaren Zielgruppen-, Themen- und FAQ-Bereiche sind jetzt offene Textabschnitte. Der Hintergrund bleibt über die unveränderte feste Ebene in einstieg.css stehen. Deckende Abschnittsfarben entfallen; weiße Frames mit 84 Prozent Deckkraft halten den Text lesbar und lassen das Bild durchscheinen. Kein zusätzlicher Weichzeichner auf den Frames. Banner, Header, Footer und Zertifikatsfunktion bleiben erhalten.

Rücksprungpunkt vor dieser Änderung: coaching-ausbau-stand-2026-12-08 (80f9ec8). Zusätzliche Sicherung: C:/Users/Hansen/AppData/Local/Temp/Website-AI-Coaching-vor-textfluss-20261208-151442.zip. Die bisherigen Freigabe- und Prüfgrenzen gelten weiterhin.

Die automatisierten Inhalts-, Bestands- und Kontaktprüfungen wurden nach der Flow-Änderung erneut bestanden. Zusätzlich wird geprüft, dass kein Coachingtext mehr in einem details-Element verborgen ist. Der erneute Browserversuch wurde durch das Werkzeug wegen nicht sicher erkannter aktiver URL beendet; das tatsächliche Scrollverhalten und die finale Desktop-/Mobilansicht sind weiterhin nicht visuell abgenommen.

## Korrektur: Akkordeons und breite Überschriften

Auf erneuten Wunsch vom 08.12.2026 sind die 16 Aufklappbereiche wiederhergestellt: vier Zielgruppen, sechs Themen und sechs FAQ. Native details-Gruppen erlauben pro Gruppe einen geöffneten Bereich und funktionieren ohne zusätzliches Skript. Der Text bleibt über dem feststehenden Bild; transparente weiße Frames bleiben erhalten. Die Abschnittsüberschriften stehen jetzt über die ganze Framebreite statt in einer schmalen linken Spalte. Automatische Silbentrennung und Worttrennungen sind für Überschriften deaktiviert; Umbrüche erfolgen nur zwischen Wörtern. Auf kleinen Bildschirmen sind die Überschriften entsprechend angepasst. Die vorherige Aussage, alle Inhalte seien direkt aufgeklappt, ist durch diese Korrektur ersetzt.
