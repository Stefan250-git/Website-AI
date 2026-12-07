(function () {
  "use strict";
  var trigger = document.querySelector(".coaching-certificate-trigger");
  var preview = document.getElementById("coaching-certificate-preview");
  if (!trigger || !preview || typeof preview.showPopover !== "function") return;

  var mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  var closeTimer;
  function cancelClose() { window.clearTimeout(closeTimer); }
  function openPreview() {
    cancelClose();
    if (!preview.matches(":popover-open")) preview.showPopover();
  }
  function scheduleClose() {
    cancelClose();
    closeTimer = window.setTimeout(function () {
      if (preview.matches(":popover-open") && !preview.matches(":focus-within")) preview.hidePopover();
    }, 500);
  }
  trigger.addEventListener("pointerenter", function (event) {
    if (mouse.matches && event.pointerType === "mouse") openPreview();
  });
  trigger.addEventListener("pointerleave", function (event) {
    if (mouse.matches && event.pointerType === "mouse") scheduleClose();
  });
  trigger.addEventListener("click", function (event) {
    // Ein Mausklick soll die bereits per Mouseover geöffnete Ansicht offen halten.
    if (mouse.matches && event.detail > 0) {
      event.preventDefault();
      openPreview();
    }
  });
  preview.addEventListener("pointerenter", cancelClose);
  preview.addEventListener("pointerleave", function (event) {
    if (mouse.matches && event.pointerType === "mouse") scheduleClose();
  });
  preview.addEventListener("focusout", scheduleClose);
})();
