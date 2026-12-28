/* One header and one footer for every page of co.impilomag.co.za.
 * A page opts in with <div id="site-header"></div> and/or <div id="site-footer"></div>
 * and <script src="./js/site-chrome.js" defer></script>. Styles are self-contained, so the
 * header and footer look the same whether or not the page loads Tailwind. */
(function () {
	"use strict";
	var NAV = [
		["Home", "/index.html#home"],
		["Services", "/index.html#services"],
		["Jozi Fashion", "/index.html#jozi-fashion"],
		["Talent", "/ita.html"],
		["Streaming", "/index.html#streaming"],
		["Catalogue", "/catalogue.html"],
		["Rate card", "/rate_card.html"],
		["Contact", "/contact.html"]
	];
	var SOCIAL = [
		["Instagram", "https://instagram.com/impilomag"],
		["Facebook", "https://facebook.com/impilomag"],
		["LinkedIn", "https://www.linkedin.com/company/impilomedia"],
		["TikTok", "https://tiktok.com/@impilomag"],
		["YouTube", "https://youtube.com/@impilomag"]
	];
	var css = [
		".ic-h,.ic-f{box-sizing:border-box;width:100vw;max-width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw)}",
		".ic-h *,.ic-f *{box-sizing:border-box}",
		".ic-h{position:sticky;top:0;z-index:9000;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px clamp(16px,5vw,80px);background:#000;border-bottom:1px solid #d4af37;font-family:Montserrat,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}",
		".ic-brand{display:flex;align-items:center;gap:12px;text-decoration:none;white-space:nowrap;flex:none}",
		".ic-brand img{width:48px;height:48px}",
		".ic-brand b{display:block;font:700 clamp(17px,2.2vw,22px)/1.1 'Playfair Display',Georgia,serif;color:#d4af37}",
		".ic-brand small{display:block;margin-top:3px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#8a8a8a}",
		".ic-nav{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:8px clamp(12px,1.6vw,24px)}",
		".ic-nav a{color:#b5b5b5;text-decoration:none;font-weight:600;font-size:14px;white-space:nowrap}",
		".ic-nav a:hover,.ic-nav a[aria-current=page]{color:#d4af37}",
		".ic-nav a.ic-cta{padding:9px 16px;border-radius:999px;color:#000;background:linear-gradient(90deg,#d4af37,#f3d67a)}",
		".ic-menu{display:none;background:none;border:1px solid #d4af37;color:#d4af37;border-radius:10px;padding:8px 12px;font:600 14px inherit;cursor:pointer}",
		"@media (max-width:1100px){.ic-menu{display:block}.ic-nav{display:none;position:absolute;left:0;right:0;top:100%;flex-direction:column;align-items:stretch;gap:0;background:#000;border-bottom:1px solid #d4af37}.ic-nav.open{display:flex}.ic-nav a{padding:14px clamp(16px,5vw,80px);border-top:1px solid rgba(212,175,55,.15)}.ic-nav a.ic-cta{margin:12px clamp(16px,5vw,80px);text-align:center}}",
		".ic-f{background:#000;border-top:1px solid #d4af37;padding:40px 16px;text-align:center;font-family:Montserrat,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#8a8a8a;font-size:13px;line-height:1.7}",
		".ic-f img{width:56px;height:56px}",
		".ic-f h3{margin:10px 0 2px;font:700 20px/1.2 'Playfair Display',Georgia,serif;color:#d4af37}",
		".ic-f a{color:#d4af37;text-decoration:none}.ic-f a:hover{text-decoration:underline}",
		".ic-f .ic-row{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;margin:10px 0}"
	].join("\n");

	function here(href) {
		var page = (location.pathname.split("/").pop() || "index.html");
		return href.replace(/^\.?\//, "").split("#")[0] === page && href.indexOf("#") < 0;
	}

	function header() {
		var slot = document.getElementById("site-header");
		if (!slot) return;
		var h = document.createElement("header");
		h.className = "ic-h";
		var links = NAV.map(function (n) {
			return '<a href="' + n[1] + '"' + (here(n[1]) ? ' aria-current="page"' : "") + ">" + n[0] + "</a>";
		}).join("") + '<a class="ic-cta" href="https://impilomag.co.za">Read the magazine</a>';
		h.innerHTML =
			'<a class="ic-brand" href="/index.html"><img src="/media/impilo_logo.png" width="48" height="48" alt="IMPILO logo">' +
			"<span><b>IMPILO Magazine</b><small>Impilo Digital Media</small></span></a>" +
			'<button class="ic-menu" type="button" aria-expanded="false" aria-controls="ic-nav">Menu</button>' +
			'<nav class="ic-nav" id="ic-nav" aria-label="Main">' + links + "</nav>";
		slot.replaceWith(h);
		var btn = h.querySelector(".ic-menu"), nav = h.querySelector(".ic-nav");
		btn.addEventListener("click", function () {
			var open = nav.classList.toggle("open");
			btn.setAttribute("aria-expanded", open ? "true" : "false");
			btn.textContent = open ? "Close" : "Menu";
		});
	}

	function footer() {
		var slot = document.getElementById("site-footer");
		if (!slot) return;
		var f = document.createElement("footer");
		f.className = "ic-f";
		f.innerHTML =
			'<img src="/media/impilo_logo.png" width="56" height="56" alt="IMPILO logo" loading="lazy">' +
			"<h3>Impilo Digital Media</h3>" +
			"<p>24 Landau Terrace, Richmond, Johannesburg · " +
			'<a href="mailto:info@impilomag.co.za">info@impilomag.co.za</a> · <a href="mailto:sales@impilomag.co.za">sales@impilomag.co.za</a></p>' +
			'<div class="ic-row">' + SOCIAL.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + "</a>"; }).join("") + "</div>" +
			'<div class="ic-row"><a href="/privacy-policy.html">Privacy Policy</a><a href="/cookie-policy.html">Cookie Policy</a><a href="/tos.html">Terms &amp; Conditions</a><a href="/ads.html">Advertising policy</a><a href="/rate_card.html">Rate card</a><a href="https://studio.impilomag.co.za">Brevity live studio</a></div>' +
			"<p>&copy; " + new Date().getFullYear() + " Impilo Digital Media. All rights reserved.</p>";
		slot.replaceWith(f);
	}

	var style = document.createElement("style");
	style.textContent = css;
	document.head.appendChild(style);
	header();
	footer();
})();
