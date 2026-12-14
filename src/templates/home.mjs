import { meta, PAGE_SEO } from "../content/seo.mjs";
import { SERVICES } from "../content/services.mjs";
import { TOOLS } from "../content/opensource.mjs";
import { WORK } from "../content/work.mjs";
import { ARTICLES } from "../content/articles.mjs";
import {
  t,
  tx,
  esc,
  tr,
  route,
  pad,
  picture,
  page,
  closing,
  personSchema,
  websiteSchema,
  webPage,
  servicePath,
  toolPath,
  projectPath,
  articlePath,
  statusTag,
  dateLabel,
  UI,
  ROUTES,
} from "./base.mjs";
import { PROJECT_CATEGORIES } from "../content/site.mjs";

export function home(lang) {
  const _ = tr(lang);
  const featured = ["brisel", "prez", "adulam", "barbus"].map((id) => WORK.find((w) => w.id === id));
  const latest = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3);
  const line = (text) => `<span>${esc(text.replace(/\.$/, ""))}<i>.</i></span>`;

  // The three lines of the headline map to the three areas of work.
  const areas = [
    ["engineering", _("Ingeniería", "Engineering"), _("Sitios, SaaS y sistemas a medida", "Websites, SaaS and custom systems")],
    ["cybersecurity", _("Ciberseguridad", "Cybersecurity"), _("Pruebas de seguridad web y APIs", "Web and API security testing")],
    ["openSource", "Open Source", _("Herramientas propias en GitHub", "My own tools on GitHub")],
  ];

  const serviceList = (track) =>
    `<ul class="name-list">${SERVICES.filter((s) => s.track === track)
      .map((s) => `<li><a href="${servicePath(s, lang)}">${t(s.name, lang)}<span aria-hidden="true">→</span></a></li>`)
      .join("")}</ul>`;

  const body = `
<section class="home-hero" aria-labelledby="home-title">
  <div class="wrap">
    <p class="kicker mono">José Gutiérrez — CodeGurex</p>
    <h1 id="home-title" class="display">${UI.concept[lang].map(line).join(" ")}</h1>
    <div class="home-hero-foot">
      <p class="lead">${_(
        "Pruebas de seguridad para aplicaciones web y APIs, herramientas open source y software construido seguro desde la base.",
        "Security testing for web applications and APIs, open-source tools and software built secure from the ground up.",
      )}</p>
      <div class="actions">
        <a class="btn" href="${route("contact", lang)}?track=security">${_("Solicitar una revisión", "Request a review")}</a>
        <a class="btn btn-line" href="${route("projects", lang)}">${_("Ver proyectos", "See projects")}</a>
      </div>
    </div>
    <nav class="areas" aria-label="${_("Áreas de trabajo", "Areas of work")}">
      <ol>${areas
        .map(([key, name, text], i) => `<li><a href="${route(key, lang)}"><span class="mono">${pad(i)}</span><strong>${name}</strong><span>${text}</span></a></li>`)
        .join("")}</ol>
    </nav>
  </div>
</section>

<section class="section" aria-labelledby="h-work">
  <div class="wrap">
    <div class="sec-bar"><h2 id="h-work">${_("Trabajo seleccionado", "Selected work")}</h2><a class="mono" href="${route("projects", lang)}">${_(`Los ${WORK.length} proyectos`, `All ${WORK.length} projects`)} →</a></div>
    <ol class="work-grid">${featured
      .map(
        (w) => `<li><a class="work" href="${projectPath(w, lang)}">
        <span class="work-img">${picture(w.images[0][0], tx(w.images[0][1], lang), { sizes: "(min-width: 1024px) 50vw, 100vw" })}</span>
        <span class="work-cap"><strong>${esc(tx(w.name, lang))}</strong><span class="mono">${t(PROJECT_CATEGORIES[w.category], lang)} · ${esc(w.year)}</span></span>
      </a></li>`,
      )
      .join("")}</ol>
  </div>
</section>

<section class="section" aria-labelledby="h-services">
  <div class="wrap">
    <div class="sec-bar"><h2 id="h-services">${_("Servicios", "Services")}</h2><a class="mono" href="${route("services", lang)}">${_("Todos los servicios", "All services")} →</a></div>
    <div class="two-col">
      <div><h3 class="mono">${_("Ciberseguridad", "Cybersecurity")}</h3>${serviceList("security")}</div>
      <div><h3 class="mono">${_("Ingeniería de software", "Software engineering")}</h3>${serviceList("engineering")}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="h-oss">
  <div class="wrap">
    <div class="sec-bar"><h2 id="h-oss">Open Source</h2><a class="mono" href="${route("openSource", lang)}">${_("Catálogo completo", "Full catalog")} →</a></div>
    <ol class="tiles">${TOOLS.map(
      (x, i) => `<li><a href="${toolPath(x, lang)}"><span class="mono">${pad(i)}</span><strong>${t(x.name, lang)}</strong><span class="mono">${esc(x.languages.join(", "))} · ${statusTag(x.status, lang)}</span></a></li>`,
    ).join("")}</ol>
  </div>
</section>

<section class="section" aria-labelledby="h-research">
  <div class="wrap">
    <div class="sec-bar"><h2 id="h-research">${_("Investigación", "Research")}</h2><a class="mono" href="${route("research", lang)}">${_("Todos los artículos", "All articles")} →</a></div>
    <ol class="index-list">${latest
      .map((a) => `<li><a href="${articlePath(a, lang)}"><time class="mono" datetime="${a.published}">${dateLabel(a.published, lang)}</time><strong>${t(a.h1, lang)}</strong><span class="mono">${t(a.topic, lang)}</span></a></li>`)
      .join("")}</ol>
  </div>
</section>
${closing(lang)}`;

  return page({
    lang,
    paths: ROUTES.home,
    current: "home",
    ...meta("home", lang),
    body,
    schema: [personSchema(lang), websiteSchema(lang), webPage("WebPage", lang, route("home", lang), tx(PAGE_SEO.home.title, lang), tx(PAGE_SEO.home.description, lang))],
  });
}
