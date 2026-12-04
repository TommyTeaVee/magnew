// Small site-wide helpers (loaded after script.js).

// Current year in the footer: <span data-year></span>
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Share buttons: <button data-share>. Uses the phone's share sheet where there is one,
// otherwise copies the link and says so.
document.querySelectorAll("[data-share]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const data = {
      title: document.title,
      text: "IMPILO Magazine",
      url: btn.dataset.shareUrl || window.location.href.split("#")[0],
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(data.url);
      if (typeof showToast === "function") showToast("Link copied.", "success");
      else alert("Link copied.");
    } catch (err) {
      if (err && err.name === "AbortError") return; // the reader closed the share sheet
      window.prompt("Copy this link:", data.url);
    }
  });
});
