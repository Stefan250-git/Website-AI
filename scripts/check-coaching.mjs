import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";

const baseline = "5d01c74";
const html = fs.readFileSync("coaching.html", "utf8");
const original = execFileSync("git", ["show", baseline + ":coaching.html"], { encoding: "utf8" });
const normalize = text => text.replace(/\s+/g, " ").trim();
const visible = text => normalize(text.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">"));
const fragment = (text, expression) => normalize(text.match(expression)?.[0] || "");
const adaptedOriginal = original.replaceAll('class="portal-contact"', 'class="btn btn-primary portal-contact"').replaceAll('href="ki.html#kontakt"', 'href="ki.html?thema=coaching&amp;v=kontakt-1#kontakt"');
assert.equal(fragment(html, /<header[\s\S]*?<\/header>/), fragment(adaptedOriginal, /<header[\s\S]*?<\/header>/));
assert.equal(fragment(html.replace(/<a class="coaching-more"[\s\S]*?<\/a>/, ""), /<section class="coaching-intro"[\s\S]*?<\/section>/), fragment(adaptedOriginal, /<section class="coaching-intro"[\s\S]*?<\/section>/));
assert(html.includes('class="coaching-more" href="#coaching-anliegen"'));
assert.equal(fragment(html, /<footer[\s\S]*?<\/footer>/), fragment(original, /<footer[\s\S]*?<\/footer>/));
assert.equal(fragment(html, /<meta http-equiv="Content-Security-Policy"[^>]*>/), fragment(original, /<meta http-equiv="Content-Security-Policy"[^>]*>/));
assert(html.includes('content="noindex, nofollow"'));
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert(!/<h[123][^>]*>\s*\d+[.)]/.test(html));
assert(!/\son[a-z]+\s*=/i.test(html));
assert(!html.includes("**Button:"));
assert.equal((html.match(/<details class="coaching-detail"/g) || []).length, 16);
assert.equal((html.match(/name="coaching-zielgruppen"/g) || []).length, 4);
assert.equal((html.match(/name="coaching-themen"/g) || []).length, 6);
assert.equal((html.match(/name="coaching-faq"/g) || []).length, 6);
assert(!html.includes('href="ki.html#kontakt"'));

// Coaching, Einstieg und der beauftragte gemeinsame Kontaktbereich sind zur Bearbeitung freigegeben.
const oldFiles = execFileSync("git", ["ls-tree", "-r", "--name-only", "-z", baseline], { encoding: "utf8" }).split("\0").filter(Boolean);
const frozenChanges = execFileSync("git", ["diff", "--name-only", baseline, "--", ...oldFiles.filter(file => !["coaching.html", "index.html", "assets/css/einstieg.css", "assets/js/einstieg.js", "ki.html", "datenschutz.html", "assets/js/main.js", "assets/js/termine.js", "assets/js/coaching-kontakt.js"].includes(file))], { encoding: "utf8" });
assert.equal(frozenChanges.trim(), "", "Unexpected changes outside the coaching page: " + frozenChanges);

// Inhaltliche Vollständigkeit gegen die verbindliche, lokal gesicherte Quelle.
const source = fs.readFileSync("docs/coaching-inhalte.md", "utf8");
const text = visible(html);
const editorialException = "Nein. Auch eine noch nicht eindeutig formulierte Fragestellung kann Ausgangspunkt für ein erstes Gespräch sein.";
let contentChecks = 0;
for (const block of source.split(/\r?\n\s*\r?\n/)) {
  const clean = block.trim();
  if (!clean || clean.startsWith("# Verbindliche") || clean.startsWith("Bestehender Bannerclaim") || clean === "---" || clean.startsWith("**Button:")) continue;
  if (clean === editorialException) {
    assert(text.includes("Ein konkretes Coachingziel müssen Sie dafür nicht mitbringen."));
    continue;
  }
  const lines = clean.startsWith("- ") ? clean.split(/\r?\n/) : [clean];
  for (const line of lines) {
    const expected = normalize(line.replace(/^#{1,3} /, "").replace(/^- /, "").replace(/\*\*/g, ""));
    assert(text.includes(expected), "Missing source content: " + expected);
    contentChecks++;
  }
}
const banned = ["Potenziale entfalten", "Klarheit schaffen", "Nachhaltigen Erfolg erzielen", "Das nächste Level erreichen", "Gemeinsam wachsen", "Die beste Version Ihrer selbst"];
for (const phrase of banned) assert(!text.toLowerCase().includes(phrase.toLowerCase()), "Forbidden phrase: " + phrase);

// Lokale Ziele, Beschriftungen und ARIA-Verweise prüfen.
let linkChecks = 0;
for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const href = match[1];
  if (/^(?:[a-z]+:|\/\/)/i.test(href)) continue;
  const [pathname, hash] = href.split("#");
  const target = pathname.split("?")[0] || "coaching.html";
  assert(fs.existsSync(target), "Missing local target: " + href);
  if (hash && target.endsWith(".html")) assert(fs.readFileSync(target, "utf8").includes('id="' + hash + '"'), "Missing anchor: " + href);
  linkChecks++;
}
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate IDs");
for (const match of html.matchAll(/(?:for|aria-labelledby|aria-describedby|popovertarget)="([^"]+)"/g)) {
  for (const id of match[1].split(/\s+/)) assert(ids.includes(id), "Missing accessible target: " + id);
}
for (const match of html.matchAll(/<script[^>]+src="([^"?]+)[^"]*"/g)) execFileSync(process.execPath, ["--check", match[1]]);

// Nur ein aktives Formular: Coaching führt mit Vorauswahl zum gemeinsamen KI-Kontaktbereich.
assert(!html.includes('id="coaching-contact-form"'));
assert(!html.includes('src="assets/js/coaching-kontakt.js'));
assert(html.includes('href="ki.html?thema=coaching&amp;v=kontakt-1#kontakt"'));
console.log(`PASS: ${contentChecks} Inhaltsabgleiche, ${linkChecks} lokale Ziele, Coaching-Header/Banner/Footer/Sicherheit und zentraler Kontaktabsprung.`);
