(function () {
  "use strict";
  var form = document.getElementById("coaching-contact-form");
  var unavailable = document.getElementById("coaching-contact-unavailable");
  var transport = document.getElementById("coaching-contact-transport");
  var status = document.getElementById("coaching-form-status");
  if (!form || !unavailable || !transport || !status) return;

  // Dieselbe Konfiguration und dieselben Transportwege wie im bestehenden KI-Kontakt.
  var contact = (window.SITE_CONFIG || {}).contact || {};
  var email = (contact.email || "").trim();
  var endpoint = (contact.formEndpoint || "").trim();
  var configured = !!(endpoint || email);
  var button = form.querySelector('button[type="submit"]');
  form.hidden = !configured;
  unavailable.hidden = configured;
  if (!configured) return;

  transport.textContent = endpoint
    ? "Ihre Angaben werden nur übermittelt, wenn Sie die Anfrage absenden."
    : "Ihre Anfrage wird in Ihrem E-Mail-Programm vorbereitet. Erst wenn Sie die Nachricht dort absenden, wird sie verschickt.";
  button.textContent = endpoint ? "Anfrage senden" : "E-Mail vorbereiten";

  var messages = {
    name: "Bitte geben Sie Ihren Namen an.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
    privacy: "Bitte bestätigen Sie den Datenschutzhinweis."
  };
  function setStatus(text, error) {
    status.textContent = text;
    status.className = "form-status" + (error ? " is-error" : "");
  }
  function validate(field) {
    var valid = field.checkValidity();
    var error = document.getElementById("coaching-" + field.name + "-error");
    if (valid) field.removeAttribute("aria-invalid");
    else field.setAttribute("aria-invalid", "true");
    if (error) error.textContent = valid ? "" : messages[field.name];
    return valid;
  }
  ["name", "email", "privacy"].forEach(function (name) {
    var field = form.elements[name];
    field.addEventListener(field.type === "checkbox" ? "change" : "blur", function () { validate(field); });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    setStatus("");
    var invalid = null;
    ["name", "email", "privacy"].forEach(function (name) {
      var field = form.elements[name];
      if (!validate(field) && !invalid) invalid = field;
    });
    if (invalid) {
      setStatus("Bitte prüfen Sie die markierten Pflichtfelder.", true);
      invalid.focus();
      return;
    }
    var data = new FormData(form);
    var topic = form.elements.topic;
    data.set("topic", topic.options[topic.selectedIndex].text);
    data.set("bereich", "Coaching");
    if (endpoint) {
      button.disabled = true;
      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (response) {
          if (!response.ok) throw new Error("Anfrage fehlgeschlagen");
          form.reset();
          setStatus("Ihre Coachinganfrage ist eingegangen. Ich melde mich bei Ihnen, um ein erstes Gespräch abzustimmen.");
        })
        .catch(function () {
          setStatus("Die Anfrage konnte nicht gesendet werden. Ihre Eingaben bleiben erhalten. Sie erreichen mich auch über die angegebene Telefonnummer.", true);
        })
        .then(function () { button.disabled = false; });
      return;
    }
    var lines = [
      "Name: " + data.get("name"), "E-Mail: " + data.get("email"),
      "Thema: " + data.get("topic"), "Unternehmen: " + (data.get("company") || "–"),
      "Telefon: " + (data.get("phone") || "–"), "", data.get("message") || ""
    ];
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Coachinganfrage: " + data.get("topic")) + "&body=" + encodeURIComponent(lines.join("\n"));
    setStatus("Die E-Mail-Vorbereitung wurde aufgerufen. Falls ein E-Mail-Programm eingerichtet ist, können Sie die Nachricht dort prüfen und selbst absenden. Ihre Anfrage ist noch nicht versendet.");
  });
})();
