// Language toggle (English / Tiếng Việt). Remembers the choice; defaults to the browser language.
(function () {
  var KEY = "gg-lang";
  function pick() {
    try { var saved = localStorage.getItem(KEY); if (saved) return saved; } catch (e) {}
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "vi" || q === "en") return q;
    return (navigator.language || "en").toLowerCase().indexOf("vi") === 0 ? "vi" : "en";
  }
  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-set") === lang);
    });
  }
  apply(pick());
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".lang button");
    if (!b) return;
    var lang = b.getAttribute("data-set");
    try { localStorage.setItem(KEY, lang); } catch (err) {}
    apply(lang);
  });
})();

// Promo video: sound toggle; respect reduced motion (no autoplay).
(function () {
  var v = document.getElementById("promo");
  if (!v) return;
  var btn = document.querySelector(".sound");
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    v.removeAttribute("autoplay"); v.pause(); v.controls = true;
  }
  if (btn) btn.addEventListener("click", function () {
    v.muted = !v.muted;
    if (!v.muted) { if (v.currentTime > 1 && v.paused === false) v.currentTime = 0; v.play().catch(function () {}); }
    btn.setAttribute("aria-pressed", String(!v.muted));
  });
})();
