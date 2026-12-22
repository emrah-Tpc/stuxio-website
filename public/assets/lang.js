/* Belge sayfalarında dil geçişi (TR/EN; sayfada bölmesi varsa DE).
   Mağaza incelemecileri çoğunlukla İngilizce okur; ayrı URL yerine tek sayfada iki dil
   tutmak, mağaza konsollarına verilen bağlantının her durumda geçerli kalmasını sağlar.
   Seçim yerelde hatırlanır. #en / ?lang=en ile doğrudan İngilizce açılabilir. */
(function () {
    "use strict";

    var KEY = "stuxio-doc-lang";
    var buttons = document.querySelectorAll("[data-set-lang]");
    var panes = document.querySelectorAll("[data-lang]");
    if (!buttons.length || !panes.length) return;

    function apply(lang) {
        var found = false;
        panes.forEach(function (pane) {
            var match = pane.getAttribute("data-lang") === lang;
            pane.classList.toggle("is-active", match);
            if (match) found = true;
        });
        if (!found) return apply(lang === "tr" || !has("en") ? "tr" : "en");

        buttons.forEach(function (btn) {
            btn.setAttribute("aria-selected", String(btn.getAttribute("data-set-lang") === lang));
        });

        // Ekran okuyucular ve tarayıcı çevirisi doğru dili görsün.
        document.documentElement.setAttribute("lang", lang);

        try { localStorage.setItem(KEY, lang); } catch (e) { /* özel mod */ }
    }

    function has(lang) {
        for (var i = 0; i < panes.length; i++) {
            if (panes[i].getAttribute("data-lang") === lang) return true;
        }
        return false;
    }

    function initial() {
        var hash = (location.hash || "").replace("#", "").toLowerCase();
        if (hash && has(hash)) return hash;

        var q = new URLSearchParams(location.search).get("lang");
        if (q && has(q)) return q;

        try {
            var saved = localStorage.getItem(KEY);
            if (saved && has(saved)) return saved;
        } catch (e) { /* özel mod */ }

        // Tarayıcı dili: Türkçe → TR, Almanca ve sayfada DE varsa → DE, diğerleri → EN.
        var nav = (navigator.language || "tr").toLowerCase();
        if (nav.indexOf("tr") === 0) return "tr";
        if (nav.indexOf("de") === 0 && has("de")) return "de";
        return "en";
    }

    buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            apply(btn.getAttribute("data-set-lang"));
        });
    });

    apply(initial());
})();
