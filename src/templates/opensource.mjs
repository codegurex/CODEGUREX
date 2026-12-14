import { PAGE_SEO, meta } from "../content/seo.mjs";
import { TOOLS, PURPOSE, repoUrl } from "../content/opensource.mjs";
import { LABS, LEARNING } from "../content/labs.mjs";
import { TOOL_CATEGORIES, STATUS } from "../content/site.mjs";
import {
  t,
  tx,
  esc,
  tr,
  route,
  both,
  hero,
  secHead,
  ficha,
  notice,
  bullets,
  codeBlock,
  page,
  closing,
  breadcrumbSchema,
  webPage,
  personRef,
  toolPath,
  statusTag,
  external,
  dateLabel,
  pad,
  UI,
  ROUTES,
  SITE,
  absolute,
} from "./base.mjs";

const none = (lang) => `<span class="muted">${tr(lang)("No publicada", "Not published")}</span>`;
const versionLabel = (x, lang) => (x.version ? esc(x.version) : `<span class="muted">${tr(lang)("Sin versión publicada", "No version published")}</span>`);
const licenseLabel = (x, lang) => (x.license ? esc(x.license) : `<span class="muted">${tr(lang)("Sin archivo LICENSE", "No LICENSE file")}</span>`);

/* ---------- Catalog ---------- */
export function openSourceIndex(lang) {
  const _ = tr(lang);
  const trail = [[route("openSource", lang), t(PAGE_SEO.openSource.h1, lang)]];
  const categories = [...new Set(TOOLS.map((x) => x.category))];
  const statuses = [...new Set(TOOLS.map((x) => x.status))];
  const select = (id, label, all, values) =>
    `<div class="field"><label for="${id}">${label}</label><select id="${id}" data-filter-key="${id === "cat-filter" ? "category" : "status"}"><option value="">${all}</option>${values
      .map(([v, l]) => `<option value="${v}">${l}</option>`)
      .join("")}</select></div>`;

  const rows = TOOLS.map(
    (x, i) => `<li data-item data-category="${x.category}" data-status="${x.status}" data-search="${esc(`${tx(x.name, "es")} ${tx(x.name, "en")} ${x.repoName} ${x.languages.join(" ")} ${tx(x.summary, lang)}`.toLowerCase())}">
  <a class="tool" href="${toolPath(x, lang)}">
    <span class="row-num mono">${pad(i)}</span>
    <span class="tool-main"><strong class="row-title">${t(x.name, lang)}</strong><span class="row-text">${t(x.summary, lang)}</span></span>
    <dl class="tool-meta mono">
      <div><dt>${_("Estado", "Status")}</dt><dd>${statusTag(x.status, lang)}</dd></div>
      <div><dt>${_("Categoría", "Category")}</dt><dd>${t(TOOL_CATEGORIES[x.category], lang)}</dd></div>
      <div><dt>${_("Lenguaje", "Language")}</dt><dd>${esc(x.languages.join(", "))}</dd></div>
      <div><dt>${_("Versión", "Version")}</dt><dd>${versionLabel(x, lang)}</dd></div>
      <div><dt>${_("Actualizado", "Updated")}</dt><dd><time datetime="${x.updated}">${x.updated}</time></dd></div>
    </dl>
    <span class="row-go" aria-hidden="true">→</span>
  </a>
</li>`,
  ).join("");

  const body = `
${hero({
  lang,
  trail,
  kicker: _("02 · Open Source", "02 · Open Source"),
  h1: t(PAGE_SEO.openSource.h1, lang),
  lead: _(
    "Herramientas de seguridad y redes que escribo y publico en GitHub. El repositorio es la fuente de verdad: si algo no está publicado allí, aquí aparece como no publicado.",
    "Security and networking tools I write and publish on GitHub. The repository is the source of truth: if something is not published there, it shows here as not published.",
  ),
  side: ficha([
    [_("Herramientas", "Tools"), String(TOOLS.length)],
    [_("Fuente de verdad", "Source of truth"), external(SITE.github, "github.com/gurexdev")],
    [_("Descargas", "Downloads"), _("Desde GitHub Releases, cuando existan", "From GitHub Releases, once they exist")],
    [_("Verificado", "Verified"), `<time datetime="${SITE.updated}">${SITE.updated}</time>`],
  ]),
})}
<section class="section" aria-labelledby="catalog-title">
  <div class="wrap">
    ${secHead("01", "catalog-title", _("Catálogo", "Catalog"), _("Busca por nombre, lenguaje o función. Los filtros funcionan sin recargar la página.", "Search by name, language or purpose. Filters work without reloading the page."))}
    <form class="filters" role="search" data-catalog-filters aria-label="${_("Filtrar herramientas", "Filter tools")}">
      <div class="field grow"><label for="q">${_("Buscar", "Search")}</label><input id="q" type="search" data-filter-key="q" autocomplete="off" placeholder="${_("p. ej. phishing, Python", "e.g. phishing, Python")}"></div>
      ${select("cat-filter", _("Categoría", "Category"), _("Todas", "All"), categories.map((c) => [c, t(TOOL_CATEGORIES[c], lang)]))}
      ${select("status-filter", _("Estado", "Status"), _("Todos", "All"), statuses.map((s) => [s, t(STATUS[s], lang)]))}
    </form>
    <p class="filter-status mono" aria-live="polite" data-filter-status>${TOOLS.length} ${_("herramientas", "tools")}</p>
    <ol class="rows catalog" data-catalog>${rows}</ol>
    <p class="empty" data-empty hidden>${_("Ninguna herramienta coincide con la búsqueda.", "No tool matches the search.")}</p>
  </div>
</section>
<section class="section band" aria-labelledby="policy-title">
  <div class="wrap">
    ${secHead("02", "policy-title", _("Cómo leer este catálogo", "How to read this catalog"))}
    <ul class="grid-3 cards">
      <li><h3>${_("Estados", "Statuses")}</h3><p>${_("Experimental, Alfa, Beta, Estable o Archivado. Hoy todas son experimentales: funcionan, pero no están pensadas para producción.", "Experimental, Alpha, Beta, Stable or Archived. Today all of them are experimental: they work, but they are not meant for production.")}</p></li>
      <li><h3>${_("Versiones y licencias", "Versions and licenses")}</h3><p>${_("Solo muestro una versión cuando hay un GitHub Release, y una licencia cuando el repositorio tiene archivo LICENSE.", "I only show a version when there is a GitHub Release, and a license when the repository has a LICENSE file.")}</p></li>
      <li><h3>${_("Uso responsable", "Responsible use")}</h3><p>${_("Las herramientas de análisis de red solo deben usarse sobre equipos propios o con autorización escrita.", "Network analysis tools must only be used on your own machines or with written authorization.")}</p></li>
    </ul>
  </div>
</section>
${closing(lang)}`;

  return page({
    lang,
    paths: ROUTES.openSource,
    current: "openSource",
    ...meta("openSource", lang),
    body,
    schema: [
      webPage("CollectionPage", lang, route("openSource", lang), tx(PAGE_SEO.openSource.h1, lang), tx(PAGE_SEO.openSource.description, lang)),
      {
        "@type": "ItemList",
        itemListElement: TOOLS.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(toolPath(x, lang)), name: tx(x.name, lang) })),
      },
      breadcrumbSchema(lang, trail),
    ],
  });
}

/* ---------- Tool detail ---------- */
export function toolDetail(x, lang) {
  const _ = tr(lang);
  const trail = [[route("openSource", lang), t(PAGE_SEO.openSource.h1, lang)], [toolPath(x, lang), t(x.name, lang)]];
  const repo = repoUrl(x);
  let n = 0;
  const num = () => pad(n++);

  const body = `
${hero({
  lang,
  trail,
  kicker: `${t(TOOL_CATEGORIES[x.category], lang)} · ${esc(x.languages.join(", "))}`,
  h1: t(x.name, lang),
  lead: t(x.summary, lang),
  side: ficha([
    [_("Estado", "Status"), statusTag(x.status, lang)],
    [_("Propósito", "Purpose"), t(PURPOSE[x.purpose], lang)],
    [_("Versión", "Version"), versionLabel(x, lang)],
    [_("Release", "Release"), x.release ? external(x.release.url, esc(x.release.tag)) : none(lang)],
    [_("Licencia", "License"), licenseLabel(x, lang)],
    [_("Repositorio", "Repository"), external(repo, `github.com/gurexdev/${esc(x.repoName)}`)],
    [_("Último commit", "Last commit"), `<time datetime="${x.updated}">${dateLabel(x.updated, lang)}</time>`],
    [_("Verificado", "Verified"), `<time datetime="${x.verified}">${x.verified}</time>`],
  ]),
})}
${x.authorization ? `<div class="wrap">${notice(`<strong>${_("Uso autorizado.", "Authorized use.")}</strong> ${_("Escanear equipos de terceros sin permiso puede ser ilegal. Úsalo solo en tus propios equipos, en laboratorios o con autorización escrita del propietario.", "Scanning third-party machines without permission can be illegal. Use it only on your own machines, in labs or with the owner's written authorization.")}`, "warn")}</div>` : ""}
<section class="section" aria-labelledby="t-problem">
  <div class="wrap split">
    <div>${secHead(num(), "t-problem", _("Para qué sirve", "What it is for"))}<div class="prose"><p>${t(x.problem, lang)}</p></div></div>
    <div>${secHead(num(), "t-features", _("Qué hace", "What it does"))}${bullets(x.features, lang, "list checks")}</div>
  </div>
</section>
<section class="section band" aria-labelledby="t-install">
  <div class="wrap">
    ${secHead(num(), "t-install", _("Instalación y uso", "Installation and use"), _("Todavía no hay un paquete ni un release: se usa clonando el repositorio.", "There is no package or release yet: you use it by cloning the repository."))}
    <div class="split">
      ${codeBlock(x.install, "bash", _("Comandos de instalación", "Installation commands"))}
      ${ficha([[_("Requisitos", "Requirements"), esc(x.requires.join(" · "))], [_("Documentación", "Documentation"), external(`${repo}#readme`, "README")], [_("Licencia", "License"), `${licenseLabel(x, lang)}<br><small class="muted">${t(x.licenseNote, lang)}</small>`]])}
    </div>
  </div>
</section>
${x.code ? `<section class="section" aria-labelledby="t-code"><div class="wrap">${secHead(num(), "t-code", _("Un fragmento del código", "An excerpt of the code"))}${codeBlock(x.code, `${_("Fragmento real", "Actual excerpt")} · ${esc(x.codeFile)}`, x.codeFile)}</div></section>` : ""}
<section class="section${x.code ? " band" : ""}" aria-labelledby="t-limits">
  <div class="wrap">
    ${secHead(num(), "t-limits", _("Limitaciones", "Limitations"))}
    ${bullets(x.limits, lang, "list limits")}
    <div class="actions"><a class="btn" href="${esc(repo)}" target="_blank" rel="noopener noreferrer">${_("Ver el código en GitHub", "View the code on GitHub")}</a><a class="btn btn-line" href="${route("openSource", lang)}">${_("Todas las herramientas", "All tools")}</a></div>
  </div>
</section>`;

  const description = `${tx(x.summary, lang)}`;
  return page({
    lang,
    paths: both((l) => toolPath(x, l)),
    current: "openSource",
    title: `${tx(x.name, lang)} ${_("en", "in")} ${x.languages[0]} | CodeGurex`,
    description: description.length > 165 ? description.slice(0, 162).replace(/\s+\S*$/, "") + "…" : description.length < 110 ? `${description} ${_("Código abierto en GitHub.", "Open source on GitHub.")}` : description,
    body,
    schema: [
      {
        "@type": "SoftwareSourceCode",
        "@id": `${absolute(toolPath(x, lang))}#code`,
        name: tx(x.name, lang),
        description: tx(x.summary, lang),
        codeRepository: repo,
        programmingLanguage: x.languages,
        runtimePlatform: x.requires[0],
        author: personRef,
        dateModified: x.updated,
        url: absolute(toolPath(x, lang)),
        inLanguage: lang,
      },
      breadcrumbSchema(lang, trail),
    ],
  });
}

/* ---------- Labs ---------- */
export function labs(lang) {
  const _ = tr(lang);
  const trail = [[route("labs", lang), t(PAGE_SEO.labs.h1, lang)]];
  const body = `
${hero({
  lang,
  trail,
  kicker: _("Experimentos", "Experiments"),
  h1: _("Laboratorio: experimentos y herramientas internas", "Labs: experiments and internal tools"),
  lead: _(
    "Lo que estoy construyendo o estudiando y todavía no es público. No son productos ni tienen fecha de lanzamiento; cuando algo esté listo, pasará al catálogo open source.",
    "What I am building or studying that is not public yet. These are not products and have no launch date; when something is ready, it moves to the open-source catalog.",
  ),
})}
<section class="section" aria-labelledby="l-experiments">
  <div class="wrap">
    ${secHead("01", "l-experiments", _("Experimentos", "Experiments"))}
    <ul class="labs">${LABS.map(
      (l) => `<li class="lab">
      <div class="lab-head"><h3>${esc(l.name)}</h3>${statusTag(l.status, lang)}</div>
      <p class="mono muted">${t(l.kind, lang)}</p>
      <p>${t(l.summary, lang)}</p>
      <p><strong>${_("Lo que me enseña", "What it teaches me")}:</strong> ${t(l.learned, lang)}</p>
      ${ficha(l.facts.map(([k, v]) => [t(k, lang), t(v, lang)]))}
    </li>`,
    ).join("")}</ul>
  </div>
</section>
<section class="section band" aria-labelledby="l-learning">
  <div class="wrap split">
    <div>${secHead("02", "l-learning", _("Lo que estoy estudiando", "What I am studying"))}
    ${notice(_("Son estudios y preparación en curso. Ninguno se presenta como certificación obtenida.", "These are ongoing studies and preparation. None is presented as a certification held."))}</div>
    <ul class="tags">${LEARNING.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
  </div>
</section>
${closing(lang)}`;
  return page({
    lang,
    paths: ROUTES.labs,
    current: "openSource",
    ...meta("labs", lang),
    body,
    schema: [webPage("CollectionPage", lang, route("labs", lang), tx(PAGE_SEO.labs.h1, lang), tx(PAGE_SEO.labs.description, lang)), breadcrumbSchema(lang, trail)],
  });
}

export { UI };
