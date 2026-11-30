(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    function closeNav() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }
    function openNav() {
      toggle.setAttribute("aria-expanded", "true");
      nav.classList.add("is-open");
      document.body.classList.add("nav-open");
    }
    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeNav();
      else openNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    document.addEventListener("click", function (e) {
      if (!header) return;
      if (toggle.getAttribute("aria-expanded") === "true" && !header.contains(e.target)) {
        closeNav();
      }
    });
  }

  function escapeText(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindSampleForm(formId, messageId) {
    var form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById(messageId);
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nameField = form.querySelector("#name, [name='name']");
      var name = escapeText(nameField && nameField.value ? nameField.value.trim() : "");
      var first = name ? name.split(/\s+/)[0] : "";
      if (msg) {
        msg.innerHTML =
          "<strong>Thanks" + (first ? ", " + first : "") +
          " — this is a sample confirmation.</strong> The form isn’t connected, so nothing was sent. On a live site, this request would go to the Axlehouse shop in Dunhurst.";
        msg.classList.add("show");
        msg.setAttribute("role", "status");
        msg.tabIndex = -1;
        msg.focus();
      }
    });
  }

  bindSampleForm("schedule-form", "form-msg");
  bindSampleForm("contact-form", "form-msg");

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
