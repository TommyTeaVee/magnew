/* co.impilomag.co.za/contact.html: "Send by email" now sends the message through the Impilo CMS
 * (saved in CMS → Leads, emailed to the right inbox, confirmation to the sender) instead of
 * opening the visitor's email app. WhatsApp keeps working as before. */
(function () {
  var TOPIC = {
    coverage: "COVERAGE", streaming: "COVERAGE", cinematic: "COVERAGE",
    advertising: "ADVERTISING", catalogue: "ADVERTISING",
    talent: "TALENT", editorial: "EDITORIAL", other: "GENERAL",
  };
  function $(id) { return document.getElementById(id); }

  function init() {
    var btn = document.querySelector('[data-send="email"]');
    var form = $("contactForm");
    if (!btn || !form) return;
    btn.textContent = "Send message";

    // Capture on the document so the old "open my email app" handler never runs.
    document.addEventListener("click", function (e) {
      var target = e.target && e.target.closest ? e.target.closest('[data-send="email"]') : null;
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      send(target);
    }, true);

    function send(button) {
      var err = $("formError");
      var service = $("cService");
      var label = service && service.options[service.selectedIndex] ? service.options[service.selectedIndex].text : "";
      var name = ($("cName").value || "").trim();
      var email = ($("cEmail").value || "").trim();
      var phone = ($("cPhone").value || "").trim();
      var message = ($("cMessage").value || "").trim();
      var dateRow = $("dateRow");
      var date = dateRow && !dateRow.classList.contains("hidden") && $("cDate") ? $("cDate").value : "";

      var problems = [];
      if (!name) problems.push("your name");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && phone.replace(/\D/g, "").length < 9) problems.push("an email address or phone number");
      if (message.length < 5) problems.push("a message");
      if (problems.length) {
        err.textContent = "Please add " + problems.join(", ") + ".";
        err.classList.remove("hidden");
        return;
      }
      err.classList.add("hidden");

      var original = button.textContent;
      button.disabled = true;
      button.textContent = "Sending…";

      fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: TOPIC[service && service.value] || "GENERAL",
          name: name, email: email, phone: phone, eventDate: date,
          message: (label ? "[" + label + "] " : "") + message,
          sourcePage: location.href,
        }),
      })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok || !res.d || res.d.success === false) throw new Error((res.d && res.d.message) || "Something went wrong.");
          form.innerHTML =
            '<div class="grid gap-3 p-6 rounded-lg border border-gold/50">' +
            '<p class="text-2xl font-heading text-gold">✓ Message sent</p>' +
            '<p>Thank you. Your message is with our team and we will reply soon. A copy is on its way to your email.</p></div>';
        })
        .catch(function (e) {
          err.textContent = (e && e.message) || "Something went wrong. Please try WhatsApp or email info@impilomag.co.za.";
          err.classList.remove("hidden");
          button.disabled = false;
          button.textContent = original;
        });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
