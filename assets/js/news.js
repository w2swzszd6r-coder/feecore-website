/* ==========================================================================
   FEECORE — News & Events Renderer (news.html listing + article.html detail)
   Data source: content.json -> window.FEECORE_SITE_CONTENT.news
   ========================================================================== */
(function () {
  "use strict";

  var eventIndex = 0;

  function lang() {
    return (window.FEECORE_I18N && window.FEECORE_I18N.getLang && window.FEECORE_I18N.getLang()) || "en";
  }

  function t(key) {
    return (window.FEECORE_I18N && window.FEECORE_I18N.t && window.FEECORE_I18N.t(key, lang())) || "";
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

  function loc(obj) {
    if (!obj) return "";
    var l = lang();
    return obj[l] || obj.en || "";
  }

  function localizeHref(href) {
    var l = lang();
    if (!href || l === "en" || href.indexOf("http") === 0) return href;
    return href + (href.indexOf("?") === -1 ? "?lang=" : "&lang=") + encodeURIComponent(l);
  }

  function fmtDate(iso) {
    if (!iso) return "";
    var p = String(iso).split("-");
    if (p.length !== 3) return iso;
    return p[0].slice(2) + "." + p[1] + "." + p[2];
  }

  function newsData() {
    var c = siteContent();
    return (c && c.news) || { events: [], articles: [] };
  }

  function enabledEvents() {
    return (newsData().events || []).filter(function (e) { return e && e.enabled !== false; });
  }

  function enabledArticles() {
    return (newsData().articles || [])
      .filter(function (a) { return a && a.enabled !== false; })
      .slice()
      .sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); });
  }

  var CHEVRON_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg>';
  var CHEVRON_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 18 6-6-6-6"/></svg>';

  function renderEventStrip() {
    var strip = document.getElementById("news-event-strip");
    if (!strip) return;
    var events = enabledEvents();
    if (!events.length) {
      strip.style.display = "none";
      return;
    }
    strip.style.display = "";
    if (eventIndex >= events.length) eventIndex = 0;
    var ev = events[eventIndex];
    var navHtml = "";
    if (events.length > 1) {
      navHtml =
        '<span class="news-event-nav">' +
          '<button type="button" class="news-event-btn" id="news-ev-prev" aria-label="Previous event">' + CHEVRON_L + '</button>' +
          '<button type="button" class="news-event-btn" id="news-ev-next" aria-label="Next event">' + CHEVRON_R + '</button>' +
        '</span>';
    }
    strip.innerHTML =
      '<span class="news-event-label">' + esc(t("news.upcoming")) + '</span>' +
      '<span class="news-event-title">' + esc(loc(ev.title)) + '</span>' +
      '<span class="news-event-meta">' + esc(loc(ev.location)) + (ev.dateText ? ' | ' + esc(ev.dateText) : '') + '</span>' +
      navHtml;
    var prev = document.getElementById("news-ev-prev");
    var next = document.getElementById("news-ev-next");
    if (prev) prev.addEventListener("click", function () {
      eventIndex = (eventIndex - 1 + events.length) % events.length;
      renderEventStrip();
    });
    if (next) next.addEventListener("click", function () {
      eventIndex = (eventIndex + 1) % events.length;
      renderEventStrip();
    });
  }

  function renderNewsGrid() {
    var grid = document.getElementById("news-grid");
    if (!grid) return;
    var articles = enabledArticles();
    if (!articles.length) {
      grid.innerHTML = '<div class="news-empty">' + esc(t("news.empty")) + '</div>';
      return;
    }
    var defaultImg = "assets/images/stevia-cultivation.jpg";
    grid.innerHTML = articles.map(function (a) {
      var href = localizeHref("article.html?id=" + encodeURIComponent(a.id));
      var playBadge = a.video ? '<span class="news-card-play" aria-label="Video"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' : '';
      return (
        '<a class="news-card" href="' + href + '">' +
          '<div class="news-card-img"><img src="' + esc(a.image || defaultImg) + '" alt="' + esc(loc(a.title)) + '" loading="lazy">' + playBadge + '</div>' +
          '<div class="news-card-body">' +
            '<span class="news-tag">' + esc(loc(a.tag)) + '</span>' +
            '<h3 class="news-card-title">' + esc(loc(a.title)) + '</h3>' +
            '<span class="news-card-date">' + esc(fmtDate(a.date)) + '</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }

  function renderArticlePage() {
    var wrap = document.getElementById("article-wrap");
    if (!wrap) return;
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id") || "";
    var articles = enabledArticles();
    var article = null;
    for (var i = 0; i < articles.length; i++) {
      if (articles[i].id === id) { article = articles[i]; break; }
    }
    var backHref = localizeHref("news.html");
    if (!article) {
      wrap.innerHTML =
        '<div class="article-meta-row"><span class="news-tag">' + esc(t("news.crumb")) + '</span></div>' +
        '<h1 class="article-title">' + esc(t("news.not_found")) + '</h1>' +
        '<div class="article-back-row"><a class="text-link" href="' + backHref + '">&larr; ' + esc(t("news.back")) + '</a></div>';
      return;
    }
    var defaultImg = "assets/images/stevia-cultivation.jpg";
    var heroMedia = "";
    if (article.video) {
      heroMedia =
        '<div class="article-hero-img">' +
          '<video controls muted loop playsinline preload="metadata" poster="' + esc(article.poster || article.image || "") + '">' +
            '<source src="' + esc(article.video) + '" type="video/mp4">' +
          '</video>' +
        '</div>';
    } else if (article.image) {
      heroMedia = '<div class="article-hero-img"><img src="' + esc(article.image || defaultImg) + '" alt="' + esc(loc(article.title)) + '"></div>';
    }
    var bodyText = loc(article.body) || "";
    var paragraphs = bodyText.split(/\n\s*\n/).filter(function (p) { return p.trim(); })
      .map(function (p) { return '<p>' + esc(p.trim()).replace(/\n/g, '<br>') + '</p>'; }).join("");
    wrap.innerHTML =
      '<div class="article-meta-row">' +
        '<span class="news-tag">' + esc(loc(article.tag)) + '</span>' +
        '<span class="article-date">' + esc(t("news.published")) + ' · ' + esc(fmtDate(article.date)) + '</span>' +
      '</div>' +
      '<h1 class="article-title">' + esc(loc(article.title)) + '</h1>' +
      heroMedia +
      '<div class="article-body">' + paragraphs + '</div>' +
      '<div class="article-back-row"><a class="text-link" href="' + backHref + '">&larr; ' + esc(t("news.back")) + '</a></div>';
    document.title = loc(article.title) + " | FEECORE";
  }

  function renderAll() {
    renderEventStrip();
    renderNewsGrid();
    renderArticlePage();
  }

  function init() {
    if (window.FEECORE_I18N && window.FEECORE_I18N.ready && typeof window.FEECORE_I18N.ready.then === "function") {
      window.FEECORE_I18N.ready.then(renderAll);
    } else {
      renderAll();
    }
    window.addEventListener("feecore:langchange", renderAll);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
