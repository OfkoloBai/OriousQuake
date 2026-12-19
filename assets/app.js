/* OriousQuake homepage — interactions */
(function () {
  "use strict";

  var I18N = window.OQ_I18N || {};
  var FALLBACK = "zh-CN";
  var SUPPORTED = ["zh-CN", "zh-TW", "en", "ja"];
  var STORAGE_KEY = "oq-lang";
  var currentLang = FALLBACK;

  var header = document.getElementById("siteHeader");
  var navToggle = document.getElementById("navToggle");
  var langSelect = document.getElementById("langSelect");
  var filters = document.getElementById("filters");
  var gallery = document.getElementById("gallery");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbPrev = document.getElementById("lbPrev");
  var lbNext = document.getElementById("lbNext");
  var lbClose = document.getElementById("lbClose");
  var copyBtn = document.getElementById("copySha");
  var copyText = document.getElementById("copyShaText");
  var shaValue = document.getElementById("shaValue");

  var shots = gallery ? Array.prototype.slice.call(gallery.querySelectorAll(".shot")) : [];
  var visibleShots = [];
  var currentShotId = null;
  var copyTimer = null;
  var lightboxScrollY = 0;

  function normalizeLang(raw) {
    if (!raw) return null;
    var value = String(raw).toLowerCase().replace("_", "-");
    if (value.indexOf("zh") === 0) return /(tw|hk|mo|hant)/.test(value) ? "zh-TW" : "zh-CN";
    if (value.indexOf("en") === 0) return "en";
    if (value.indexOf("ja") === 0) return "ja";
    return null;
  }

  function dict() {
    return I18N[currentLang] || I18N[FALLBACK] || {};
  }

  function t(key) {
    var d = dict();
    if (d[key] != null) return d[key];
    var fb = I18N[FALLBACK] || {};
    return fb[key] != null ? fb[key] : key;
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function applyLanguage(lang, options) {
    options = options || {};
    if (SUPPORTED.indexOf(lang) === -1) lang = FALLBACK;
    currentLang = lang;

    document.documentElement.lang = lang;
    document.title = t("meta.title");
    var desc = t("meta.description");
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', t("meta.title"));
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[name="twitter:title"]', t("meta.title"));
    setMeta('meta[name="twitter:description"]', desc);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var node = nodes[i];
      if (node === copyText && copyBtn && copyBtn.classList.contains("copied")) continue;
      node.textContent = t(key);
    }

    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) {
      var pairs = attrNodes[j].getAttribute("data-i18n-attr").split(";");
      for (var k = 0; k < pairs.length; k++) {
        var parts = pairs[k].trim().split(":");
        if (parts.length === 2) attrNodes[j].setAttribute(parts[0].trim(), t(parts[1].trim()));
      }
    }

    if (langSelect) langSelect.value = lang;

    if (options.persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (err) { /* private mode */ }
    }
    if (options.updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.toString());
      } catch (err) { /* file:// */ }
    }

    refreshLightboxCaption();
  }

  /* ---------- Header: scrolled state & mobile menu ---------- */
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 8) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }

  function closeMenu() {
    if (!header) return;
    header.classList.remove("nav-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (event) {
      if (!header.classList.contains("nav-open")) return;
      if (!header.contains(event.target)) closeMenu();
    });
    var navLinks = document.querySelectorAll(".site-nav a");
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener("click", closeMenu);
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) closeMenu();
    });
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ---------- Language selector ---------- */
  if (langSelect) {
    langSelect.addEventListener("change", function () {
      applyLanguage(langSelect.value, { persist: true, updateUrl: true });
    });
  }

  /* ---------- Screenshot filters ---------- */
  function applyFilter(name) {
    if (!filters) return;
    var buttons = filters.querySelectorAll(".filter");
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute("data-filter") === name;
      buttons[i].classList.toggle("is-active", active);
      buttons[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
    for (var j = 0; j < shots.length; j++) {
      var show = name === "all" || shots[j].getAttribute("data-cat") === name;
      if (show) shots[j].removeAttribute("hidden");
      else shots[j].setAttribute("hidden", "");
      shots[j].classList.add("in");
    }
  }

  if (filters) {
    var filterButtons = filters.querySelectorAll(".filter");
    for (var fi = 0; fi < filterButtons.length; fi++) {
      (function (button) {
        button.addEventListener("click", function () {
          applyFilter(button.getAttribute("data-filter"));
        });
      })(filterButtons[fi]);
    }
  }

  /* ---------- Lightbox ---------- */
  function refreshLightboxCaption() {
    if (!lightbox || !lightbox.open || !currentShotId) return;
    var caption = t("cap." + currentShotId);
    if (lbCap) lbCap.textContent = caption;
    if (lbImg) lbImg.setAttribute("alt", caption);
  }

  function showShot(index) {
    if (!visibleShots.length) return;
    var len = visibleShots.length;
    var next = ((index % len) + len) % len;
    var shot = visibleShots[next];
    var id = shot.getAttribute("data-shot");
    var img = shot.querySelector("img");
    currentShotId = id;
    if (img && lbImg) {
      lbImg.src = img.getAttribute("src");
      lbImg.setAttribute("alt", t("cap." + id));
    }
    if (lbCap) lbCap.textContent = t("cap." + id);
  }

  function currentShotIndex() {
    for (var i = 0; i < visibleShots.length; i++) {
      if (visibleShots[i].getAttribute("data-shot") === currentShotId) return i;
    }
    return 0;
  }

  function openLightbox(id) {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    visibleShots = shots.filter(function (shot) { return !shot.hasAttribute("hidden"); });
    var index = 0;
    for (var i = 0; i < visibleShots.length; i++) {
      if (visibleShots[i].getAttribute("data-shot") === id) { index = i; break; }
    }
    showShot(index);
    lightboxScrollY = window.scrollY || 0;
    document.documentElement.classList.add("lb-open");
    lightbox.showModal();
  }

  function closeLightbox() {
    if (lightbox && lightbox.open) lightbox.close();
  }

  for (var si = 0; si < shots.length; si++) {
    (function (shot) {
      shot.addEventListener("click", function () {
        openLightbox(shot.getAttribute("data-shot"));
      });
    })(shots[si]);
  }

  if (lightbox) {
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { showShot(currentShotIndex() - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { showShot(currentShotIndex() + 1); });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener("close", function () {
      document.documentElement.classList.remove("lb-open");
      currentShotId = null;
    });
    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showShot(currentShotIndex() - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showShot(currentShotIndex() + 1);
      }
    });
  }

  /* ---------- Copy APK checksum ---------- */
  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function markCopied(ok) {
    if (!copyBtn || !copyText) return;
    if (!ok) return;
    copyBtn.classList.add("copied");
    copyText.textContent = t("dl.copied");
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(function () {
      copyBtn.classList.remove("copied");
      copyText.textContent = t("dl.copy");
      copyTimer = null;
    }, 1800);
  }

  if (copyBtn && shaValue) {
    copyBtn.addEventListener("click", function () {
      var text = shaValue.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { markCopied(true); }, function () { markCopied(legacyCopy(text)); });
      } else {
        markCopied(legacyCopy(text));
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    var staggerParents = document.querySelectorAll("[data-stagger]");
    for (var p = 0; p < staggerParents.length; p++) {
      var children = staggerParents[p].children;
      for (var c = 0; c < children.length; c++) {
        if (children[c].classList.contains("reveal")) {
          children[c].style.setProperty("--d", Math.min(c, 6) * 65 + "ms");
        }
      }
    }

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      for (var i = 0; i < reveals.length; i++) reveals[i].classList.add("in");
      document.documentElement.classList.add("js");
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      for (var e = 0; e < entries.length; e++) {
        if (entries[e].isIntersecting) {
          entries[e].target.classList.add("in");
          observer.unobserve(entries[e].target);
        }
      }
    }, { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });

    for (var r = 0; r < reveals.length; r++) observer.observe(reveals[r]);
    document.documentElement.classList.add("js");
  }
  initReveal();

  /* ---------- Initial language ---------- */
  var initialLang = null;
  try {
    var params = new URLSearchParams(window.location.search);
    initialLang = normalizeLang(params.get("lang"));
  } catch (err) { initialLang = null; }

  if (!initialLang) {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) initialLang = saved;
    } catch (err) { /* private mode */ }
  }
  if (!initialLang) {
    var navLang = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    initialLang = normalizeLang(navLang);
  }
  applyLanguage(initialLang || FALLBACK, {});
})();
