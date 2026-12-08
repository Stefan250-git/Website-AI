import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const baseline = "5d01c74";
const html = fs.readFileSync("coaching.html", "utf8");
const original = execFileSync("git", ["show", baseline + ":coaching.html"], { encoding: "utf8" });
const normalize = text => text.replace(/\s+/g, " ").trim();
const visible = text => normalize(text.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">"));
const fragment = (text, expression) => normalize(text.match(expression)?.[0] || "");
assert.equal(fragment(html, /<header[\s\S]*?<\/header>/), fragment(original, /<header[\s\S]*?<\/header>/).replace('href="ki.html#kontakt"', 'href="#coaching-kontakt"'));
assert.equal(fragment(html, /<section class="coaching-intro"[\s\S]*?<\/section>/), fragment(original, /<section class="coaching-intro"[\s\S]*?<\/section>/).replace('href="ki.html#kontakt"', 'href="#coaching-kontakt"'));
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

// Die KI-Dateien bleiben unverändert; Coaching und Einstieg sind zur Bearbeitung freigegeben.
const oldFiles = execFileSync("git", ["ls-tree", "-r", "--name-only", "-z", baseline], { encoding: "utf8" }).split("\0").filter(Boolean);
const frozenChanges = execFileSync("git", ["diff", "--name-only", baseline, "--", ...oldFiles.filter(file => !["coaching.html", "index.html", "assets/css/einstieg.css"].includes(file))], { encoding: "utf8" });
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

// Kontakttransport ohne Browsernavigation, echten Versand oder externe Verbindung ausführen.
const script = fs.readFileSync("assets/js/coaching-kontakt.js", "utf8");
function fixture(contact, ok = true) {
  const calls = [];
  const fields = Object.fromEntries(["name", "email", "company", "phone", "message", "topic", "privacy"].map(name => [name, {
    name, value: name === "topic" ? "coaching" : "Test", type: name === "privacy" ? "checkbox" : "text", valid: true,
    events: {}, attrs: {}, addEventListener(event, fn) { this.events[event] = fn; }, checkValidity() { return this.valid; },
    setAttribute(key, value) { this.attrs[key] = value; }, removeAttribute(key) { delete this.attrs[key]; }, focus() { this.focused = true; }
  }]));
  fields.topic.options = [{ text: "Coaching für mich" }];
  fields.topic.selectedIndex = 0;
  const button = { disabled: false, textContent: "" };
  const form = { hidden: true, events: {}, elements: fields, resets: 0, querySelector() { return button; }, addEventListener(name, fn) { this.events[name] = fn; }, reset() { this.resets++; } };
  const nodes = { "coaching-contact-form": form, "coaching-contact-unavailable": { hidden: false }, "coaching-contact-transport": {}, "coaching-form-status": {} };
  for (const name of ["name", "email", "privacy"]) nodes["coaching-" + name + "-error"] = {};
  const document = { getElementById(id) { return nodes[id]; } };
  const window = { SITE_CONFIG: { contact }, location: { href: "" } };
  class TestData extends Map { constructor() { super(Object.entries(fields).map(([name, field]) => [name, field.value])); } }
  vm.runInNewContext(script, { window, document, FormData: TestData, fetch: async (url, options) => { calls.push({ url, options }); return { ok }; } });
  return { nodes, form, fields, button, window, calls, submit() { form.events.submit({ preventDefault() {} }); } };
}
const unset = fixture({});
assert(unset.form.hidden);
assert(!unset.nodes["coaching-contact-unavailable"].hidden);
assert.equal(unset.calls.length, 0);
const mail = fixture({ email: "test@example.invalid" });
assert(!mail.form.hidden);
mail.fields.name.valid = false;
mail.submit();
assert(mail.fields.name.focused);
assert.equal(mail.window.location.href, "");
mail.fields.name.valid = true;
mail.submit();
assert(mail.window.location.href.startsWith("mailto:test@example.invalid?"));
assert(decodeURIComponent(mail.window.location.href).includes("Coachinganfrage: Coaching für mich"));
assert(mail.nodes["coaching-form-status"].textContent.includes("noch nicht versendet"));
assert.equal(mail.calls.length, 0);
assert.equal(mail.form.resets, 0);
for (const ok of [true, false]) {
  const post = fixture({ formEndpoint: "/test-kontakt" }, ok);
  post.submit();
  assert(post.button.disabled);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(post.calls.length, 1);
  assert.equal(post.calls[0].options.body.get("bereich"), "Coaching");
  assert.equal(post.calls[0].options.body.get("topic"), "Coaching für mich");
  assert(!post.calls[0].options.body.has("ki_check"));
  assert(!post.button.disabled);
  assert.equal(post.form.resets, ok ? 1 : 0);
  assert(post.nodes["coaching-form-status"].textContent.includes(ok ? "eingegangen" : "nicht gesendet"));
}
console.log(`PASS: ${contentChecks} Inhaltsabgleiche, ${linkChecks} lokale Ziele, Header/Banner/Footer/Sicherheit, unveränderte KI-Dateien und Kontaktfälle ohne echten Versand.`);
