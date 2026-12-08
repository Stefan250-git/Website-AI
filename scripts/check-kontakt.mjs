import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const html = fs.readFileSync("ki.html", "utf8");
const script = fs.readFileSync("assets/js/kontakt.js", "utf8");
const labels = {
  "": "Bitte wählen", coaching: "Coaching für mich",
  "coaching-unternehmen": "Coaching für Mitarbeitende oder Führungskräfte",
  unternehmen: "KI für Unternehmen", bildungstraeger: "KI für Bildungsträger",
  "ki-alltag": "KI im Alltag", "ki-orientierung": "KI verstehen und einsetzen – erste Orientierung",
  offen: "Noch offen / anderes Anliegen"
};

// Alle lokalen Ziele und barrierefreien Beschriftungen im endgültigen HTML.
for (const file of ["ki.html", "coaching.html", "index.html"]) {
  const source = fs.readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, "Duplicate IDs: " + file);
  // Der bestehende KI-Check erzeugt seine Dialogüberschrift erst beim Öffnen.
  if (file === "ki.html") {
    assert(fs.readFileSync("assets/js/ki-check.js", "utf8").includes('id="check-title"'));
    ids.push("check-title");
  }
  for (const match of source.matchAll(/(?:for|aria-labelledby|aria-describedby|popovertarget)="([^"]+)"/g)) {
    for (const id of match[1].split(/\s+/)) assert(ids.includes(id), `${file}: Missing accessible target ${id}`);
  }
  for (const match of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1].replace(/&amp;/g, "&");
    if (/^(?:[a-z]+:|\/\/)/i.test(url)) continue;
    const [pathname, hash] = url.split("#");
    const target = pathname.split("?")[0] || file;
    assert(fs.existsSync(target), `Missing target: ${url}`);
    if (hash && target.endsWith(".html")) assert(fs.readFileSync(target, "utf8").includes(`id="${hash}"`), `Missing anchor: ${url}`);
  }
}
assert.equal((html.match(/id="contact-form"/g) || []).length, 1);
assert(html.includes('id="contact-fields" disabled'));
assert(!/<input[^>]+name="(?:company|name)"[^>]+required/.test(html));
for (const value of Object.keys(labels)) assert(html.includes(`value="${value}"`));

// Die KI-Angebote und ihre Interaktionen außerhalb des beauftragten Kontaktbereichs bleiben identisch.
const baseline = "a34c1b9";
const original = execFileSync("git", ["show", baseline + ":ki.html"], { encoding: "utf8" });
function withoutContact(source) {
  return source.replace(/    <!-- ===================== (?:Gemeinsamer Kontakt: Coaching und KI|Kontakt) ===================== -->[\s\S]*?(?=  <\/main>)/, "")
    .replace(/\s*<link rel="stylesheet" href="assets\/css\/kontakt.css\?v=1">/, "")
    .replace(/\s*<script src="assets\/js\/kontakt.js\?v=1"><\/script>/, "")
    .replace("main.js?v=48", "main.js?v=47").replace("termine.js?v=3", "termine.js?v=2")
    .replace("Kennenlerngespräch für Coaching oder KI", "Screening")
    .replace("Wunschtermin wählen</h2>", "Termin wählen</h2>")
    .replace(/\r\n/g, "\n");
}
assert.equal(withoutContact(html), withoutContact(original), "Unexpected changes to KI content");
const originalMain = execFileSync("git", ["show", baseline + ":assets/js/main.js"], { encoding: "utf8" });
assert.equal(fs.readFileSync("assets/js/main.js", "utf8").replace(/\r\n/g, "\n"),
  originalMain.replace(/  \/\* ---------- Kontaktformular ---------- \*\/[\s\S]*?(?=  \/\* ---------- KI-Kennzeichnung:)/,
    "  // Gemeinsamer Kontaktbereich: assets/js/kontakt.js.\n\n").replace(/\r\n/g, "\n"));

function fixture(contact = {}, search = "", responseOk = true) {
  const calls = [], timers = [], documentEvents = {};
  const fields = Object.fromEntries(["topic", "reply", "name", "company", "email", "phone", "message", "privacy", "termin"].map(name => [name, {
    name, value: "", required: ["topic", "email", "privacy"].includes(name), checked: name === "privacy", attrs: {}, events: {},
    tagName: ["topic", "reply"].includes(name) ? "SELECT" : "INPUT", type: name === "privacy" ? "checkbox" : "text",
    addEventListener(event, fn) { (this.events[event] ||= []).push(fn); },
    fire(event) { for (const fn of this.events[event] || []) fn(); },
    checkValidity() {
      if (this.name === "privacy") return this.checked;
      if (this.required && !this.value.trim()) return false;
      return this.name !== "email" || !this.value || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(this.value);
    },
    setAttribute(key, value) { this.attrs[key] = value; }, removeAttribute(key) { delete this.attrs[key]; },
    focus() { this.focused = true; }
  }]));
  fields.reply.value = "email";
  fields.topic.options = Object.entries(labels).map(([value, text]) => ({ value, text }));
  Object.defineProperty(fields.topic, "selectedIndex", { get() { return fields.topic.options.findIndex(option => option.value === fields.topic.value); } });
  const button = { disabled: true }, nodes = {};
  for (const id of ["contact-fields", "contact-unavailable", "contact-appointments", "contact-transport", "form-status", "topic-hint", "check-attach", "f-check", "check-attach-body", "email-required", "email-optional", "phone-required", "phone-optional", "topic-error", "email-error", "phone-error", "privacy-error"])
    nodes[id] = { hidden: false, checked: false, textContent: "" };
  const events = {};
  const form = {
    elements: fields, resets: 0,
    querySelector() { return button; }, addEventListener(event, fn) { (events[event] ||= []).push(fn); },
    reset() { this.resets++; fields.termin.value = ""; fields.topic.value = ""; fields.reply.value = "email"; for (const fn of events.reset || []) fn(); }
  };
  nodes["contact-form"] = form;
  const appointmentButton = {};
  const cta = { fn: null, addEventListener(event, fn) { this.fn = fn; }, getAttribute() { return "bildungstraeger"; } };
  const document = { getElementById(id) { return nodes[id] || null; }, querySelector() { return appointmentButton; }, querySelectorAll() { return [cta]; }, addEventListener(event, fn) { documentEvents[event] = fn; } };
  const window = { SITE_CONFIG: { contact }, location: { search, href: "" } };
  let summary = "Ausgefüllter Test-KI-Check", denyStorage = false;
  const sessionStorage = { getItem() { if (denyStorage) throw Error("Denied"); return JSON.stringify({ summary }); } };
  class TestData extends Map {
    constructor() { super(Object.entries(fields).filter(([name, field]) => name !== "privacy" || field.checked).map(([name, field]) => [name, field.value])); }
  }
  vm.runInNewContext(script, { window, document, URLSearchParams, sessionStorage, FormData: TestData,
    setTimeout(fn) { timers.push(fn); }, fetch: async (url, options) => { calls.push({ url, options }); return { ok: responseOk }; } });
  return { fields, nodes, form, button, window, calls, cta, appointmentButton,
    submit() { for (const fn of events.submit || []) fn({ preventDefault() {} }); },
    select(value) { fields.topic.value = value; fields.topic.fire("change"); },
    flush() { while (timers.length) timers.shift()(); },
    denyStorage() { denyStorage = true; documentEvents["kicheck:done"](); }
  };
}
const unset = fixture({}, "?thema=coaching");
assert.equal(unset.fields.topic.value, "coaching");
assert(unset.nodes["contact-fields"].disabled && unset.button.disabled && unset.appointmentButton.disabled);
assert(!unset.nodes["contact-unavailable"].hidden && unset.nodes["contact-appointments"].hidden);
unset.submit();
assert.equal(unset.calls.length, 0);
assert.equal(unset.window.location.href, "");

const mail = fixture({ email: "test@example.invalid" }, "?thema=coaching");
assert(!mail.nodes["contact-fields"].disabled);
assert(mail.nodes["contact-unavailable"].hidden);
assert(!mail.fields.name.required && !mail.fields.company.required);
mail.submit();
assert(mail.fields.email.focused);
mail.fields.email.value = "test@example.invalid";
mail.submit();
assert(mail.window.location.href.startsWith("mailto:test@example.invalid?"));
assert(decodeURIComponent(mail.window.location.href).includes("Coaching für mich"));
assert(!decodeURIComponent(mail.window.location.href).includes("KI-Check:"));
assert(mail.nodes["form-status"].textContent.includes("noch nicht versendet"));
assert.equal(mail.form.resets, 0);
assert.equal(mail.calls.length, 0);
mail.select("unternehmen");
assert(!mail.nodes["check-attach"].hidden && !mail.nodes["f-check"].checked);
mail.nodes["f-check"].checked = true;
mail.submit();
assert(decodeURIComponent(mail.window.location.href).includes("KI-Check:"));
mail.select("coaching-unternehmen");
assert(mail.nodes["check-attach"].hidden && !mail.nodes["f-check"].checked);
mail.nodes["f-check"].checked = true; // Selbst ein veralteter Haken darf nichts zu Coaching übertragen.
mail.submit();
assert(!decodeURIComponent(mail.window.location.href).includes("KI-Check:"));
mail.cta.fn();
assert.equal(mail.fields.topic.value, "bildungstraeger");
mail.denyStorage();
assert(mail.nodes["check-attach"].hidden);

const callback = fixture({ formEndpoint: "/test-only" }, "?thema=offen");
callback.fields.reply.value = "phone"; callback.fields.reply.fire("change");
assert(!callback.fields.email.required && callback.fields.phone.required);
callback.submit(); assert(callback.fields.phone.focused);
callback.fields.phone.value = "+49 123 456";
callback.submit();
await new Promise(resolve => setImmediate(resolve)); callback.flush();
assert.equal(callback.calls.length, 1);
assert.equal(callback.calls[0].options.body.get("reply"), "Telefonischer Rückruf");
assert.equal(callback.form.resets, 1);
assert(callback.nodes["form-status"].textContent.includes("eingegangen"));

for (const ok of [true, false]) {
  const post = fixture({ formEndpoint: "/test-only" }, "?thema=ki-alltag", ok);
  post.fields.email.value = "test@example.invalid";
  post.fields.termin.value = "Test-Wunschtermin"; post.fields.termin.fire("change");
  assert.equal(post.fields.reply.value, "phone");
  post.fields.phone.value = "+49 123 456";
  post.nodes["f-check"].checked = true;
  post.submit(); assert(post.button.disabled);
  await new Promise(resolve => setImmediate(resolve)); post.flush();
  assert.equal(post.calls.length, 1);
  assert.equal(post.calls[0].options.body.get("bereich"), "KI/AI");
  assert.equal(post.calls[0].options.body.get("topic_key"), "ki-alltag");
  assert(post.calls[0].options.body.has("ki_check"));
  assert(!post.button.disabled);
  assert.equal(post.form.resets, ok ? 1 : 0);
  assert(post.nodes["form-status"].textContent.includes(ok ? "Abstimmung Ihres Wunschtermins" : "Eingaben bleiben erhalten"));
}
assert.equal(fixture({ email: "test@example.invalid" }, "?thema=unbekannt").fields.topic.value, "");
// Regression: einstieg.js darf die Coaching-Vorauswahl oder Zielversion nicht überschreiben.
function entryLink(search, href, hash = "") {
  const link = { href, getAttribute() { return href; } };
  const location = { href: "https://example.invalid/coaching.html" + search + hash, search, hash, replace(value) { this.redirect = value; } };
  vm.runInNewContext(fs.readFileSync("assets/js/einstieg.js", "utf8"), {
    URL, URLSearchParams,
    window: { location, addEventListener() {} },
    document: { getElementById(id) { return id === "coaching-anliegen"; }, querySelectorAll() { return [link]; } }
  });
  return { link, location };
}
const preserved = new URL(entryLink("?v=20261208-2&thema=unternehmen&preview=1", "ki.html?thema=coaching&v=kontakt-1#kontakt").link.href);
assert.equal(preserved.searchParams.get("thema"), "coaching");
assert.equal(preserved.searchParams.get("v"), "kontakt-1");
assert.equal(preserved.searchParams.get("preview"), "1");
assert.equal(preserved.hash, "#kontakt");
assert.equal(new URL(entryLink("?preview=1", "ki.html#kontakt").link.href).searchParams.get("preview"), "1");
assert.equal(entryLink("", "ki.html?thema=coaching#kontakt").link.href, "ki.html?thema=coaching#kontakt");
assert.equal(entryLink("?preview=1", "ki.html", "#unternehmen").location.redirect, "ki.html?preview=1#unternehmen");
assert.equal(entryLink("?preview=1", "ki.html", "#coaching-anliegen").location.redirect, undefined);
for (const file of ["assets/js/kontakt.js", "assets/js/main.js", "assets/js/termine.js"]) execFileSync(process.execPath, ["--check", file]);
console.log("PASS: Kontaktziele, ARIA, KI-Bestandsschutz, Vorauswahl, sparsame Pflichtfelder, Rückruf, KI-Anhang, fehlende Konfiguration sowie E-Mail-/POST-Erfolg und -Fehler ohne echten Versand.");
