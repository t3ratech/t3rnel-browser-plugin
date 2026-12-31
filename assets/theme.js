(function () {
  var KEY = "t3b-theme", root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY) || "system"; } catch (e) { return "system"; } }
  function apply(c) {
    if (c === "light" || c === "dark") { root.dataset.theme = c; root.style.colorScheme = c; }
    else { delete root.dataset.theme; root.style.colorScheme = ""; }
    document.querySelectorAll("[data-theme-choice]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-choice") === c)); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-theme-choice]");
    if (!b) return;
    var c = b.getAttribute("data-theme-choice");
    try { if (c === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, c); } catch (err) { /* private mode */ }
    apply(c);
  });
  apply(saved());

  /* Counts clicks through to a browser store, the last step this site can see. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || typeof window.gtag !== "function") return;
    if (!/^(chromewebstore\.google\.com|addons\.mozilla\.org|microsoftedge\.microsoft\.com|addons\.opera\.com)$/.test(a.hostname)) return;
    window.gtag("event", "store_click", { link_domain: a.hostname, transport_type: "beacon" });
  }, true);
})();
