(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;
  var contact = (window.SITE_CONFIG || {}).contact || {};
  var endpoint = (contact.formEndpoint || "").trim();
  var email = (contact.email || "").trim();
  var configured = !!(endpoint || email);
  var fields = form.elements;
  var topic = fields.topic;
  var button = form.querySelector('button[type="submit"]');
  var status = document.getElementById("form-status");
  var attach = document.getElementById("check-attach");
  var attachToggle = document.getElementById("f-check");
  var attachBody = document.getElementById("check-attach-body");
  var topicHint = document.getElementById("topic-hint");
  var kiTopics = ["unternehmen", "bildungstraeger", "ki-alltag", "ki-orientierung"];
  var messages = {
    topic: "Bitte wählen Sie Ihr Anliegen oder ‚Noch offen / anderes Anliegen‘.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
    phone: "Bitte geben Sie für den gewünschten Rückruf Ihre Telefonnummer an.",
    reply: "Bitte wählen Sie einen Antwortweg.",
    privacy: "Bitte bestätigen Sie den Datenschutzhinweis.",
    message: "Bitte kürzen Sie Ihre Nachricht auf höchstens 3.000 Zeichen."
  };
  function setStatus(text, type) {
    status.textContent = text;
    status.className = "form-status" + (type ? " is-" + type : "");
  }
  function clearError(field) {
    field.removeAttribute("aria-invalid");
    var error = document.getElementById(field.name + "-error");
    if (error) error.textContent = "";
  }
  function updateReply() {
    var phoneRequired = fields.reply.value === "phone" || !!fields.termin.value;
    var emailRequired = fields.reply.value === "email";
    fields.phone.required = phoneRequired;
    fields.email.required = emailRequired;
    document.getElementById("phone-required").hidden = !phoneRequired;
    document.getElementById("phone-optional").hidden = phoneRequired;
    document.getElementById("email-required").hidden = !emailRequired;
    document.getElementById("email-optional").hidden = emailRequired;
    if (!phoneRequired) clearError(fields.phone);
    if (!emailRequired) clearError(fields.email);
  }
  function checkSummary() {
    try { return (JSON.parse(sessionStorage.getItem("ki-check") || "null") || {}).summary || ""; }
    catch (error) { return ""; }
  }
  function updateAttachment() {
    var text = checkSummary();
    attach.hidden = kiTopics.indexOf(topic.value) === -1 || !text;
    attachBody.textContent = attach.hidden ? "" : text;
    attachBody.hidden = attach.hidden;
    if (attach.hidden) attachToggle.checked = false;
  }
  function updateTopic() {
    var coaching = topic.value === "coaching" || topic.value === "coaching-unternehmen";
    topicHint.textContent = coaching
      ? "Ein kurzer Hinweis zum Anlass genügt. Die persönlichen Inhalte und den vertraulichen Rahmen klären wir im Gespräch."
      : kiTopics.indexOf(topic.value) !== -1
        ? "Eine erste Frage oder Idee genügt. Bitte keine internen Dokumente, Zugangsdaten oder vertraulichen Unternehmensinformationen senden."
        : "Sie müssen Ihr Anliegen noch nicht genau einordnen können.";
    // Eine neue Themenwahl erfordert eine neue bewusste Auswahl des KI-Anhangs.
    attachToggle.checked = false;
    updateAttachment();
    clearError(topic);
  }
  topic.addEventListener("change", updateTopic);
  fields.reply.addEventListener("change", updateReply);
  fields.termin.addEventListener("change", function () {
    if (fields.termin.value) fields.reply.value = "phone";
    updateReply();
  });
  document.addEventListener("kicheck:done", updateAttachment);
  document.querySelectorAll("a[data-topic]").forEach(function (link) {
    link.addEventListener("click", function () {
      topic.value = link.getAttribute("data-topic");
      updateTopic();
    });
  });
  var requestedTopic = new URLSearchParams(window.location.search).get("thema");
  if (Array.from(topic.options).some(function (option) { return option.value === requestedTopic; })) topic.value = requestedTopic;

  // Ohne eingerichteten Versand bleiben Eingaben und Terminwünsche gesperrt.
  document.getElementById("contact-fields").disabled = !configured;
  document.getElementById("contact-unavailable").hidden = configured;
  document.getElementById("contact-appointments").hidden = !configured;
  document.querySelector("[data-open-termin]").disabled = !configured;
  button.disabled = !configured;
  button.textContent = endpoint ? "Anfrage senden" : email ? "E-Mail vorbereiten" : "Anfrage senden";
  document.getElementById("contact-transport").textContent = endpoint
    ? "Ihre Angaben werden erst beim Absenden übermittelt. Ein Wunschtermin ist noch keine Buchung."
    : email ? "Die Anfrage wird in Ihrem E-Mail-Programm vorbereitet. Sie prüfen und versenden die Nachricht dort selbst."
      : "Bis zur Freischaltung ist die telefonische Kontaktaufnahme möglich.";

  var validated = ["topic", "reply", "name", "company", "email", "phone", "message", "privacy"];
  validated.forEach(function (name) {
    var field = fields[name];
    field.addEventListener(field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "blur", function () {
      if (field.checkValidity()) clearError(field);
    });
  });
  form.addEventListener("reset", function () {
    setTimeout(function () { updateTopic(); updateReply(); });
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!configured) {
      setStatus("Online-Anfragen sind noch nicht freigeschaltet. Bitte nutzen Sie die angegebene Telefonnummer.", "error");
      return;
    }
    setStatus("");
    updateReply();
    var invalid = null;
    validated.forEach(function (name) {
      var field = fields[name];
      if (field.checkValidity()) clearError(field);
      else {
        field.setAttribute("aria-invalid", "true");
        var error = document.getElementById(name + "-error");
        if (error) error.textContent = messages[name] || "Bitte prüfen Sie diese Angabe.";
        if (!invalid) invalid = field;
      }
    });
    if (invalid) {
      setStatus("Bitte prüfen Sie die markierten Angaben. Ihre Eingaben bleiben erhalten.", "error");
      invalid.focus();
      return;
    }
    var data = new FormData(form);
    var label = topic.options[topic.selectedIndex].text;
    data.set("topic", label);
    data.set("topic_key", topic.value);
    data.set("bereich", topic.value.indexOf("coaching") === 0 ? "Coaching" : kiTopics.indexOf(topic.value) !== -1 ? "KI/AI" : "Offenes Anliegen");
    data.set("reply", fields.reply.value === "phone" ? "Telefonischer Rückruf" : "Per E-Mail");
    if (!attach.hidden && attachToggle.checked) data.set("ki_check", checkSummary());
    if (endpoint) {
      button.disabled = true;
      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (response) {
          if (!response.ok) throw new Error("Anfrage fehlgeschlagen");
          form.reset();
          setStatus(data.get("termin")
            ? "Ihre Anfrage ist eingegangen. Ich melde mich zur Bestätigung oder Abstimmung Ihres Wunschtermins."
            : "Ihre Anfrage ist eingegangen. Ich melde mich über den gewünschten Kontaktweg.", "success");
        })
        .catch(function () {
          setStatus("Ihre Anfrage konnte nicht gesendet werden. Ihre Eingaben bleiben erhalten. Sie erreichen mich auch unter der angegebenen Telefonnummer.", "error");
        })
        .then(function () { button.disabled = false; });
      return;
    }
    var lines = ["Bereich: " + data.get("bereich"), "Thema: " + label, "Antwortweg: " + data.get("reply"),
      "Name: " + (data.get("name") || "–"), "Organisation: " + (data.get("company") || "–"),
      "E-Mail: " + (data.get("email") || "–"), "Telefon: " + (data.get("phone") || "–"),
      "Rückruf-Wunschtermin: " + (data.get("termin") || "–"), "", data.get("message") || ""];
    if (data.has("ki_check")) lines.push("", "KI-Check:", data.get("ki_check"));
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Anfrage: " + label) + "&body=" + encodeURIComponent(lines.join("\n"));
    setStatus("Die E-Mail-Vorbereitung wurde aufgerufen. Ihre Anfrage ist noch nicht versendet. Prüfen und senden Sie die Nachricht in Ihrem E-Mail-Programm; falls es nicht geöffnet wird, nutzen Sie bitte die Telefonnummer.");
  });
  updateTopic();
  updateReply();
})();
