(function () {
  var headerBtn = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function closeNav() {
    document.body.classList.remove("nav-open");
    if (headerBtn) {
      headerBtn.setAttribute("aria-expanded", "false");
      headerBtn.setAttribute("aria-label", "Abrir menu");
    }
  }

  if (headerBtn && nav) {
    headerBtn.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      headerBtn.setAttribute("aria-expanded", open ? "true" : "false");
      headerBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1120) closeNav();
    });
  }

  var CONSENT_KEY = "bracca-consent";
  var cookie = document.querySelector(".cookie");
  var analyticsSrc = "";
  var mainTag = document.querySelector("script[data-analytics]");
  if (mainTag) analyticsSrc = mainTag.getAttribute("data-analytics") || "";

  function loadAnalytics() {
    if (!analyticsSrc || document.querySelector("script[data-bracca-analytics]")) return;
    var s = document.createElement("script");
    s.src = analyticsSrc;
    s.defer = true;
    s.setAttribute("data-bracca-analytics", "1");
    document.body.appendChild(s);
  }

  function setConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (err) {
      /* armazenamento indisponível: a escolha vale só nesta página */
    }
    if (cookie) cookie.hidden = true;
    document.body.classList.remove("has-cookie");
    /* O update granted fica em analytics.js, depois do default e antes do config. */
    if (value === "accepted") loadAnalytics();
  }

  var stored = "";
  try {
    stored = localStorage.getItem(CONSENT_KEY) || "";
  } catch (err) {
    stored = "";
  }
  if (stored === "accepted") {
    if (cookie) cookie.hidden = true;
    loadAnalytics();
  } else if (stored === "declined") {
    if (cookie) cookie.hidden = true;
  } else if (cookie) {
    cookie.hidden = false;
    document.body.classList.add("has-cookie");
    var accept = cookie.querySelector(".accept");
    var decline = cookie.querySelector(".decline");
    if (accept) accept.addEventListener("click", function () { setConsent("accepted"); });
    if (decline) decline.addEventListener("click", function () { setConsent("declined"); });
  }

  function previewHost() {
    var host = location.hostname || "";
    return host === "uqbitz.dev" || host.slice(-10) === ".uqbitz.dev";
  }

  function canMeasure() {
    if (previewHost()) return false;
    var consent = "";
    try {
      consent = localStorage.getItem(CONSENT_KEY) || "";
    } catch (err) {
      consent = "";
    }
    return consent === "accepted";
  }

  function trackEvent(name, params) {
    if (!canMeasure()) return false;
    if (typeof window.braccaTrack === "function") {
      window.braccaTrack(name, params);
      return true;
    }
    window.__braccaQueue = window.__braccaQueue || [];
    window.__braccaQueue.push([name, params]);
    return true;
  }

  document.addEventListener("click", function (event) {
    var el = event.target.closest("a[data-track]");
    if (!el) return;
    var kind = el.getAttribute("data-track");
    var name = kind === "whatsapp" ? "contact_whatsapp" : kind === "email" ? "contact_email" : "";
    if (!name) return;
    var text = (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
    trackEvent(name, {
      link_url: el.href,
      link_text: text,
      page_path: location.pathname
    });
  });

  var form = document.getElementById("contato-form");
  if (!form) return;

  var success = document.getElementById("form-success");

  function field(name) {
    return form.elements[name];
  }

  function setError(name, message) {
    var el = field(name);
    var wrap = el && el.closest(".field");
    var err = wrap && wrap.querySelector(".err");
    if (wrap) wrap.classList.toggle("is-invalid", Boolean(message));
    if (el) el.setAttribute("aria-invalid", message ? "true" : "false");
    if (err) err.textContent = message || "";
  }

  function validate() {
    var ok = true;
    var nome = field("nome").value.trim();
    var email = field("email").value.trim();
    var perfil = field("perfil").value;
    var mensagem = field("mensagem").value.trim();
    setError("nome", nome ? "" : "Informe seu nome.");
    setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Informe um e-mail válido.");
    setError("perfil", perfil ? "" : "Selecione um perfil.");
    setError("mensagem", mensagem ? "" : "Escreva uma mensagem.");
    ["nome", "email", "perfil", "mensagem"].forEach(function (name) {
      var el = field(name);
      if (el && el.getAttribute("aria-invalid") === "true") ok = false;
    });
    return ok;
  }

  function showSuccess(text) {
    if (!success) return;
    var p = success.querySelector("p");
    if (p) p.textContent = text;
    form.hidden = true;
    success.hidden = false;
    success.focus();
  }

  form.addEventListener("submit", function (event) {
    if (!validate()) {
      event.preventDefault();
      var invalid = form.querySelector("[aria-invalid='true']");
      if (invalid) invalid.focus();
      return;
    }
    var trap = field("_honey");
    if (trap && trap.value) {
      event.preventDefault();
      showSuccess("Mensagem registrada.");
      return;
    }
    if (!canMeasure()) return;
    event.preventDefault();
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem("bracca-lead-sent", "1");
      } catch (err) {
        /* sessão indisponível: /obrigado/ pode contar o lead uma vez */
      }
      form.submit();
    }
    var lead = {
      form_id: "contato",
      page_path: location.pathname,
      transport_type: "beacon",
      event_callback: finish
    };
    if (typeof window.braccaTrack === "function") window.braccaTrack("generate_lead", lead);
    else {
      window.__braccaQueue = window.__braccaQueue || [];
      window.__braccaQueue.push(["generate_lead", lead]);
    }
    setTimeout(finish, 800);
  });
})();
