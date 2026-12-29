/* ==========================================================================
   FEECORE — Product Detail Page Localizer
   Renders localized series copy from content.json into product-*.html pages
   ========================================================================== */
(function () {
  "use strict";

  var SLUG_TO_CODE = { ra: "RA", rm: "RM", sg: "SG", gsg: "GSG", stv: "STV", rd: "RD" };

  function lang() {
    return (window.FEECORE_I18N && window.FEECORE_I18N.getLang && window.FEECORE_I18N.getLang()) || "en";
  }

  function siteContent() {
    return window.FEECORE_SITE_CONTENT || window.FEECORE_CONTENT_FALLBACK || null;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentCode() {
    var m = (window.location.pathname || "").toLowerCase().match(/product-([a-z]+)\.html/);
    return m ? SLUG_TO_CODE[m[1]] || null : null;
  }

  function setField(name, value) {
    document.querySelectorAll('[data-pfield="' + name + '"]').forEach(function (el) {
      if (value) el.textContent = value;
    });
  }

  function render() {
    var code = currentCode();
    if (!code) return;
    var c = siteContent();
    if (!c || !Array.isArray(c.products)) return;
    var prod = null;
    for (var i = 0; i < c.products.length; i++) {
      if (c.products[i] && c.products[i].code === code) { prod = c.products[i]; break; }
    }
    if (!prod) return;
    var l = lang();
    var loc = prod[l] || prod.en || {};
    var tds = loc.tds || {};

    setField("tagline", loc.desc);
    setField("title", loc.title);
    setField("desc", loc.desc);
    var h1 = document.querySelector("h1");
    if (h1 && loc.title) h1.textContent = code + " — " + loc.title;
    setField("grades", (loc.grades || "").replace(/^grades:\s*/i, ""));
    setField("assay", tds.assay || prod.hplcText);
    setField("sweetness", tds.sweetness || (prod.sweetnessText ? prod.sweetnessText + " sucrose" : ""));
    setField("solubility", tds.solubility || loc.sol);
    setField("sensory", tds.sensory || loc.sensory);
    setField("stability", tds.phStability || loc.stab || "");
    setField("applications", tds.applications || loc.apps);
    setField("regulatory", tds.regulatory || loc.reg || "");

    document.querySelectorAll('[data-pfield="chips"]').forEach(function (box) {
      var chips = loc.chips || [];
      if (chips.length) box.innerHTML = chips.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("");
    });

    if (loc.title) document.title = code + " — " + loc.title + " | FEECORE";
  }

  function init() {
    if (window.FEECORE_I18N && window.FEECORE_I18N.ready && typeof window.FEECORE_I18N.ready.then === "function") {
      window.FEECORE_I18N.ready.then(render);
    } else {
      render();
    }
    window.addEventListener("feecore:langchange", render);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
