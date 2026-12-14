// codegurex.com/ → /es/ for Spanish browsers, /en/ for everyone else (x-default).
(function () {
  var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]).map(function (l) {
    return String(l).toLowerCase();
  });
  var target = langs[0] && langs[0].indexOf("es") === 0 ? "/es/" : "/en/";
  location.replace(target + location.search + location.hash);
})();
