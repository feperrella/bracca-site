/* Google tag GT-TQR2W6WJ.
   Para desligar a medição: apague este arquivo e o atributo data-analytics
   da tag de js/main.js em tools/build.mjs (e rode de novo o build).
   Este arquivo só é inserido depois do aceite de cookies. */
(function () {
  var id = "GT-TQR2W6WJ";
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(s);
})();
