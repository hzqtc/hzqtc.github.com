/* Shared dynamic localization engine for Solari, Wayprint, ShotPick, and Tote.
   Supports: en, es, ja, de, zh-Hans, zh-Hant, fr.
   Auto-detects device/browser locale via navigator.languages, with ?lang= and manual switcher support. */
(function () {
  "use strict";

  var SUPPORTED = ["en", "es", "ja", "de", "zh-Hans", "zh-Hant", "fr"];
  var STORAGE_KEY = "hzqtc_app_lang";
  var LABELS = {
    en: "English",
    es: "Español",
    ja: "日本語",
    de: "Deutsch",
    "zh-Hans": "简体中文",
    "zh-Hant": "繁體中文",
    fr: "Français"
  };

  var SHARED_I18N = {
    es: {
      "nav.home": "Inicio",
      "nav.tour": "Recorrido",
      "nav.features": "Funciones",
      "nav.pricing": "Precios",
      "nav.support": "Soporte",
      "nav.privacy": "Privacidad",
      "nav.download": "Descargar",
      "appstore.small": "Descárgalo en el",
      "appstore.large": "App Store",
      "footer.home": "Inicio",
      "footer.support": "Soporte y FAQ",
      "footer.privacy": "Política de privacidad",
      "footer.terms": "Términos de uso (EULA)",
      "footer.contact": "Contacto",
      "support.title": "Soporte y FAQ",
      "support.contactTitle": "¿Necesitas ayuda o tienes comentarios?",
      "support.emailBtn": "Escribir a soporte",
      "privacy.title": "Política de privacidad",
      "privacy.shortVersion": "En resumen",
      "pricing.eyebrow": "Precios claros",
      "pricing.freeTag": "Gratis",
      "pricing.freePlanTag": "Plan gratuito",
      "pricing.oneTimeTag": "Pago único",
      "pricing.noCard": "Sin cuenta ni tarjeta",
      "pricing.oneTimeNoRecurring": "Compra única · Sin pagos recurrentes",
      "pricing.oneTimeFamily": "Compra única · En Familia incluido"
    },
    ja: {
      "nav.home": "ホーム",
      "nav.tour": "ツアー",
      "nav.features": "機能",
      "nav.pricing": "料金",
      "nav.support": "サポート",
      "nav.privacy": "プライバシー",
      "nav.download": "ダウンロード",
      "appstore.small": "App Storeから",
      "appstore.large": "ダウンロード",
      "footer.home": "ホーム",
      "footer.support": "サポート＆FAQ",
      "footer.privacy": "プライバシーポリシー",
      "footer.terms": "利用規約 (EULA)",
      "footer.contact": "お問い合わせ",
      "support.title": "サポート＆FAQ",
      "support.contactTitle": "お困りですか？フィードバックもお待ちしています",
      "support.emailBtn": "サポートにメール",
      "privacy.title": "プライバシーポリシー",
      "privacy.shortVersion": "要点まとめ",
      "pricing.eyebrow": "シンプルな料金",
      "pricing.freeTag": "無料",
      "pricing.freePlanTag": "無料プラン",
      "pricing.oneTimeTag": "買い切り",
      "pricing.noCard": "アカウント・カード不要",
      "pricing.oneTimeNoRecurring": "買い切り · サブスクリプションなし",
      "pricing.oneTimeFamily": "買い切り · ファミリー共有対応"
    },
    de: {
      "nav.home": "Start",
      "nav.tour": "Tour",
      "nav.features": "Funktionen",
      "nav.pricing": "Preise",
      "nav.support": "Support",
      "nav.privacy": "Datenschutz",
      "nav.download": "Laden",
      "appstore.small": "Laden im",
      "appstore.large": "App Store",
      "footer.home": "Start",
      "footer.support": "Support & FAQ",
      "footer.privacy": "Datenschutzerklärung",
      "footer.terms": "Nutzungsbedingungen (EULA)",
      "footer.contact": "Kontakt",
      "support.title": "Support & FAQ",
      "support.contactTitle": "Hilfe benötigt oder Feedback?",
      "support.emailBtn": "Support kontaktieren",
      "privacy.title": "Datenschutzerklärung",
      "privacy.shortVersion": "Kurzfassung",
      "pricing.eyebrow": "Faire Preise",
      "pricing.freeTag": "Kostenlos",
      "pricing.freePlanTag": "Kostenlos",
      "pricing.oneTimeTag": "Einmalkauf",
      "pricing.noCard": "Kein Konto oder Karte nötig",
      "pricing.oneTimeNoRecurring": "Einmalkauf · Keine laufenden Kosten",
      "pricing.oneTimeFamily": "Einmalkauf · Familienfreigabe inklusive"
    },
    "zh-Hans": {
      "nav.home": "首页",
      "nav.tour": "导览",
      "nav.features": "功能",
      "nav.pricing": "价格",
      "nav.support": "支持",
      "nav.privacy": "隐私",
      "nav.download": "下载",
      "appstore.small": "前往下载",
      "appstore.large": "App Store",
      "footer.home": "首页",
      "footer.support": "支持与常见问题",
      "footer.privacy": "隐私政策",
      "footer.terms": "使用条款 (EULA)",
      "footer.contact": "联系我们",
      "support.title": "支持与常见问题",
      "support.contactTitle": "需要帮助或有建议？",
      "support.emailBtn": "发送支持邮件",
      "privacy.title": "隐私政策",
      "privacy.shortVersion": "简而言之",
      "pricing.eyebrow": "透明定价",
      "pricing.freeTag": "免费",
      "pricing.freePlanTag": "免费版",
      "pricing.oneTimeTag": "一次性买断",
      "pricing.noCard": "无需账号或绑定银行卡",
      "pricing.oneTimeNoRecurring": "一次性买断 · 无订阅费用",
      "pricing.oneTimeFamily": "一次性买断 · 支持家人共享"
    },
    "zh-Hant": {
      "nav.home": "首頁",
      "nav.tour": "導覽",
      "nav.features": "功能",
      "nav.pricing": "價格",
      "nav.support": "支援",
      "nav.privacy": "隱私",
      "nav.download": "下載",
      "appstore.small": "前往下載",
      "appstore.large": "App Store",
      "footer.home": "首頁",
      "footer.support": "支援與常見問題",
      "footer.privacy": "隱私權政策",
      "footer.terms": "使用條款 (EULA)",
      "footer.contact": "聯絡我們",
      "support.title": "支援與常見問題",
      "support.contactTitle": "需要協助或有建議嗎？",
      "support.emailBtn": "寄信給支援團隊",
      "privacy.title": "隱私權政策",
      "privacy.shortVersion": "重點摘要",
      "pricing.eyebrow": "透明定價",
      "pricing.freeTag": "免費",
      "pricing.freePlanTag": "免費版",
      "pricing.oneTimeTag": "一次性買斷",
      "pricing.noCard": "無需帳號或信用卡",
      "pricing.oneTimeNoRecurring": "一次性買斷 · 無訂閱費用",
      "pricing.oneTimeFamily": "一次性買斷 · 支援家人共享"
    },
    fr: {
      "nav.home": "Accueil",
      "nav.tour": "Aperçu",
      "nav.features": "Fonctionnalités",
      "nav.pricing": "Tarifs",
      "nav.support": "Assistance",
      "nav.privacy": "Confidentialité",
      "nav.download": "Télécharger",
      "appstore.small": "Télécharger dans",
      "appstore.large": "l’App Store",
      "footer.home": "Accueil",
      "footer.support": "Assistance & FAQ",
      "footer.privacy": "Politique de confidentialité",
      "footer.terms": "Conditions d’utilisation (EULA)",
      "footer.contact": "Contact",
      "support.title": "Assistance & FAQ",
      "support.contactTitle": "Besoin d’aide ou un retour à partager ?",
      "support.emailBtn": "Contacter l’assistance",
      "privacy.title": "Politique de confidentialité",
      "privacy.shortVersion": "En bref",
      "pricing.eyebrow": "Tarification simple",
      "pricing.freeTag": "Gratuit",
      "pricing.freePlanTag": "Gratuit",
      "pricing.oneTimeTag": "Achat unique",
      "pricing.noCard": "Aucun compte ni carte requis",
      "pricing.oneTimeNoRecurring": "Achat unique · Sans abonnement",
      "pricing.oneTimeFamily": "Achat unique · Partage familial inclus"
    }
  };

  function normalizeLocale(raw) {
    if (!raw) return null;
    var tag = String(raw).trim().toLowerCase().replace(/_/g, "-");
    if (!tag) return null;
    if (tag === "zh-hant" || tag === "zh-tw" || tag === "zh-hk" || tag === "zh-mo" || tag === "zh-cht" || tag.indexOf("zh-hant-") === 0) {
      return "zh-Hant";
    }
    if (tag === "zh-hans" || tag === "zh-cn" || tag === "zh-sg" || tag === "zh-chs" || tag === "zh" || tag.indexOf("zh-hans-") === 0 || tag.indexOf("zh-") === 0) {
      return "zh-Hans";
    }
    var base = tag.split("-")[0];
    if (base === "en") return "en";
    if (base === "es") return "es";
    if (base === "ja" || base === "jp") return "ja";
    if (base === "de") return "de";
    if (base === "fr") return "fr";
    return null;
  }

  function detectLocale() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalizeLocale(params.get("lang"));
      if (fromQuery) return fromQuery;
    } catch (e) {}

    try {
      var saved = normalizeLocale(window.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (e) {}

    var navLangs = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || "en"];

    for (var i = 0; i < navLangs.length; i++) {
      var matched = normalizeLocale(navLangs[i]);
      if (matched) return matched;
    }
    return "en";
  }

  var englishSnapshot = null;

  function captureEnglish() {
    if (englishSnapshot) return;
    englishSnapshot = {
      title: document.title,
      description: "",
      text: {},
      html: {},
      aria: {}
    };
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) englishSnapshot.description = metaDesc.getAttribute("content") || "";

    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-i18n");
      if (!(key in englishSnapshot.text)) {
        englishSnapshot.text[key] = els[i].textContent;
      }
    }
    var htmlEls = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlEls.length; j++) {
      var hKey = htmlEls[j].getAttribute("data-i18n-html");
      if (!(hKey in englishSnapshot.html)) {
        englishSnapshot.html[hKey] = htmlEls[j].innerHTML;
      }
    }
    var ariaEls = document.querySelectorAll("[data-i18n-aria]");
    for (var k = 0; k < ariaEls.length; k++) {
      var aKey = ariaEls[k].getAttribute("data-i18n-aria");
      if (!(aKey in englishSnapshot.aria)) {
        englishSnapshot.aria[aKey] = ariaEls[k].getAttribute("aria-label") || "";
      }
    }
  }

  function lookup(lang, key) {
    var appDict = (window.APP_I18N && window.APP_I18N[lang]) || null;
    if (appDict && Object.prototype.hasOwnProperty.call(appDict, key)) {
      return appDict[key];
    }
    var sharedDict = SHARED_I18N[lang] || null;
    if (sharedDict && Object.prototype.hasOwnProperty.call(sharedDict, key)) {
      return sharedDict[key];
    }
    return null;
  }

  function applyLocale(lang) {
    captureEnglish();
    var resolved = SUPPORTED.indexOf(lang) !== -1 ? lang : "en";
    document.documentElement.lang = resolved;

    var pageId = document.body.getAttribute("data-page") || "index";
    var titleKey = pageId + ".meta.title";
    var descKey = pageId + ".meta.description";

    if (resolved === "en") {
      document.title = englishSnapshot.title;
      var metaEn = document.querySelector('meta[name="description"]');
      if (metaEn) metaEn.setAttribute("content", englishSnapshot.description);
    } else {
      var tVal = lookup(resolved, titleKey);
      if (tVal) document.title = tVal;
      var dVal = lookup(resolved, descKey);
      var metaEl = document.querySelector('meta[name="description"]');
      if (metaEl && dVal) metaEl.setAttribute("content", dVal);
    }

    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-i18n");
      var val = resolved === "en" ? englishSnapshot.text[key] : lookup(resolved, key);
      if (val !== null && val !== undefined) {
        els[i].textContent = val;
      }
    }

    var htmlEls = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlEls.length; j++) {
      var hKey = htmlEls[j].getAttribute("data-i18n-html");
      var hVal = resolved === "en" ? englishSnapshot.html[hKey] : lookup(resolved, hKey);
      if (hVal !== null && hVal !== undefined) {
        htmlEls[j].innerHTML = hVal;
      }
    }

    var ariaEls = document.querySelectorAll("[data-i18n-aria]");
    for (var k = 0; k < ariaEls.length; k++) {
      var aKey = ariaEls[k].getAttribute("data-i18n-aria");
      var aVal = resolved === "en" ? englishSnapshot.aria[aKey] : lookup(resolved, aKey);
      if (aVal !== null && aVal !== undefined) {
        ariaEls[k].setAttribute("aria-label", aVal);
      }
    }

    var selects = document.querySelectorAll(".lang-select");
    for (var s = 0; s < selects.length; s++) {
      selects[s].value = resolved;
    }
  }

  function mountSwitcher(initialLang) {
    var nav = document.querySelector(".nav-links");
    if (!nav || nav.querySelector(".lang-picker")) return;

    var wrap = document.createElement("label");
    wrap.className = "lang-picker";
    wrap.setAttribute("aria-label", "Language");

    var icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "1.8");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    icon.setAttribute("class", "lang-picker-icon");
    icon.innerHTML =
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<path d="M3.6 9h16.8M3.6 15h16.8"></path>' +
      '<path d="M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18"></path>';

    var select = document.createElement("select");
    select.className = "lang-select";
    select.setAttribute("aria-label", "Language");

    for (var i = 0; i < SUPPORTED.length; i++) {
      var code = SUPPORTED[i];
      var opt = document.createElement("option");
      opt.value = code;
      opt.textContent = LABELS[code];
      if (code === initialLang) opt.selected = true;
      select.appendChild(opt);
    }

    select.addEventListener("change", function () {
      var next = select.value;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", next);
          window.history.replaceState(null, "", url.toString());
        }
      } catch (e) {}
      applyLocale(next);
    });

    wrap.appendChild(icon);
    wrap.appendChild(select);

    var cta = nav.querySelector(".nav-cta");
    if (cta) {
      nav.insertBefore(wrap, cta);
    } else {
      nav.appendChild(wrap);
    }
  }

  function init() {
    var lang = detectLocale();
    mountSwitcher(lang);
    if (lang !== "en") {
      applyLocale(lang);
    } else {
      captureEnglish();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
