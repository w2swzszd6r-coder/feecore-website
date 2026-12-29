/* ==========================================================================
   FEECORE — B2B Corporate Website Interactive & Dynamic Motion Engine (EN/JA/KO)
   Driven dynamically by content.json via window.FEECORE_SITE_CONTENT
   ========================================================================== */

(function () {
  "use strict";

  function getLang() {
    return (window.FEECORE_I18N && window.FEECORE_I18N.getLang()) || "en";
  }

  function t(key) {
    return (window.FEECORE_I18N && window.FEECORE_I18N.t(key, getLang())) || "";
  }

  function getContent() {
    return window.FEECORE_SITE_CONTENT || (window.FEECORE_I18N && window.FEECORE_I18N.getContent && window.FEECORE_I18N.getContent()) || null;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function localizeHref(href, lang) {
    if (!href || lang === "en" || href.indexOf("http") === 0 || href.indexOf("mailto:") === 0) return href;
    const hashIdx = href.indexOf("#");
    const base = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
    const hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
    const sep = base.indexOf("?") >= 0 ? "&" : "?";
    return base + sep + "lang=" + encodeURIComponent(lang) + hash;
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initApp() {
    /* ------------------------------------------------------------------------
       0. Top Scroll Progress Bar & Sticky Header
       ------------------------------------------------------------------------ */
    const header = document.querySelector(".site-header");
    const scrollProgress = document.getElementById("scroll-progress");
    const mobileToggle = document.querySelector(".mobile-toggle");
    const mobileNav = document.querySelector(".mobile-nav");

    let scrollTicking = false;
    function handleScrollUI() {
      const sy = window.scrollY || window.pageYOffset || 0;
      if (header) {
        header.classList.toggle("scrolled", sy > 14);
      }
      if (scrollProgress) {
        const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const pct = Math.min(100, Math.max(0, (sy / docH) * 100));
        scrollProgress.style.width = pct + "%";
      }
      scrollTicking = false;
    }

    window.addEventListener("scroll", function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(handleScrollUI);
        scrollTicking = true;
      }
    }, { passive: true });
    handleScrollUI();

    if (mobileToggle && mobileNav) {
      mobileToggle.addEventListener("click", function () {
        const isOpen = mobileNav.classList.toggle("open");
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
      });

      mobileNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          mobileNav.classList.remove("open");
          mobileToggle.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && mobileNav.classList.contains("open")) {
          mobileNav.classList.remove("open");
          mobileToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    document.querySelectorAll(".mobile-lang-btn[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (mobileNav && mobileNav.classList.contains("open")) {
          mobileNav.classList.remove("open");
          if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    /* ------------------------------------------------------------------------
       0b. Products Mega Menu & Mobile Products Submenu
       ------------------------------------------------------------------------ */
    (function initMegaNav() {
      const canHover = !(window.matchMedia && window.matchMedia("(hover: none)").matches);

      document.querySelectorAll("[data-mobile-subnav]").forEach(function (group) {
        const btn = group.querySelector(".mobile-sub-toggle");
        if (!btn) return;
        btn.addEventListener("click", function () {
          const open = group.classList.toggle("open");
          btn.setAttribute("aria-expanded", String(open));
        });
      });

      if (canHover) return;

      // Touch devices without hover: first tap opens the panel, second tap navigates.
      document.querySelectorAll("[data-nav-mega]").forEach(function (wrap) {
        const trigger = wrap.querySelector(".nav-mega-trigger");
        if (!trigger) return;
        trigger.addEventListener("click", function (e) {
          if (!wrap.classList.contains("open")) {
            e.preventDefault();
            wrap.classList.add("open");
          }
        });
        wrap.querySelectorAll(".mega-cat.has-sub > a").forEach(function (catLink) {
          catLink.addEventListener("click", function (e) {
            const cat = catLink.parentElement;
            if (!cat.classList.contains("open")) {
              e.preventDefault();
              cat.classList.add("open");
            }
          });
        });
      });

      document.addEventListener("click", function (e) {
        document.querySelectorAll("[data-nav-mega].open").forEach(function (wrap) {
          if (!wrap.contains(e.target)) wrap.classList.remove("open");
        });
        document.querySelectorAll(".mega-cat.open").forEach(function (cat) {
          if (!cat.contains(e.target)) cat.classList.remove("open");
        });
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          document.querySelectorAll("[data-nav-mega].open").forEach(function (w) { w.classList.remove("open"); });
          document.querySelectorAll(".mega-cat.open").forEach(function (c) { c.classList.remove("open"); });
        }
      });
    })();

    /* ------------------------------------------------------------------------
       1. Hero Ambient Botanical Light Motes & Subtle Desktop 3D Tilt
       ------------------------------------------------------------------------ */
    (function initHeroAmbientMotes() {
      const layer = document.getElementById("hero-ambient-layer");
      if (!layer || prefersReducedMotion() || layer.children.length) return;

      const frag = document.createDocumentFragment();
      const specs = [
        { left: 7,  size: 7, dur: 13, delay: -2, dx: 24,  op: 0.42, gold: false },
        { left: 16, size: 4, dur: 11, delay: -6, dx: -18, op: 0.35, gold: true  },
        { left: 27, size: 9, dur: 16, delay: -4, dx: 32,  op: 0.38, gold: false },
        { left: 39, size: 5, dur: 12, delay: -8, dx: -22, op: 0.32, gold: false },
        { left: 49, size: 6, dur: 14, delay: -1, dx: 18,  op: 0.34, gold: true  },
        { left: 61, size: 8, dur: 15, delay: -7, dx: -26, op: 0.36, gold: false },
        { left: 73, size: 5, dur: 11, delay: -3, dx: 20,  op: 0.4,  gold: true  },
        { left: 84, size: 7, dur: 13, delay: -9, dx: -16, op: 0.38, gold: false },
        { left: 93, size: 4, dur: 10, delay: -5, dx: -20, op: 0.32, gold: false }
      ];

      specs.forEach(function (s) {
        const span = document.createElement("span");
        span.className = "hero-mote" + (s.gold ? " mote-gold" : "");
        span.style.left = s.left + "%";
        span.style.width = s.size + "px";
        span.style.height = s.size + "px";
        span.style.setProperty("--dur", s.dur + "s");
        span.style.setProperty("--delay", s.delay + "s");
        span.style.setProperty("--dx", s.dx + "px");
        span.style.setProperty("--op", String(s.op));
        frag.appendChild(span);
      });
      layer.appendChild(frag);
    })();

    (function initHeroTilt() {
      const card = document.getElementById("hero-leaf-card");
      if (!card || prefersReducedMotion()) return;
      if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const wrap = card.parentElement;
      if (!wrap) return;

      wrap.addEventListener("mousemove", function (e) {
        const r = wrap.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "rotateX(" + (-ny * 4.5).toFixed(2) + "deg) rotateY(" + (nx * 5.5).toFixed(2) + "deg)";
      });

      wrap.addEventListener("mouseleave", function () {
        card.style.transform = "rotateX(0deg) rotateY(0deg)";
      });
    })();

    /* ------------------------------------------------------------------------
       2. Authoritative Product Data Helpers (from content.json with fallback)
       ------------------------------------------------------------------------ */
    const DEFAULT_SWEETNESS_FACTORS = { RA: 175, RM: 325, SG: 165, GSG: 200, STV: 180, RD: 225 };

    function getProductEntry(code) {
      const c = getContent();
      if (!c || !Array.isArray(c.products)) return null;
      return c.products.find(function (p) { return p.code === code; }) || null;
    }

    function getLocalizedProduct(code) {
      const lang = getLang();
      const entry = getProductEntry(code);
      if (entry && entry[lang]) {
        return entry[lang].tds || entry[lang];
      }
      const dict = window.FEECORE_I18N && window.FEECORE_I18N.dict;
      if (!dict) return null;
      return (dict[lang] && dict[lang].dynamic && dict[lang].dynamic.products && dict[lang].dynamic.products[code]) ||
             (dict.en && dict.en.dynamic && dict.en.dynamic.products && dict.en.dynamic.products[code]) || null;
    }

    function getSweetnessFactor(code) {
      const entry = getProductEntry(code);
      if (entry && typeof entry.sweetnessFactor === "number" && entry.sweetnessFactor > 0) {
        return entry.sweetnessFactor;
      }
      return DEFAULT_SWEETNESS_FACTORS[code] || 300;
    }

    function hydrateProductCards() {
      const c = getContent();
      if (!c || !Array.isArray(c.products)) return;
      const lang = getLang();
      const imgs = (c.site && c.site.images) || {};

      // Update Home 6 Series Preview Cards
      const homeCards = document.querySelectorAll(".series-grid .series-card");
      if (homeCards.length) {
        homeCards.forEach(function (card) {
          const codeEl = card.querySelector(".series-code");
          if (!codeEl) return;
          const code = codeEl.textContent.trim().toUpperCase();
          const prod = getProductEntry(code);
          if (!prod || !prod[lang]) return;
          const p = prod[lang];
          const tagEl = card.querySelector(".series-tag");
          const h3El = card.querySelector("h3");
          const descEl = card.querySelector("p");
          const chipsEl = card.querySelector(".series-chips");
          const miniSpans = card.querySelectorAll(".series-specs-mini div");
          if (tagEl && p.tag) tagEl.textContent = p.tag;
          if (h3El && p.title) h3El.textContent = p.title;
          if (descEl && p.desc) descEl.textContent = p.desc;
          if (chipsEl && Array.isArray(p.chips) && p.chips.length) {
            chipsEl.innerHTML = "";
            p.chips.forEach(function (c) {
              const s = document.createElement("span");
              s.textContent = c;
              chipsEl.appendChild(s);
            });
          }
          if (miniSpans.length >= 2) {
            if (code === "GSG") {
              if (p.sol) miniSpans[0].querySelector("strong").textContent = "20% – 25% w/w";
              if (prod.sweetnessText) miniSpans[1].querySelector("strong").textContent = prod.sweetnessText;
            } else {
              if (code === "STV") {
                if (prod.hplcText) miniSpans[0].querySelector("strong").textContent = prod.hplcText.replace(/\s*\(STV\)/i, "");
              } else {
                if (prod.hplcText) {
                  const cleanHplc = prod.hplcText.replace(/Reb [A-Z]|Total SG|Glucosyl SG/g, "").trim();
                  if (cleanHplc) miniSpans[0].querySelector("strong").textContent = cleanHplc;
                }
              }
              if (prod.sweetnessText) miniSpans[1].querySelector("strong").textContent = prod.sweetnessText;
            }
          }
        });
      }

      // Update Products Page 6 Detailed Cards
      const prodCards = document.querySelectorAll(".product-detail-card");
      if (prodCards.length) {
        prodCards.forEach(function (card) {
          const code = (card.id || "").toUpperCase();
          const prod = getProductEntry(code);
          if (!prod || !prod[lang]) return;
          const p = prod[lang];
          const imgEl = card.querySelector(".product-card-thumb img");
          const tagEl = card.querySelector(".series-tag");
          const h3El = card.querySelector("h3");
          const subEl = card.querySelector(".chemical-sub");
          const descEl = card.querySelector(".product-card-body > p");
          const potencyFill = card.querySelector(".potency-fill");
          const potencyVal = card.querySelector(".potency-meter-head strong");
          const imgSrc = (prod.imageKey && imgs[prod.imageKey]) || prod.image;

          if (imgEl && imgSrc) imgEl.setAttribute("src", imgSrc);
          if (tagEl && p.tag) tagEl.textContent = p.tag;
          if (h3El && p.title) h3El.textContent = p.title;
          if (subEl && p.grades) subEl.textContent = p.grades;
          if (descEl && p.desc) descEl.textContent = p.desc;
          if (potencyFill && prod.potencyPct) potencyFill.style.setProperty("--potency", prod.potencyPct + "%");
          if (potencyVal) {
            potencyVal.textContent = code === "GSG" ? "20% – 25% w/w" : (prod.sweetnessText || potencyVal.textContent);
          }

          const rows = card.querySelectorAll(".spec-table-mini tr");
          rows.forEach(function (tr) {
            const th = tr.querySelector("th");
            const td = tr.querySelector("td");
            if (!th || !td) return;
            const key = th.getAttribute("data-i18n") || "";
            if (key.endsWith("lbl_hplc") && prod.hplcText) td.textContent = prod.hplcText;
            else if (key.endsWith("lbl_potency") && p.potency) td.textContent = p.potency;
            else if (key.endsWith("lbl_sol25") && p.sol) td.textContent = p.sol;
            else if (key.endsWith("lbl_water_sol") && p.sol) td.textContent = p.sol;
            else if (key.endsWith("lbl_sensory") && p.sensory) td.textContent = p.sensory;
            else if (key.endsWith("lbl_custom") && p.custom) td.textContent = p.custom;
            else if (key.endsWith("lbl_blend") && p.blend) td.textContent = p.blend;
            else if (key.endsWith("lbl_stability") && p.stab) td.textContent = p.stab;
            else if (key.endsWith("lbl_apps") && p.apps) td.textContent = p.apps;
            else if (key.endsWith("lbl_reg") && p.reg) td.textContent = p.reg;
          });
        });
      }
    }

    /* ------------------------------------------------------------------------
       3. Products Page: Animated Filter Buttons
       ------------------------------------------------------------------------ */
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const productCards = document.querySelectorAll(".product-detail-card[data-category]");

    if (filterButtons.length && productCards.length) {
      filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const filter = btn.getAttribute("data-filter");
          filterButtons.forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");

          let visIdx = 0;
          productCards.forEach(function (card) {
            const cats = (card.getAttribute("data-category") || "").split(" ");
            const show = (filter === "all" || cats.indexOf(filter) !== -1);
            card.classList.remove("filter-enter");
            if (show) {
              card.classList.remove("hidden");
              card.style.animationDelay = (visIdx * 0.06) + "s";
              void card.offsetWidth;
              card.classList.add("filter-enter", "is-revealed");
              const meter = card.querySelector(".potency-meter");
              if (meter) {
                meter.classList.remove("meter-animated");
                void meter.offsetWidth;
                meter.classList.add("meter-animated");
              }
              visIdx++;
            } else {
              card.classList.add("hidden");
            }
          });
        });
      });
    }

    /* ------------------------------------------------------------------------
       4. Products Page: Technical Data Sheet (TDS) Preview Modal
       ------------------------------------------------------------------------ */
    const tdsModal = document.getElementById("tds-modal");
    const tdsBody = document.getElementById("tds-modal-body");
    const tdsTitle = document.getElementById("tds-modal-title");
    const tdsClose = document.getElementById("tds-modal-close");
    const tdsRequestLink = document.getElementById("tds-request-link");
    const tdsPrintBtn = document.getElementById("tds-print-btn");
    let activeTdsCode = null;

    function renderTdsModal(seriesCode) {
      const p = getLocalizedProduct(seriesCode);
      if (!p || !tdsModal || !tdsBody) return;
      const lang = getLang();

      tdsTitle.textContent = seriesCode + " — " + (p.name || seriesCode) + " " + t("products.tds_heading_suffix");
      tdsBody.innerHTML =
        "<p><strong>" + t("products.tds_grades") + ":</strong> " + escapeHtml(p.grades) + " &nbsp;|&nbsp; <strong>" + t("products.tds_appearance") + ":</strong> " + escapeHtml(p.appearance) + "</p>" +
        '<div class="tds-grid">' +
          '<div class="tds-item"><span>' + t("products.lbl_hplc") + '</span><strong>' + escapeHtml(p.assay) + "</strong></div>" +
          '<div class="tds-item"><span>' + t("products.lbl_potency") + '</span><strong>' + escapeHtml(p.sweetness) + "</strong></div>" +
          '<div class="tds-item"><span>' + t("products.lbl_sol25") + '</span><strong>' + escapeHtml(p.solubility) + "</strong></div>" +
          '<div class="tds-item"><span>' + t("products.tds_ph_stab") + '</span><strong>' + escapeHtml(p.phStability) + "</strong></div>" +
          '<div class="tds-item"><span>' + t("products.tds_moisture") + '</span><strong>' + escapeHtml(p.moisture) + "</strong></div>" +
          '<div class="tds-item"><span>' + t("products.tds_ash") + '</span><strong>' + escapeHtml(p.ash) + "</strong></div>" +
          '<div class="tds-item"><span>' + t("products.tds_heavy") + '</span><strong>' + escapeHtml(p.heavyMetals) + "</strong></div>" +
          '<div class="tds-item"><span>' + t("products.tds_micro") + '</span><strong>' + escapeHtml(p.microbiology) + "</strong></div>" +
        "</div>" +
        '<p style="margin-top:12px;font-size:0.92rem;"><strong>' + t("products.tds_sensory") + ':</strong> ' + escapeHtml(p.sensory) + "</p>" +
        '<p style="margin-top:8px;font-size:0.92rem;"><strong>' + t("products.tds_apps") + ':</strong> ' + escapeHtml(p.applications) + "</p>" +
        '<p style="margin-top:8px;font-size:0.92rem;"><strong>' + t("products.tds_reg") + ':</strong> ' + escapeHtml(p.regulatory) + "</p>" +
        '<p style="margin-top:8px;font-size:0.92rem;"><strong>' + t("products.tds_pkg") + ':</strong> ' + escapeHtml(p.packaging) + "</p>" +
        '<p style="margin-top:8px;font-size:0.92rem;"><strong>' + t("products.tds_storage") + ':</strong> ' + escapeHtml(p.storage) + "</p>" +
        '<p style="margin-top:14px;font-size:0.8rem;color:#62776E;">' + t("products.tds_disclaimer") + "</p>";

      if (tdsRequestLink) {
        tdsRequestLink.href = "contact.html?series=" + encodeURIComponent(seriesCode) + "&type=sample&lang=" + encodeURIComponent(lang);
      }
    }

    function openTdsModal(seriesCode) {
      if (!getLocalizedProduct(seriesCode) || !tdsModal) return;
      activeTdsCode = seriesCode;
      renderTdsModal(seriesCode);
      tdsModal.classList.add("open");
      tdsModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeTdsModal() {
      if (!tdsModal) return;
      activeTdsCode = null;
      tdsModal.classList.remove("open");
      tdsModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-open-tds]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openTdsModal(btn.getAttribute("data-open-tds"));
      });
    });

    if (tdsClose) tdsClose.addEventListener("click", closeTdsModal);
    if (tdsModal) {
      tdsModal.addEventListener("click", function (e) {
        if (e.target === tdsModal) closeTdsModal();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && tdsModal.classList.contains("open")) closeTdsModal();
      });
    }
    if (tdsPrintBtn) {
      tdsPrintBtn.addEventListener("click", function () { window.print(); });
    }

    /* ------------------------------------------------------------------------
       5. Products Page: R&D Sweetness Equivalency & Dosage Estimator
       ------------------------------------------------------------------------ */
    const calcSeries = document.getElementById("calc-series");
    const calcMatrix = document.getElementById("calc-matrix");
    const calcBrix = document.getElementById("calc-brix");
    const outDosage = document.getElementById("calc-out-dosage");
    const outPpm = document.getElementById("calc-out-ppm");
    const outGuidance = document.getElementById("calc-out-guidance");
    const outSampleLink = document.getElementById("calc-sample-link");

    function updateCalculator(animatePulse) {
      if (!calcSeries || !calcMatrix || !calcBrix || !outDosage || !outPpm || !outGuidance) return;
      const code = calcSeries.value;
      const matrix = calcMatrix.value;
      const sucrosePct = parseFloat(calcBrix.value) || 8;
      const factor = getSweetnessFactor(code);
      const p = getLocalizedProduct(code);
      if (!p) return;

      const targetSucroseMgL = sucrosePct * 10000;
      const dosageMgL = targetSucroseMgL / factor;
      const roundedMgL = dosageMgL >= 100 ? Math.round(dosageMgL) : Math.round(dosageMgL * 10) / 10;

      outDosage.textContent = roundedMgL.toLocaleString() + " mg/L";
      outPpm.textContent = roundedMgL.toLocaleString() + " ppm";

      const guidance = t("dynamic.calc_guidance." + matrix);
      outGuidance.innerHTML =
        "<strong>" + escapeHtml(code) + " (" + escapeHtml(p.name) + "):</strong> " + escapeHtml(p.sensory || "") + ". " + escapeHtml(guidance);

      if (animatePulse && !prefersReducedMotion()) {
        [outDosage, outPpm].forEach(function (el) {
          if (el.animate) {
            el.animate(
              [{ transform: "scale(1.08)", color: "#2A7A50" }, { transform: "scale(1)", color: "#0D3B2E" }],
              { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
            );
          }
        });
      }

      if (outSampleLink) {
        outSampleLink.href = "contact.html?series=" + encodeURIComponent(code) + "&type=sample&lang=" + encodeURIComponent(getLang());
      }
    }

    if (calcSeries && calcMatrix && calcBrix) {
      calcSeries.addEventListener("change", function () { updateCalculator(true); });
      calcMatrix.addEventListener("change", function () { updateCalculator(true); });
      calcBrix.addEventListener("input", function () { updateCalculator(true); });
      updateCalculator(false);
    }

    /* ------------------------------------------------------------------------
       6. Applications Page: Interactive Food Matrix Selector
       ------------------------------------------------------------------------ */
    const matrixTabs = document.querySelectorAll(".matrix-tab[data-matrix]");
    const matrixPanel = document.getElementById("matrix-panel");
    const matrixTitle = document.getElementById("matrix-title");
    const matrixDesc = document.getElementById("matrix-desc");
    const matrixSeries = document.getElementById("matrix-series");
    const matrixDosage = document.getElementById("matrix-dosage");
    const matrixStability = document.getElementById("matrix-stability");
    const matrixTip = document.getElementById("matrix-tip");
    const matrixSampleBtn = document.getElementById("matrix-sample-btn");
    let activeMatrixKey = "sparkling";

    function renderMatrixPanel(key, animate) {
      const lang = getLang();
      const dict = window.FEECORE_I18N && window.FEECORE_I18N.dict;
      if (!dict || !dict[lang] || !dict[lang].dynamic || !dict[lang].dynamic.matrix) return;
      const data = dict[lang].dynamic.matrix[key] || dict.en.dynamic.matrix[key];
      if (!data || !matrixTitle) return;

      activeMatrixKey = key;
      matrixTitle.textContent = data.title;
      matrixDesc.textContent = data.desc;
      matrixSeries.textContent = data.series;
      matrixDosage.textContent = data.dosage;
      matrixStability.textContent = data.stability;
      matrixTip.textContent = data.tip;

      if (animate && matrixPanel) {
        matrixPanel.classList.remove("panel-anim");
        void matrixPanel.offsetWidth;
        matrixPanel.classList.add("panel-anim");
      }

      if (matrixSampleBtn) {
        const primaryCode = (data.series || "RM").split(" ")[0].replace(/[^A-Z]/g, "");
        matrixSampleBtn.href = "contact.html?series=" + encodeURIComponent(primaryCode) + "&type=sample&lang=" + encodeURIComponent(lang);
      }
    }

    if (matrixTabs.length && matrixTitle) {
      matrixTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          const key = tab.getAttribute("data-matrix");
          if (!key) return;
          matrixTabs.forEach(function (el) { el.classList.remove("active"); });
          tab.classList.add("active");
          renderMatrixPanel(key, true);
        });
      });
      renderMatrixPanel(activeMatrixKey, false);
    }

    /* ------------------------------------------------------------------------
       7. Home Page Hero: Interactive 6-Point Stevia Leaf Explorer (content.json)
       ------------------------------------------------------------------------ */
    const DEFAULT_LEAF_ORDER = ["RA", "RM", "SG", "GSG", "STV", "RD"];
    const DEFAULT_LEAF_COORDS = {
      RA:  [50.5, 22.0],
      RM:  [76.0, 42.5],
      SG:  [77.5, 60.0],
      GSG: [57.0, 80.0],
      STV: [29.5, 68.0],
      RD:  [27.5, 51.0]
    };

    const leafStage = document.getElementById("stevia-leaf-explorer");
    const leafHotspots = document.querySelectorAll(".leaf-hotspot[data-leaf-code]");
    const leafCallout = document.getElementById("leaf-callout");
    const leafCalloutCode = document.getElementById("leaf-callout-code");
    const leafCalloutName = document.getElementById("leaf-callout-name");
    const veinGlowLine = document.getElementById("vein-active-glow");
    const veinSparkDot = document.getElementById("vein-spark-dot");
    const veinBaseLines = document.querySelectorAll(".vein-base[data-vein]");
    const ingPop = document.getElementById("hero-ingredient-pop");
    const ingPopCode = document.getElementById("ing-pop-code");
    const ingPopTag = document.getElementById("ing-pop-tag");
    const ingPopCounter = document.getElementById("ing-pop-counter");
    const ingPopName = document.getElementById("ing-pop-name");
    const ingPopDesc = document.getElementById("ing-pop-desc");
    const ingMetric1Lbl = document.getElementById("ing-metric1-lbl");
    const ingMetric1Val = document.getElementById("ing-metric1-val");
    const ingMetric2Lbl = document.getElementById("ing-metric2-lbl");
    const ingMetric2Val = document.getElementById("ing-metric2-val");
    const ingMeter1Fill = document.getElementById("ing-meter1-fill");
    const ingMeter2Fill = document.getElementById("ing-meter2-fill");
    const ingPopLink = document.getElementById("ing-pop-link");
    const ingPills = document.querySelectorAll(".ing-pill[data-leaf-code]");
    const ingPrevBtn = document.getElementById("ing-prev-btn");
    const ingNextBtn = document.getElementById("ing-next-btn");
    let activeLeafCode = "RA";

    function getLeafConfigList() {
      const c = getContent();
      if (c && Array.isArray(c.leafExplorer) && c.leafExplorer.length) {
        return c.leafExplorer;
      }
      return DEFAULT_LEAF_ORDER.map(function (code) {
        const prod = getProductEntry(code);
        return {
          code: code,
          x: DEFAULT_LEAF_COORDS[code][0],
          y: DEFAULT_LEAF_COORDS[code][1],
          calloutPos: "right",
          m1Pct: 96,
          m2Pct: 88,
          isSolFirst: code === "GSG",
          m1Val: code === "GSG" ? "20% – 25% w/w" : (prod && prod.hplcText ? prod.hplcText : "≥95%"),
          m2Val: prod && prod.sweetnessText ? prod.sweetnessText : "150× – 200×"
        };
      });
    }

    function getLeafItem(code) {
      const list = getLeafConfigList();
      return list.find(function (item) { return item.code === code; }) || null;
    }

    function applyLeafHotspotsConfig() {
      const c = getContent();
      if (!c || !leafStage) return;
      if (c.site && c.site.images && c.site.images.heroLeaf) {
        const heroImg = leafStage.querySelector(".hero-leaf-img");
        if (heroImg) heroImg.setAttribute("src", c.site.images.heroLeaf);
      }
      const list = getLeafConfigList();
      list.forEach(function (item) {
        const btn = leafStage.querySelector('.leaf-hotspot[data-leaf-code="' + item.code + '"]');
        if (btn) {
          if (typeof item.x === "number") btn.style.setProperty("--x", item.x + "%");
          if (typeof item.y === "number") btn.style.setProperty("--y", item.y + "%");
          if (item.calloutPos) btn.setAttribute("data-callout-pos", item.calloutPos);
        }
        const vLine = document.querySelector('.vein-base[data-vein="' + item.code + '"]');
        if (vLine && typeof item.x === "number" && typeof item.y === "number") {
          vLine.setAttribute("x2", String(item.x));
          vLine.setAttribute("y2", String(item.y));
        }
      });
    }

    function animateLeafVein(code, animate) {
      const item = getLeafItem(code);
      if (!item) return;
      const hubX = 51.5;
      const hubY = 50.5;
      const ptX = typeof item.x === "number" ? item.x : 50.5;
      const ptY = typeof item.y === "number" ? item.y : 22.0;

      veinBaseLines.forEach(function (line) {
        line.classList.toggle("active-vein", line.getAttribute("data-vein") === code);
      });

      if (veinGlowLine) {
        veinGlowLine.setAttribute("x1", String(hubX));
        veinGlowLine.setAttribute("y1", String(hubY));
        veinGlowLine.setAttribute("x2", String(ptX));
        veinGlowLine.setAttribute("y2", String(ptY));
        if (animate) {
          veinGlowLine.classList.remove("vein-draw");
          void veinGlowLine.getBoundingClientRect();
          veinGlowLine.classList.add("vein-draw");
        }
      }

      if (veinSparkDot) {
        if (animate && !prefersReducedMotion() && veinSparkDot.animate) {
          veinSparkDot.setAttribute("cx", String(hubX));
          veinSparkDot.setAttribute("cy", String(hubY));
          if (veinSparkDot._sparkAnim) {
            try { veinSparkDot._sparkAnim.cancel(); } catch (e) {}
          }
          veinSparkDot._sparkAnim = veinSparkDot.animate(
            [
              { cx: hubX + "px", cy: hubY + "px", opacity: 0.4, r: "1.8px" },
              { cx: ptX + "px", cy: ptY + "px", opacity: 1, r: "1.45px" }
            ],
            { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
          );
        } else {
          veinSparkDot.setAttribute("cx", String(ptX));
          veinSparkDot.setAttribute("cy", String(ptY));
        }
      }
    }

    function positionLeafCallout(hotspotEl) {
      if (!leafStage || !leafCallout || !hotspotEl) return;
      const stageRect = leafStage.getBoundingClientRect();
      const spotRect = hotspotEl.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) return;

      const cx = spotRect.left - stageRect.left + spotRect.width / 2;
      const cy = spotRect.top - stageRect.top + spotRect.height / 2;
      const posPref = hotspotEl.getAttribute("data-callout-pos") || "right";
      const isNarrow = stageRect.width < 370;

      let pos = posPref;
      const calloutW = leafCallout.offsetWidth || 110;
      const calloutH = leafCallout.offsetHeight || 30;
      const spotHalfW = spotRect.width / 2;
      const spotHalfH = spotRect.height / 2;

      if (pos === "right" && (cx + spotHalfW + 12 + calloutW > stageRect.width - 8)) pos = "left";
      if (pos === "left" && (cx - spotHalfW - 12 - calloutW < 8)) pos = "right";
      if (pos === "top" && (cy - spotHalfH - 12 - calloutH < 8)) pos = "bottom";

      leafCallout.classList.remove("pos-right", "pos-left", "pos-top", "pos-bottom", "pos-bottom-left");

      let leftPx = cx;
      let topPx = cy;
      if (pos === "right") {
        leftPx = Math.min(cx + spotHalfW + 10, Math.max(8, stageRect.width - calloutW - 8));
        topPx = Math.min(Math.max(cy, calloutH / 2 + 8), stageRect.height - calloutH / 2 - 8);
        leafCallout.classList.add("pos-right");
      } else if (pos === "left") {
        leftPx = Math.max(cx - spotHalfW - 10, Math.min(stageRect.width - 8, calloutW + 8));
        topPx = Math.min(Math.max(cy, calloutH / 2 + 8), stageRect.height - calloutH / 2 - 8);
        leafCallout.classList.add("pos-left");
      } else if (pos === "top") {
        const halfW = calloutW / 2;
        leftPx = Math.min(Math.max(cx, halfW + 8), stageRect.width - halfW - 8);
        topPx = Math.max(cy - spotHalfH - 10, calloutH + 8);
        leafCallout.classList.add("pos-top");
      } else if (pos === "bottom") {
        if (cx < stageRect.width * 0.4) {
          const desiredLeft = Math.max(calloutW * 0.22 + 8, Math.min(cx - calloutW * 0.22, stageRect.width - calloutW - 8));
          leftPx = desiredLeft;
          topPx = Math.min(cy + spotHalfH + 10, stageRect.height - calloutH - 6);
          leafCallout.classList.add("pos-bottom-left");
        } else {
          const halfW = calloutW / 2;
          leftPx = Math.min(Math.max(cx, halfW + 8), stageRect.width - halfW - 8);
          topPx = Math.min(cy + spotHalfH + 10, stageRect.height - calloutH - 6);
          leafCallout.classList.add("pos-bottom");
        }
      } else {
        const halfW = calloutW / 2;
        leftPx = Math.min(Math.max(cx, halfW + 8), stageRect.width - halfW - 8);
        topPx = Math.min(cy + spotHalfH + 10, stageRect.height - calloutH - 8);
        leafCallout.classList.add("pos-bottom");
      }

      if (isNarrow && pos === "left" && leftPx - calloutW < 6) {
        leftPx = calloutW + 6;
      }

      leafCallout.style.left = leftPx + "px";
      leafCallout.style.top = topPx + "px";
    }

    function renderLeafIngredient(code, animate) {
      if (!leafStage) return;
      const list = getLeafConfigList();
      const item = getLeafItem(code);
      if (!item) return;
      activeLeafCode = code;
      const idx = list.findIndex(function (x) { return x.code === code; });
      const lang = getLang();
      const loc = (item[lang]) || {};
      const prodLoc = (getProductEntry(code) && getProductEntry(code)[lang]) || {};

      if (animate) leafStage.classList.add("has-interacted");

      let activeSpotEl = null;
      leafHotspots.forEach(function (btn) {
        const isAct = btn.getAttribute("data-leaf-code") === code;
        btn.classList.toggle("active", isAct);
        btn.setAttribute("aria-pressed", String(isAct));
        if (isAct) {
          activeSpotEl = btn;
          if (animate) {
            btn.classList.remove("bursting");
            void btn.offsetWidth;
            btn.classList.add("bursting");
          }
        }
      });

      ingPills.forEach(function (pill) {
        const isAct = pill.getAttribute("data-leaf-code") === code;
        pill.classList.toggle("active", isAct);
        pill.setAttribute("aria-pressed", String(isAct));
      });

      animateLeafVein(code, animate);

      if (leafCallout && leafCalloutCode && leafCalloutName) {
        leafCalloutCode.textContent = code;
        leafCalloutName.textContent = loc.short || loc.name || prodLoc.title || code;
        positionLeafCallout(activeSpotEl);
        if (animate) {
          leafCallout.classList.remove("pop");
          void leafCallout.offsetWidth;
          leafCallout.classList.add("pop");
        }
      }

      if (ingPopCode) ingPopCode.textContent = code;
      if (ingPopTag) ingPopTag.textContent = loc.tag || prodLoc.tag || "";
      if (ingPopCounter) ingPopCounter.textContent = (idx + 1) + " / " + list.length;
      if (ingPopName) ingPopName.textContent = loc.name || prodLoc.title || code;
      if (ingPopDesc) ingPopDesc.textContent = loc.desc || prodLoc.desc || "";

      if (item.isSolFirst) {
        if (ingMetric1Lbl) ingMetric1Lbl.textContent = t("home.leaf_solubility");
        if (ingMetric1Val) ingMetric1Val.textContent = item.m1Val || "20% – 25% w/w";
        if (ingMetric2Lbl) ingMetric2Lbl.textContent = t("home.lbl_sweetness");
        if (ingMetric2Val) ingMetric2Val.textContent = item.m2Val || "";
      } else {
        if (ingMetric1Lbl) ingMetric1Lbl.textContent = t("home.lbl_purity");
        if (ingMetric1Val) ingMetric1Val.textContent = item.m1Val || "";
        if (ingMetric2Lbl) ingMetric2Lbl.textContent = t("home.lbl_sweetness");
        if (ingMetric2Val) ingMetric2Val.textContent = item.m2Val || "";
      }

      if (ingMeter1Fill && ingMeter2Fill) {
        const p1 = typeof item.m1Pct === "number" ? item.m1Pct : 95;
        const p2 = typeof item.m2Pct === "number" ? item.m2Pct : 90;
        if (animate && !prefersReducedMotion()) {
          ingMeter1Fill.style.transition = "none";
          ingMeter2Fill.style.transition = "none";
          ingMeter1Fill.style.width = "0%";
          ingMeter2Fill.style.width = "0%";
          void ingMeter1Fill.offsetWidth;
          window.requestAnimationFrame(function () {
            ingMeter1Fill.style.transition = "";
            ingMeter2Fill.style.transition = "";
            ingMeter1Fill.style.width = p1 + "%";
            ingMeter2Fill.style.width = p2 + "%";
          });
        } else {
          ingMeter1Fill.style.width = p1 + "%";
          ingMeter2Fill.style.width = p2 + "%";
        }
      }

      if (ingPopLink) {
        const langQuery = lang !== "en" ? "?lang=" + encodeURIComponent(lang) : "";
        ingPopLink.href = "products.html" + langQuery + "#" + code.toLowerCase();
      }

      if (animate && ingPop) {
        ingPop.classList.remove("pop-anim");
        void ingPop.offsetWidth;
        ingPop.classList.add("pop-anim");
      }
    }

    if (leafStage && leafHotspots.length) {
      applyLeafHotspotsConfig();
      leafHotspots.forEach(function (btn) {
        btn.addEventListener("click", function () {
          renderLeafIngredient(btn.getAttribute("data-leaf-code"), true);
        });
      });
      ingPills.forEach(function (pill) {
        pill.addEventListener("click", function () {
          renderLeafIngredient(pill.getAttribute("data-leaf-code"), true);
        });
      });
      if (ingPrevBtn) {
        ingPrevBtn.addEventListener("click", function () {
          const list = getLeafConfigList();
          const idx = list.findIndex(function (x) { return x.code === activeLeafCode; });
          const prev = list[(idx - 1 + list.length) % list.length].code;
          renderLeafIngredient(prev, true);
        });
      }
      if (ingNextBtn) {
        ingNextBtn.addEventListener("click", function () {
          const list = getLeafConfigList();
          const idx = list.findIndex(function (x) { return x.code === activeLeafCode; });
          const next = list[(idx + 1) % list.length].code;
          renderLeafIngredient(next, true);
        });
      }
      window.addEventListener("resize", function () {
        const activeSpot = leafStage.querySelector('.leaf-hotspot[data-leaf-code="' + activeLeafCode + '"]');
        positionLeafCallout(activeSpot);
      });
      renderLeafIngredient(activeLeafCode, false);
      if (!prefersReducedMotion()) {
        window.setTimeout(function () { animateLeafVein(activeLeafCode, true); }, 420);
      }
    }

    /* ------------------------------------------------------------------------
       8. Home Page: Dynamic 3D Rotary Photo Carousel + Independent Story
       ------------------------------------------------------------------------ */
    const rotaryRoot = document.getElementById("rotary-showcase");
    const rotaryStage = document.getElementById("rotary-stage");
    const rotaryTrack = document.getElementById("rotary-track");
    const rotaryThumbsWrap = document.querySelector(".rotary-dial-thumbs");
    const rotaryStepsWrap = document.querySelector(".rotary-story-steps");
    const rotaryPrevBtn = document.getElementById("rotary-prev-btn");
    const rotaryNextBtn = document.getElementById("rotary-next-btn");
    const rotaryAutoBtn = document.getElementById("rotary-auto-btn");
    const rotaryAutoText = document.getElementById("rotary-auto-text");
    const rotaryRingProgress = document.getElementById("rotary-ring-progress");
    const storyContent = document.getElementById("rotary-story-content");
    const storyTag = document.getElementById("rotary-story-tag");
    const storyTitle = document.getElementById("rotary-story-title");
    const storyDesc = document.getElementById("rotary-story-desc");
    const storyH1 = document.getElementById("rotary-story-h1");
    const storyH2 = document.getElementById("rotary-story-h2");
    const storyH3 = document.getElementById("rotary-story-h3");
    const storyCta = document.getElementById("rotary-story-cta");

    const ROTARY_DURATION = 5000;
    const RING_CIRC = 113.1;

    let rotarySlides = [];
    let rotaryIndex = 0;
    let rotaryAutoPlaying = !prefersReducedMotion();
    let rotaryHovered = false;
    let rotaryInView = true;
    let rotaryElapsed = 0;
    let rotaryLastTs = 0;

    function getRotarySlidesList() {
      const c = getContent();
      if (c && Array.isArray(c.rotarySlides) && c.rotarySlides.length) {
        return c.rotarySlides.filter(function (s) { return s && s.enabled !== false; });
      }
      const imgs = (c && c.site && c.site.images) || {};
      return [
        { id: "s1", enabled: true, image: imgs.aboutCultivation || "assets/images/stevia-cultivation.jpg" },
        { id: "s2", enabled: true, image: imgs.aboutProcess2 || "assets/images/stevia-dried-leaf.jpg" },
        { id: "s3", enabled: true, image: imgs.aboutProcess3 || "assets/images/extract-powder-spoon.jpg" },
        { id: "s4", enabled: true, image: imgs.aboutLabHplc || "assets/images/lab-hplc-analysis.jpg" },
        { id: "s5", enabled: true, image: "assets/images/lab-qc-scientist.jpg" },
        { id: "s6", enabled: true, image: imgs.aboutProcess4 || "assets/images/lab-formulation-pipette.jpg" }
      ];
    }

    function buildRotaryDOM() {
      if (!rotaryRoot || !rotaryTrack) return;
      rotarySlides = getRotarySlidesList();
      if (!rotarySlides.length) return;
      if (rotaryIndex >= rotarySlides.length) rotaryIndex = 0;

      // Build 3D photo cards
      rotaryTrack.innerHTML = "";
      rotarySlides.forEach(function (slide, i) {
        const fig = document.createElement("figure");
        fig.className = "rotary-card" + (i === rotaryIndex ? " is-active" : "");
        fig.setAttribute("data-rotary-idx", String(i));
        const img = document.createElement("img");
        img.src = slide.image || "assets/images/stevia-cultivation.jpg";
        img.alt = slide.alt || "";
        const cap = document.createElement("figcaption");
        cap.className = "rotary-caption";
        cap.innerHTML =
          '<span class="rotary-cap-num" data-rotary-cap-num>' + pad2(i + 1) + " / " + pad2(rotarySlides.length) + "</span>" +
          '<span class="rotary-cap-title" data-rotary-cap-title></span>';
        fig.appendChild(img);
        fig.appendChild(cap);
        fig.addEventListener("click", function () {
          const n = rotarySlides.length;
          if (n <= 1) return;
          if (i === rotaryIndex - 1 || (rotaryIndex === 0 && i === n - 1)) {
            renderRotarySlide(rotaryIndex - 1, true);
          } else {
            renderRotarySlide(rotaryIndex + 1, true);
          }
        });
        rotaryTrack.appendChild(fig);
      });

      // Build 6+ rotary thumbnail nodes
      if (rotaryThumbsWrap) {
        rotaryThumbsWrap.style.gridTemplateColumns = "repeat(" + Math.min(rotarySlides.length, 8) + ", 1fr)";
        rotaryThumbsWrap.innerHTML = "";
        rotarySlides.forEach(function (slide, i) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "rotary-thumb" + (i === rotaryIndex ? " active" : "");
          btn.setAttribute("data-rotary-goto", String(i));
          btn.setAttribute("role", "tab");
          btn.setAttribute("aria-selected", String(i === rotaryIndex));
          btn.innerHTML =
            '<img src="' + escapeHtml(slide.image || "") + '" alt="">' +
            '<span class="rotary-thumb-num">' + pad2(i + 1) + "</span>";
          btn.addEventListener("click", function () {
            if (i !== rotaryIndex) renderRotarySlide(i, true);
            else rotaryElapsed = 0;
          });
          rotaryThumbsWrap.appendChild(btn);
        });
      }

      // Build story progress bars
      if (rotaryStepsWrap) {
        rotaryStepsWrap.innerHTML = "";
        rotarySlides.forEach(function (_, i) {
          const bar = document.createElement("button");
          bar.type = "button";
          bar.className = "rotary-step-bar" + (i === rotaryIndex ? " active" : "");
          bar.setAttribute("data-rotary-goto", String(i));
          bar.setAttribute("aria-label", "Slide " + (i + 1));
          bar.addEventListener("click", function () {
            if (i !== rotaryIndex) renderRotarySlide(i, true);
            else rotaryElapsed = 0;
          });
          rotaryStepsWrap.appendChild(bar);
        });
      }
    }

    function getRotarySlideData(idx) {
      const slide = rotarySlides[idx];
      if (!slide) return null;
      const lang = getLang();
      if (slide[lang] && typeof slide[lang] === "object") return slide[lang];
      return (slide.en && typeof slide.en === "object") ? slide.en : null;
    }

    function updateRotaryAutoUI() {
      if (!rotaryAutoBtn) return;
      rotaryAutoBtn.classList.toggle("is-paused", !rotaryAutoPlaying);
      rotaryAutoBtn.setAttribute("aria-pressed", String(rotaryAutoPlaying));
      const label = rotaryAutoPlaying ? t("home.rotary_auto_on") : t("home.rotary_auto_off");
      rotaryAutoBtn.setAttribute("aria-label", label);
      rotaryAutoBtn.setAttribute("title", label);
      if (rotaryAutoText) {
        rotaryAutoText.textContent = rotaryAutoPlaying ? t("home.rotary_auto_badge") : t("home.rotary_pause_badge");
      }
      if (!rotaryAutoPlaying && rotaryRingProgress) {
        rotaryRingProgress.style.strokeDashoffset = String(RING_CIRC);
      }
    }

    function renderRotarySlide(idx, animate) {
      if (!rotaryRoot || !rotarySlides.length) return;
      const cards = rotaryTrack ? rotaryTrack.querySelectorAll(".rotary-card") : [];
      const thumbs = rotaryThumbsWrap ? rotaryThumbsWrap.querySelectorAll(".rotary-thumb") : [];
      const stepBars = rotaryStepsWrap ? rotaryStepsWrap.querySelectorAll(".rotary-step-bar") : [];
      const n = rotarySlides.length;
      rotaryIndex = ((idx % n) + n) % n;
      const lang = getLang();

      cards.forEach(function (card, i) {
        const raw = i - rotaryIndex;
        let diff = raw;
        if (diff > n / 2) diff -= n;
        if (diff < -n / 2) diff += n;

        card.classList.remove("is-active", "is-prev", "is-next", "is-hidden-prev", "is-hidden-next");
        if (n === 1 || diff === 0) {
          card.classList.add("is-active");
        } else if (diff === -1) {
          card.classList.add("is-prev");
        } else if (diff === 1) {
          card.classList.add("is-next");
        } else if (diff < 0) {
          card.classList.add("is-hidden-prev");
        } else {
          card.classList.add("is-hidden-next");
        }

        const sData = getRotarySlideData(i);
        const capNum = card.querySelector("[data-rotary-cap-num]");
        const capTitle = card.querySelector("[data-rotary-cap-title]");
        if (capNum) capNum.textContent = pad2(i + 1) + " / " + pad2(n);
        if (capTitle && sData) capTitle.textContent = sData.short || "";
      });

      thumbs.forEach(function (btn, i) {
        const isAct = i === rotaryIndex;
        btn.classList.toggle("active", isAct);
        btn.setAttribute("aria-selected", String(isAct));
      });
      stepBars.forEach(function (bar, i) {
        const isAct = i === rotaryIndex;
        bar.classList.toggle("active", isAct);
        bar.setAttribute("aria-selected", String(isAct));
      });

      const data = getRotarySlideData(rotaryIndex);
      if (data) {
        if (storyTag) storyTag.textContent = data.tag || "";
        if (storyTitle) storyTitle.textContent = data.title || "";
        if (storyDesc) storyDesc.textContent = data.desc || "";
        if (storyH1) storyH1.textContent = data.h1 || "";
        if (storyH2) storyH2.textContent = data.h2 || "";
        if (storyH3) storyH3.textContent = data.h3 || "";
        if (storyCta) {
          storyCta.textContent = data.cta || "";
          storyCta.href = localizeHref(data.href || "about.html", lang);
        }
      }

      if (animate && storyContent) {
        storyContent.classList.remove("story-anim");
        void storyContent.offsetWidth;
        storyContent.classList.add("story-anim");
      }

      rotaryElapsed = 0;
      if (rotaryRingProgress) {
        rotaryRingProgress.style.strokeDashoffset = String(RING_CIRC);
      }
    }

    if (rotaryRoot && rotaryTrack) {
      buildRotaryDOM();

      if (rotaryPrevBtn) {
        rotaryPrevBtn.addEventListener("click", function () {
          renderRotarySlide(rotaryIndex - 1, true);
        });
      }
      if (rotaryNextBtn) {
        rotaryNextBtn.addEventListener("click", function () {
          renderRotarySlide(rotaryIndex + 1, true);
        });
      }
      if (rotaryAutoBtn) {
        rotaryAutoBtn.addEventListener("click", function () {
          rotaryAutoPlaying = !rotaryAutoPlaying;
          rotaryElapsed = 0;
          updateRotaryAutoUI();
        });
      }

      rotaryRoot.addEventListener("mouseenter", function () { rotaryHovered = true; });
      rotaryRoot.addEventListener("mouseleave", function () { rotaryHovered = false; });

      if (rotaryStage) {
        let touchStartX = 0;
        rotaryStage.addEventListener("touchstart", function (e) {
          if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
        }, { passive: true });
        rotaryStage.addEventListener("touchend", function (e) {
          if (!e.changedTouches || !e.changedTouches[0]) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 40) {
            renderRotarySlide(rotaryIndex + (dx < 0 ? 1 : -1), true);
          }
        }, { passive: true });
      }

      if ("IntersectionObserver" in window) {
        const rotObs = new IntersectionObserver(function (entries) {
          rotaryInView = entries[0].isIntersecting;
        }, { threshold: 0.15 });
        rotObs.observe(rotaryRoot);
      }

      renderRotarySlide(0, false);
      updateRotaryAutoUI();

      function rotaryTick(ts) {
        if (!rotaryLastTs) rotaryLastTs = ts;
        const dt = Math.min(100, ts - rotaryLastTs);
        rotaryLastTs = ts;

        if (rotaryAutoPlaying && !rotaryHovered && rotaryInView && !document.hidden && rotarySlides.length > 1) {
          rotaryElapsed += dt;
          const pct = Math.min(1, rotaryElapsed / ROTARY_DURATION);
          if (rotaryRingProgress) {
            rotaryRingProgress.style.strokeDashoffset = String((1 - pct) * RING_CIRC);
          }
          if (rotaryElapsed >= ROTARY_DURATION) {
            renderRotarySlide(rotaryIndex + 1, true);
          }
        }
        window.requestAnimationFrame(rotaryTick);
      }
      window.requestAnimationFrame(rotaryTick);
    }

    /* ------------------------------------------------------------------------
       9. Contact Page: URL Pre-Selection, Validation & Confirmation Summary
       ------------------------------------------------------------------------ */
    const inquiryForm = document.getElementById("b2b-inquiry-form");
    const confirmationBox = document.getElementById("inquiry-confirmation");
    const resetFormBtn = document.getElementById("submit-another-btn");
    let lastSubmittedData = null;

    function renderConfirmationSummary() {
      if (!lastSubmittedData || !confirmationBox) return;
      const purposeEl = document.getElementById("conf-purpose");
      const regionEl = document.getElementById("conf-region");
      const seriesEl = document.getElementById("conf-series");
      const volEl = document.getElementById("conf-volume");

      const purposeMap = {
        "Request R&D Product Sample": "contact.opt_purp_sample",
        "Request TDS / SDS / COA Documentation": "contact.opt_purp_tds",
        "Commercial Pricing & Bulk Supply": "contact.opt_purp_price",
        "Regulatory & Compliance Inquiry": "contact.opt_purp_reg",
        "Technical Formulation Support": "contact.opt_purp_tech"
      };
      const regionMap = {
        "United States": "contact.opt_region_us",
        "Canada": "contact.opt_region_ca",
        "European Union / United Kingdom": "contact.opt_region_eu",
        "Asia-Pacific": "contact.opt_region_ap",
        "Latin America": "contact.opt_region_la",
        "Middle East & Africa": "contact.opt_region_me",
        "Other International Market": "contact.opt_region_ot"
      };
      const volMap = {
        "R&D Bench / Pilot Trial (1 – 25 kg)": "contact.opt_vol_1",
        "Commercial Launch (25 – 250 kg)": "contact.opt_vol_2",
        "Industrial Supply (250 kg – 5 MT)": "contact.opt_vol_3",
        "Enterprise Volume (>5 Metric Tons)": "contact.opt_vol_4",
        "Exploring / Specification Stage": "contact.opt_vol_5"
      };

      if (purposeEl) purposeEl.textContent = purposeMap[lastSubmittedData.purpose] ? t(purposeMap[lastSubmittedData.purpose]) : lastSubmittedData.purpose;
      if (regionEl) regionEl.textContent = regionMap[lastSubmittedData.region] ? t(regionMap[lastSubmittedData.region]) : lastSubmittedData.region;
      if (seriesEl) seriesEl.textContent = lastSubmittedData.series.length ? lastSubmittedData.series.join(", ") : t("contact.conf_series_general");
      if (volEl) volEl.textContent = volMap[lastSubmittedData.volume] ? t(volMap[lastSubmittedData.volume]) : lastSubmittedData.volume;
    }

    if (inquiryForm) {
      const params = new URLSearchParams(window.location.search);
      const seriesParam = params.get("series");
      const typeParam = params.get("type");

      if (seriesParam) {
        const requested = seriesParam.split(",").map(function (s) { return s.trim().toUpperCase(); });
        inquiryForm.querySelectorAll('input[name="series"]').forEach(function (cb) {
          if (requested.indexOf(cb.value.toUpperCase()) !== -1) cb.checked = true;
        });
      }

      if (typeParam) {
        const purposeSelect = document.getElementById("inquiry-purpose");
        if (purposeSelect) {
          if (typeParam === "sample") purposeSelect.value = "Request R&D Product Sample";
          else if (typeParam === "tds") purposeSelect.value = "Request TDS / SDS / COA Documentation";
        }
      }

      function clearErrors() {
        inquiryForm.querySelectorAll(".form-group.invalid").forEach(function (g) {
          g.classList.remove("invalid");
        });
      }

      function markInvalid(inputEl) {
        const group = inputEl.closest(".form-group");
        if (group) group.classList.add("invalid");
      }

      inquiryForm.addEventListener("submit", function (e) {
        e.preventDefault();
        clearErrors();

        let valid = true;
        const fullName = document.getElementById("full-name");
        const workEmail = document.getElementById("work-email");
        const company = document.getElementById("company-name");
        const region = document.getElementById("market-region");
        const purpose = document.getElementById("inquiry-purpose");
        const message = document.getElementById("inquiry-message");
        const consent = document.getElementById("inquiry-consent");

        if (!fullName.value.trim()) { markInvalid(fullName); valid = false; }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!workEmail.value.trim() || !emailPattern.test(workEmail.value.trim())) { markInvalid(workEmail); valid = false; }
        if (!company.value.trim()) { markInvalid(company); valid = false; }
        if (!region.value) { markInvalid(region); valid = false; }
        if (!purpose.value) { markInvalid(purpose); valid = false; }
        if (!message.value.trim()) { markInvalid(message); valid = false; }

        if (!valid) {
          const firstInvalid = inquiryForm.querySelector(".form-group.invalid .form-control");
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        if (consent && !consent.checked) { consent.focus(); return; }

        const checkedSeries = Array.prototype.slice
          .call(inquiryForm.querySelectorAll('input[name="series"]:checked'))
          .map(function (cb) { return cb.value; });

        const volumeSelect = document.getElementById("annual-volume");
        const refId = "FC-" + new Date().getFullYear() + "-" + Math.floor(100000 + Math.random() * 900000);

        document.getElementById("conf-ref").textContent = refId;
        document.getElementById("conf-name").textContent = fullName.value.trim() + " (" + company.value.trim() + ")";
        document.getElementById("conf-email").textContent = workEmail.value.trim();

        lastSubmittedData = {
          region: region.value,
          purpose: purpose.value,
          series: checkedSeries,
          volume: volumeSelect ? volumeSelect.value : ""
        };
        renderConfirmationSummary();

        const submitBtn = inquiryForm.querySelector('button[type="submit"], input[type="submit"]');
        let submitBtnText = null;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtnText = submitBtn.textContent;
          submitBtn.textContent = "Sending…";
          submitBtn.style.opacity = "0.7";
          submitBtn.style.cursor = "wait";
        }
        function restoreSubmitBtn() {
          if (submitBtn) {
            submitBtn.disabled = false;
            if (submitBtnText !== null) submitBtn.textContent = submitBtnText;
            submitBtn.style.opacity = "";
            submitBtn.style.cursor = "";
          }
        }

        const payload = {
          _subject: "New B2B Inquiry — FEECORE Website (" + refId + ")",
          _template: "table",
          _captcha: "false",
          "Reference ID": refId,
          "Full Name": fullName.value.trim(),
          "Work Email": workEmail.value.trim(),
          "Company": company.value.trim(),
          "Country / Market": region.value,
          "Inquiry Purpose": purpose.value,
          "Series of Interest": checkedSeries.length ? checkedSeries.join(", ") : "Not specified",
          "Estimated Volume": volumeSelect ? volumeSelect.value : "Not specified",
          "Application Details": message.value.trim()
        };

        function showConfirmation() {
          inquiryForm.style.display = "none";
          confirmationBox.classList.add("show");
          confirmationBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }

        // Optimistic submit: confirm instantly, deliver in the background
        showConfirmation();

        const controller = typeof AbortController === "function" ? new AbortController() : null;
        const timer = controller ? window.setTimeout(function () { controller.abort(); }, 10000) : null;

        fetch("https://formsubmit.co/ajax/contact@feecorestevia.com", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload),
          signal: controller ? controller.signal : undefined
        }).then(function (res) { return res.json(); })
          .then(function () {
            if (timer) window.clearTimeout(timer);
            restoreSubmitBtn();
          })
          .catch(function () {
            if (timer) window.clearTimeout(timer);
            restoreSubmitBtn();
            const confP = document.getElementById("inquiry-confirmation");
            if (confP) {
              const note = document.createElement("p");
              note.style.cssText = "margin-top:14px;font-size:0.88rem;color:#8a6d3b;background:#fcf8e3;border:1px solid #faebcc;border-radius:6px;padding:10px 14px;";
              note.textContent = "Note: the form service is unreachable from your network right now. If this was you testing from a restricted network, your inquiry may not have been delivered — please also email us directly at contact@feecorestevia.com to be sure.";
              confP.appendChild(note);
            }
          });
      });

      if (resetFormBtn) {
        resetFormBtn.addEventListener("click", function () {
          inquiryForm.reset();
          clearErrors();
          lastSubmittedData = null;
          confirmationBox.classList.remove("show");
          inquiryForm.style.display = "block";
        });
      }
    }

    /* ------------------------------------------------------------------------
       10. Global Dynamic Scroll-Reveal, Animated Counters & Card Spotlights
       ------------------------------------------------------------------------ */
    (function initScrollRevealAndCounters() {
      const revealEls = document.querySelectorAll("[data-reveal]");
      const counterEls = document.querySelectorAll(".count-up[data-count-to]");

      function animateCounter(el) {
        if (el.getAttribute("data-counted") === "true") return;
        el.setAttribute("data-counted", "true");
        const target = parseFloat(el.getAttribute("data-count-to")) || 0;
        if (prefersReducedMotion()) {
          el.textContent = String(target);
          return;
        }
        const dur = 1200;
        const start = performance.now();
        function tick(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) window.requestAnimationFrame(tick);
        }
        window.requestAnimationFrame(tick);
      }

      if (!("IntersectionObserver" in window)) {
        revealEls.forEach(function (el) { el.classList.add("is-revealed"); });
        counterEls.forEach(animateCounter);
        return;
      }

      const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("is-revealed");
            const meter = el.querySelector(".potency-meter");
            if (meter) meter.classList.add("meter-animated");
            el.querySelectorAll(".count-up[data-count-to]").forEach(animateCounter);
            if (el.classList.contains("count-up")) animateCounter(el);
          } else {
            const r = entry.boundingClientRect;
            const fullyOut = r.bottom < -40 || r.top > window.innerHeight + 40;
            if (!fullyOut) return;
            el.classList.remove("is-revealed");
            const meter = el.querySelector(".potency-meter");
            if (meter) meter.classList.remove("meter-animated");
            el.querySelectorAll(".count-up[data-count-to]").forEach(function (c) {
              c.removeAttribute("data-counted");
              c.textContent = "0";
            });
            if (el.classList.contains("count-up")) {
              el.removeAttribute("data-counted");
              el.textContent = "0";
            }
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });

      revealEls.forEach(function (el) { revealObserver.observe(el); });
      counterEls.forEach(function (el) { revealObserver.observe(el); });

      window.setTimeout(function () {
        revealEls.forEach(function (el) {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight + 40 && r.bottom > 0) {
            el.classList.add("is-revealed");
            el.querySelectorAll(".count-up[data-count-to]").forEach(animateCounter);
            const meter = el.querySelector(".potency-meter");
            if (meter) meter.classList.add("meter-animated");
          }
        });
      }, 60);
    })();

    (function initCardSpotlights() {
      if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      document.querySelectorAll(".spotlight-card").forEach(function (card) {
        card.addEventListener("mousemove", function (e) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", (e.clientX - r.left) + "px");
          card.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
      });
    })();

    /* ------------------------------------------------------------------------
       12. Immersive Application Showcase (Rotating Photo + Synced Panel)
       ------------------------------------------------------------------------ */
    const appShowcase = document.getElementById("app-showcase");
    let appSlideIndex = 0;
    let appSlides = [];
    let appDots = [];
    let appTimer = null;
    const APP_ROTATE_MS = 5200;

    function appText(key, fallback) {
      if (window.FEECORE_I18N && typeof window.FEECORE_I18N.t === "function") {
        const v = window.FEECORE_I18N.t(key);
        if (v) return v;
      }
      return fallback;
    }

    function renderAppSlide(idx, animate) {
      if (!appSlides.length) return;
      appSlideIndex = (idx + appSlides.length) % appSlides.length;
      appSlides.forEach(function (sl, i) { sl.classList.toggle("is-active", i === appSlideIndex); });
      appDots.forEach(function (d, i) {
        d.classList.toggle("active", i === appSlideIndex);
        d.setAttribute("aria-selected", String(i === appSlideIndex));
      });

      const n = appSlideIndex + 1;
      const num = String(n).padStart(2, "0");
      const stageNum = document.getElementById("app-stage-num");
      const curNum = document.getElementById("app-cur-num");
      const titleEl = document.getElementById("app-panel-title");
      const descEl = document.getElementById("app-panel-desc");
      const pillsEl = document.getElementById("app-panel-pills");
      const body = document.getElementById("app-panel-body");

      if (stageNum) {
        stageNum.textContent = num;
        if (animate) { stageNum.classList.remove("num-anim"); void stageNum.offsetWidth; stageNum.classList.add("num-anim"); }
      }
      if (curNum) curNum.textContent = num;
      if (titleEl) titleEl.textContent = appText("home.app" + n + "_title", titleEl.textContent);
      if (descEl) descEl.textContent = appText("home.app" + n + "_desc", descEl.textContent);
      if (pillsEl) {
        const codes = (appSlides[appSlideIndex].getAttribute("data-pills") || "").split(",").filter(Boolean);
        pillsEl.innerHTML = "";
        codes.forEach(function (c) {
          const s = document.createElement("span");
          s.className = "pill";
          s.textContent = c;
          pillsEl.appendChild(s);
        });
      }
      appDots.forEach(function (d, i) {
        const lbl = d.querySelector(".app-dot-label");
        if (lbl) lbl.textContent = appText("home.app" + (i + 1) + "_title", lbl.textContent);
      });
      if (animate && body) {
        body.classList.remove("app-swap"); void body.offsetWidth; body.classList.add("app-swap");
      }
    }

    function stopAppAuto() { if (appTimer) { window.clearInterval(appTimer); appTimer = null; } }
    function startAppAuto() {
      stopAppAuto();
      appTimer = window.setInterval(function () { renderAppSlide(appSlideIndex + 1, true); }, APP_ROTATE_MS);
    }

    (function initAppShowcase() {
      if (!appShowcase) return;
      appSlides = Array.prototype.slice.call(appShowcase.querySelectorAll(".app-slide"));
      appDots = Array.prototype.slice.call(appShowcase.querySelectorAll(".app-dot"));
      if (!appSlides.length) return;

      appDots.forEach(function (d) {
        d.addEventListener("click", function () {
          const i = parseInt(d.getAttribute("data-app-goto"), 10);
          if (!isNaN(i)) { renderAppSlide(i, true); startAppAuto(); }
        });
      });
      const stage = document.getElementById("app-stage");
      if (stage) stage.addEventListener("click", function () { renderAppSlide(appSlideIndex + 1, true); startAppAuto(); });
      appShowcase.addEventListener("mouseenter", stopAppAuto);
      appShowcase.addEventListener("mouseleave", startAppAuto);

      // Scroll-wheel navigation: switch slides while inside the frame,
      // release page scroll at the first/last slide boundaries.
      let wheelAcc = 0;
      let wheelLock = false;
      appShowcase.addEventListener("wheel", function (e) {
        if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
        const dir = e.deltaY > 0 ? 1 : -1;
        const atLast = appSlideIndex === appSlides.length - 1;
        const atFirst = appSlideIndex === 0;
        if ((dir > 0 && atLast) || (dir < 0 && atFirst)) {
          wheelAcc = 0;
          return;
        }
        e.preventDefault();
        if (wheelLock) return;
        wheelAcc += e.deltaY;
        if (Math.abs(wheelAcc) >= 40) {
          renderAppSlide(appSlideIndex + (wheelAcc > 0 ? 1 : -1), true);
          startAppAuto();
          wheelAcc = 0;
          wheelLock = true;
          window.setTimeout(function () { wheelLock = false; }, 650);
        }
      }, { passive: false });
      document.addEventListener("visibilitychange", function () { if (document.hidden) stopAppAuto(); else startAppAuto(); });

      renderAppSlide(0, false);
      startAppAuto();
    })();

    /* ------------------------------------------------------------------------
       13. Sustainability & Innovation Story Showcase (4 Rotating Chapters)
       ------------------------------------------------------------------------ */
    const susShowcase = document.getElementById("sus-showcase");
    let susIndex = 0;
    let susImgs = [];
    let susNavItems = [];
    let susTimer = null;
    const SUS_INTERVAL_MS = 6000;

    function susText(key, fallback) {
      if (window.FEECORE_I18N && typeof window.FEECORE_I18N.t === "function") {
        const v = window.FEECORE_I18N.t(key);
        if (v) return v;
      }
      return fallback;
    }

    function renderSusSlide(idx, animate) {
      if (!susImgs.length) return;
      susIndex = (idx + susImgs.length) % susImgs.length;
      susImgs.forEach(function (im, i) { im.classList.toggle("is-active", i === susIndex); });
      susNavItems.forEach(function (b, i) {
        b.classList.toggle("active", i === susIndex);
        b.classList.toggle("done", i < susIndex);
        b.setAttribute("aria-selected", String(i === susIndex));
      });

      const n = susIndex + 1;
      const titleEl = document.getElementById("sus-slide-title");
      const descEl = document.getElementById("sus-slide-desc");
      const copyEl = document.getElementById("sus-slide-copy");
      if (titleEl) titleEl.textContent = susText("home.sus_s" + n + "_title", titleEl.textContent);
      if (descEl) descEl.textContent = susText("home.sus_s" + n + "_desc", descEl.textContent);
      susNavItems.forEach(function (b, i) {
        const lbl = b.querySelector(".sus-nav-label");
        if (lbl) lbl.textContent = susText("home.sus_s" + (i + 1) + "_nav", lbl.textContent);
      });
      if (animate && copyEl) {
        copyEl.classList.remove("sus-swap"); void copyEl.offsetWidth; copyEl.classList.add("sus-swap");
      }
    }

    function stopSusAuto() { if (susTimer) { window.clearInterval(susTimer); susTimer = null; } }
    function startSusAuto() {
      stopSusAuto();
      susTimer = window.setInterval(function () { renderSusSlide(susIndex + 1, true); }, SUS_INTERVAL_MS);
    }

    (function initSusShowcase() {
      if (!susShowcase) return;
      susImgs = Array.prototype.slice.call(susShowcase.querySelectorAll(".sus-img"));
      susNavItems = Array.prototype.slice.call(susShowcase.querySelectorAll(".sus-nav-item"));
      if (!susImgs.length) return;

      susShowcase.style.setProperty("--sus-interval", (SUS_INTERVAL_MS / 1000) + "s");
      susNavItems.forEach(function (b) {
        b.addEventListener("click", function () {
          const i = parseInt(b.getAttribute("data-sus-goto"), 10);
          if (!isNaN(i)) { renderSusSlide(i, true); startSusAuto(); }
        });
      });
      susShowcase.addEventListener("mouseenter", stopSusAuto);
      susShowcase.addEventListener("mouseleave", startSusAuto);
      document.addEventListener("visibilitychange", function () { if (document.hidden) stopSusAuto(); else startSusAuto(); });

      renderSusSlide(0, false);
      startSusAuto();
    })();

    /* ------------------------------------------------------------------------
       14. In-Card Mini Sugar Replacement Calculators (One Per Series)
       ------------------------------------------------------------------------ */
    (function initCardCalcs() {
      const calcs = Array.prototype.slice.call(document.querySelectorAll(".card-calc"));
      if (!calcs.length) return;
      const CAP_G = 100;

      function fmtSugar(g) {
        if (g >= 1000) {
          const kg = g / 1000;
          return (kg >= 10 ? Math.round(kg) : Math.round(kg * 10) / 10) + " kg";
        }
        return Math.round(g) + " g";
      }

      function pulse(el) {
        el.classList.remove("value-pulse");
        void el.offsetWidth;
        el.classList.add("value-pulse");
      }

      calcs.forEach(function (calc) {
        const factor = parseFloat(calc.getAttribute("data-factor")) || 175;
        const range = calc.querySelector(".card-calc-range");
        const sugarVal = calc.querySelector(".card-calc-sugar-val");
        const steviaVal = calc.querySelector(".card-calc-stevia-val");
        if (!range || !sugarVal || !steviaVal) return;

        function render(animate) {
          const maxG = CAP_G * factor;
          range.max = String(maxG);
          range.step = String(Math.max(1, Math.round(maxG / 100)));
          let sugarG = parseFloat(range.value) || 0;
          sugarG = Math.min(maxG, Math.max(0, sugarG));
          range.value = String(sugarG);
          const steviaG = Math.min(CAP_G, sugarG / factor);
          sugarVal.textContent = fmtSugar(sugarG);
          steviaVal.textContent = (steviaG >= 10 ? Math.round(steviaG) : Math.round(steviaG * 10) / 10) + " g";
          range.style.setProperty("--range-fill", (sugarG / maxG * 100) + "%");
          if (animate) { pulse(sugarVal); pulse(steviaVal); }
        }

        range.addEventListener("input", function () { render(true); });
        render(false);
      });
    })();

    /* ------------------------------------------------------------------------
       15. Measure header height so the intro block fills the first screen
       ------------------------------------------------------------------------ */
    (function initIntroFill() {
      const cta = document.getElementById("immersive-cta");
      if (!cta) return;
      function setHeaderVar() {
        const util = document.querySelector(".utility-bar");
        const head = document.querySelector(".site-header");
        const h = (util ? util.offsetHeight : 0) + (head ? head.offsetHeight : 0);
        if (h > 0) document.documentElement.style.setProperty("--site-header-h", h + "px");
      }
      setHeaderVar();
      window.addEventListener("resize", setHeaderVar);
      window.addEventListener("load", setHeaderVar);
    })();

    /* ------------------------------------------------------------------------
       16. Intro Block Mouse Parallax (photos and content follow the cursor)
       ------------------------------------------------------------------------ */
    (function initCtaParallax() {
      const cta = document.getElementById("immersive-cta");
      if (!cta) return;
      if (window.matchMedia && window.matchMedia("(hover: none)").matches) return;
      const content = cta.querySelector(".immersive-cta-content");
      const imgs = Array.prototype.slice.call(cta.querySelectorAll(".immersive-cta-photo img"));

      cta.addEventListener("mousemove", function (e) {
        const r = cta.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        if (content) content.style.translate = (nx * 10).toFixed(1) + "px " + (ny * 8).toFixed(1) + "px";
        imgs.forEach(function (im, i) {
          const dir = i === 0 ? 1 : -1;
          im.style.translate = (nx * 16 * dir).toFixed(1) + "px " + (ny * 10).toFixed(1) + "px";
        });
      });

      cta.addEventListener("mouseleave", function () {
        if (content) content.style.translate = "0px 0px";
        imgs.forEach(function (im) { im.style.translate = "0px 0px"; });
      });
    })();

    /* ------------------------------------------------------------------------
       17. Intro Block Photo Crossfade Slideshow (staggered left / right)
       ------------------------------------------------------------------------ */
    (function initCtaPhotoSlideshow() {
      const cta = document.getElementById("immersive-cta");
      if (!cta) return;
      const groups = Array.prototype.slice.call(cta.querySelectorAll(".immersive-cta-photo"));
      if (!groups.length) return;

      const slideSets = groups.map(function (group) {
        return Array.prototype.slice.call(group.querySelectorAll(".cta-slide"));
      }).filter(function (slides) { return slides.length > 1; });
      if (!slideSets.length) return;
      let idx = 0;
      window.setInterval(function () {
        idx = (idx + 1) % slideSets[0].length;
        slideSets.forEach(function (slides) {
          slides.forEach(function (s, i) { s.classList.toggle("is-active", i === idx); });
        });
      }, 5200);
    })();

    /* ------------------------------------------------------------------------
       11. Respond to Language Changes Immediately Across All Dynamic Components
       ------------------------------------------------------------------------ */
    window.addEventListener("feecore:langchange", function () {
      if (leafStage && leafHotspots.length) {
        applyLeafHotspotsConfig();
        renderLeafIngredient(activeLeafCode, false);
      }
      hydrateProductCards();
      if (rotaryRoot && rotarySlides.length) {
        renderRotarySlide(rotaryIndex, false);
        updateRotaryAutoUI();
      }
      if (activeTdsCode && tdsModal && tdsModal.classList.contains("open")) {
        renderTdsModal(activeTdsCode);
      }
      if (calcSeries && calcMatrix && calcBrix) {
        updateCalculator(false);
      }
      if (matrixTabs.length && matrixTitle) {
        renderMatrixPanel(activeMatrixKey, false);
      }
      if (appShowcase && appSlides.length) {
        renderAppSlide(appSlideIndex, false);
      }
      if (susShowcase && susImgs.length) {
        renderSusSlide(susIndex, false);
      }
      if (confirmationBox && confirmationBox.classList.contains("show")) {
        renderConfirmationSummary();
      }
    });

    hydrateProductCards();
  }

  if (window.FEECORE_I18N && window.FEECORE_I18N.ready) {
    window.FEECORE_I18N.ready.then(initApp);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
