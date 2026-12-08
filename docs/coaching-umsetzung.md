# Coaching-Erweiterung – Entwicklungsstand

Stand: 08.12.2026, Europe/Berlin. Nur lokale Entwicklung; kein Merge und kein Push.

## Sicherung und Umfang

- Ausgangsstand: 5d01c74, Branch main.
- Arbeitsbranch: coaching-ausbau-2026-12-08.
- Vollständige Sicherung der versionierten und nicht ignorierten lokalen Dateien einschließlich der beiden unversionierten IDE-Notizen: C:/Users/Hansen/AppData/Local/Temp/Website-AI-vor-Coaching-20261208-143935.zip (80 Dateien).
- Redaktionelle Grundlage: [coaching-inhalte.md](coaching-inhalte.md), vom Auftraggeber bereitgestellt.
- Unverändert zu erhalten: Header und Logo, Coachingbanner mit Claim und Hintergrund, Footer mit Zertifikat, gemeinsame CSS-Regeln, KI-Seiten und KI-Funktionen, CSP und noindex.

## Fünf rücknehmbare Entwicklungsstufen

1. Sicherung, Bestandsaufnahme und redaktionelle Grundlage dokumentieren.
2. Anliegen, Zielgruppen, Healthcare, Themen und Personalentwicklung ergänzen; Stile ausschließlich auf Coaching begrenzen.
3. Coachingverständnis, Erfahrung, Zusammenarbeit, FAQ und Gesprächseinladung ergänzen; Texte zweimal prüfen.
4. Coachingkontakt innerhalb der vorhandenen Konfiguration ermöglichen; keine zusätzlichen Dienste.
5. Inhalt, Funktion, Darstellung und rechtliche Freigabepunkte prüfen und Abschlussbericht erstellen.

Vor jeder folgenden Entwicklungsstufe wird ein weiterer Dateisnapshot angelegt. Jeder Commit kann einzeln mit git revert zurückgenommen werden; abhängige Stufen sollten in umgekehrter Reihenfolge zurückgenommen werden. main bleibt unverändert.

## Bestandsaufnahme

- coaching.html enthält bisher Banner, Claim und Zertifikats-Footer; beide Kontaktlinks führen zu ki.html#kontakt.
- Das KI-Formular kennt nur die Themen Unternehmen und Bildungsträger. Seine Anhangs- und Terminlogik ist KI-spezifisch.
- SITE_CONFIG.contact.email und formEndpoint sind leer. Es gibt aktuell keinen konfigurierten Formularversand.
- Im Impressum steht eine Telefonnummer, aber die E-Mail-Adresse ist ein Platzhalter. Die Datenschutzerklärung enthält mehrere offene Platzhalter und alternative Transportbeschreibungen.
- Der Badge belegt die Aufschrift „Zertifizierter Coach“, ersetzt jedoch keinen geprüften Abschlussnachweis. Die vorhandene Darstellung wird auftragsgemäß erhalten.
- lounge.png ist bereits vom Auftraggeber freigegeben und eingebunden. Für die Erweiterung sind keine neuen Bilder erforderlich.

## Freigaben vor einer späteren Veröffentlichung

- Empfangsadresse oder bestehender Formular-Endpunkt bestätigen; keine Adresse erfinden.
- Coachingabschluss, genaue Abschlussbezeichnung und Recht zur Verwendung des vorhandenen Zertifikats bestätigen.
- Impressums-E-Mail vervollständigen und Anschrift, Tätigkeitsangaben sowie gegebenenfalls zusätzliche berufs-/steuerrechtliche Angaben bestätigen.
- Datenschutzhinweise mit dem tatsächlichen Kontaktverfahren, Verantwortlichen, Empfängern, Aufbewahrung und gegebenenfalls AV-Verträgen abgleichen. Gesundheitsdaten werden im Kontaktformular nicht angefordert.
- Vertragliche Vertraulichkeit, Grenzen, gegebenenfalls Widerrufs-/Verbraucherinformationen und Leistungsrahmen vor Vertragsabschluss fachlich prüfen lassen. Die Website nennt keine neuen Preise, Sitzungsdauer oder kostenlosen Leistungen.
- noindex bleibt aktiv. Dieser Entwicklungsstand ist keine rechtliche Freigabe und wird nicht automatisch veröffentlicht.

## Rechtsquellen für die Prüfung

- § 5 DDG: https://www.gesetze-im-internet.de/ddg/__5.html
- DSGVO, insbesondere Art. 5, 6, 9 und 13: https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679

Die Quellen werden für den Abgleich von Informationspflichten und Datenverarbeitung genutzt; sie bestätigen keine Rechtskonformität dieses Angebots.
