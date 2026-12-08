(function () {
  "use strict";

  // Gespeicherte Links zur bisherigen Startseite führen weiter zum selben KI-Abschnitt.
  function preserveLegacyLink() {
    var hash = window.location.hash;
    if (hash && hash !== "#inhalt" && !document.getElementById(hash.slice(1))) {
      window.location.replace("ki.html" + window.location.search + hash);
    }
  }
  preserveLegacyLink();
  window.addEventListener("hashchange", preserveLegacyLink);

  // Bestehende Test-/Zugangsparameter auf dem Weg zum KI-Bereich mitnehmen.
  if (window.location.search) {
    document.querySelectorAll('a[href^="ki.html"]').forEach(function (link) {
      var url = new URL(link.getAttribute("href"), window.location.href);
      // Das Linkziel bestimmt Thema und Version. Nur fehlende Zugangsparameter ergänzen.
      new URLSearchParams(window.location.search).forEach(function (value, key) {
        if (!url.searchParams.has(key)) url.searchParams.set(key, value);
      });
      link.href = url.href;
    });
  }
})();
