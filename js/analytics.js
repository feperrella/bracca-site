/* Google tag GT-TQR2W6WJ.
   Carregado por js/main.js só depois do aceite de cookies.
   Não dispara em hostnames que terminam em uqbitz.dev (prévia).
   Para o GTM, preencha GTM_ID (ver CUTOVER.md). Vazio = só a tag Google.
   GA4 G-H9EY867XSP (conta 364020084, propriedade 499695026) já recebe
   os hits via GT-TQR2W6WJ. Não chamar gtag('config', GA4_ID). */
(function () {
  var GA_ID = "GT-TQR2W6WJ";
  // var GA4_ID = "G-H9EY867XSP";
  var GTM_ID = "";

  var host = location.hostname || "";
  if (host === "uqbitz.dev" || host.slice(-10) === ".uqbitz.dev") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag("consent", "default", {
    ad_storage: "denied",
    analytics_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500
  });
  gtag("consent", "update", { analytics_storage: "granted" });

  window.braccaTrack = function (name, params) {
    var data = params || {};
    var callback = data.event_callback;
    var layer = { event: name };
    if (data.form_id) layer.form_id = data.form_id;
    if (data.link_url) layer.link_url = data.link_url;
    if (data.link_text) layer.link_text = data.link_text;
    if (data.page_path) layer.page_path = data.page_path;
    window.dataLayer.push(layer);
    try {
      gtag("event", name, data);
    } catch (err) {
      if (typeof callback === "function") callback();
    }
  };

  var queued = window.__braccaQueue || [];
  window.__braccaQueue = [];
  queued.forEach(function (item) {
    window.braccaTrack(item[0], item[1]);
  });

  function obrigadoLead() {
    var path = location.pathname || "";
    if (!/\/obrigado\/?$/.test(path) && !/\/obrigado\/index\.html$/.test(path)) return;
    var flag = "";
    try {
      flag = sessionStorage.getItem("bracca-lead-sent") || "";
    } catch (err) {
      flag = "";
    }
    if (!flag) {
      window.braccaTrack("generate_lead", {
        form_id: "contato",
        page_path: path
      });
    }
    try {
      sessionStorage.removeItem("bracca-lead-sent");
    } catch (err) {
      /* sessão indisponível */
    }
  }

  if (GTM_ID) {
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var gtm = document.createElement("script");
    gtm.async = true;
    gtm.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID);
    document.head.appendChild(gtm);
    obrigadoLead();
    return;
  }

  gtag("js", new Date());
  gtag("config", GA_ID);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
  document.head.appendChild(s);
  obrigadoLead();
})();
