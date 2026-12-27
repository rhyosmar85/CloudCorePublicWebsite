/* CloudCore — site behaviour. No dependencies. */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 75rem)").addEventListener("change", function () { setOpen(false); });
  }

  /* ---- Current year ---- */
  var year = document.querySelectorAll("[data-year]");
  for (var i = 0; i < year.length; i++) year[i].textContent = String(new Date().getFullYear());

  /* ---- Payment page ---- */
  var qr = document.querySelector("[data-qr] img");
  if (qr) {
    var hideQr = function () { qr.closest("[data-qr]").hidden = true; };
    if (qr.complete && !qr.naturalWidth) hideQr();
    else qr.addEventListener("error", hideQr);
  }
  var copyBtn = document.querySelector("[data-copy]");
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener("click", function () {
      var text = document.getElementById(copyBtn.getAttribute("data-copy")).textContent.trim();
      var note = document.querySelector("[data-copy-status]");
      navigator.clipboard.writeText(text).then(function () {
        copyBtn.textContent = "Copied";
        note.textContent = "Copied to clipboard";
      }, function () { note.textContent = "Copy failed. Select the text and copy it."; });
    });
  }

  /* ---- Contact form ---- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var startedAt = Date.now();
  var MIN_FILL_MS = 3000; // humans don't complete this form in under 3 seconds

  function setStatus(kind, msg) {
    status.className = "form-status" + (kind ? " is-" + kind : "");
    status.textContent = msg;
  }

  function clearErrors() {
    var invalid = form.querySelectorAll('[aria-invalid="true"]');
    for (var i = 0; i < invalid.length; i++) {
      invalid[i].removeAttribute("aria-invalid");
      var err = document.getElementById(invalid[i].id + "-error");
      if (err) err.remove();
    }
  }

  function showError(field, msg) {
    field.setAttribute("aria-invalid", "true");
    var err = document.createElement("span");
    err.className = "field-error";
    err.id = field.id + "-error";
    err.textContent = msg;
    field.setAttribute("aria-describedby", ((field.getAttribute("aria-describedby") || "") + " " + err.id).trim());
    field.insertAdjacentElement("afterend", err);
  }

  function validate() {
    clearErrors();
    var first = null;
    var fields = form.querySelectorAll("input[required], textarea[required], select[required]");
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      if (f.validity.valid) continue;
      var msg = "This field is required.";
      if (f.type === "email" && f.validity.typeMismatch) msg = "Enter a valid email address, like name@company.com.";
      if (f.type === "checkbox") msg = "Please confirm before sending.";
      showError(f, msg);
      if (!first) first = f;
    }
    if (first) first.focus();
    return !first;
  }

  form.setAttribute("novalidate", "");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setStatus("", "");
    if (!validate()) {
      setStatus("error", "Please fix the highlighted fields.");
      return;
    }

    var data = new FormData(form);

    // Spam checks: honeypot must stay empty; reject instant (scripted) submissions.
    var hp = form.querySelector('[name="botcheck"]');
    var isBot = (hp && (hp.checked || hp.value && hp.type !== "checkbox")) || Date.now() - startedAt < MIN_FILL_MS;
    if (isBot) {
      form.reset();
      setStatus("success", "Thanks — your message has been sent.");
      return;
    }

    var accessKey = data.get("access_key");
    if (!accessKey || /^TODO/.test(accessKey)) {
      setStatus("error", "The contact form isn't connected yet. Please call 786-354-2136 or email support@cloudcoreusa.com.");
      return;
    }

    var payload = {};
    data.forEach(function (value, key) { if (key !== "botcheck") payload[key] = value; });
    if (payload.email) payload.replyto = payload.email;

    submitBtn.disabled = true;
    var label = submitBtn.textContent;
    submitBtn.textContent = "Sending…";

    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.json().catch(function () { return { success: false }; }); })
      .then(function (json) {
        if (json && json.success === true) {
          form.reset();
          startedAt = Date.now();
          setStatus("success", "Thanks — your message has been sent. We'll get back to you shortly.");
        } else {
          throw new Error((json && json.message) || "Submission failed");
        }
      })
      .catch(function () {
        setStatus("error", "Sorry, something went wrong sending your message. Please call 786-354-2136 or email support@cloudcoreusa.com.");
      })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = label;
        status.focus();
      });
  });
})();
