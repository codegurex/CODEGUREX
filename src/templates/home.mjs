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
  const [h1a, h1b] = UI.headline[lang];

  // The three lines of the headline map to the three areas of work.
  const areas = [
    ["engineering", _("Desarrollo full-stack", "Full-stack development"), "Next.js · React · TypeScript · Supabase · PostgreSQL"],
    ["cybersecurity", _("Ciberseguridad", "Cybersecurity"), "AppSec · API Security · OWASP ASVS · WSTG"],
    ["openSource", "Open Source", _("Herramientas de seguridad en Python", "Security tools in Python")],
  ];

  const serviceList = (track) =>
    `<ul class="name-list">${SERVICES.filter((s) => s.track === track)
      .map((s) => `<li><a href="${servicePath(s, lang)}">${t(s.name, lang)}<span aria-hidden="true">→</span></a></li>`)
      .join("")}</ul>`;

  const body = `
<section class="home-hero" aria-labelledby="home-title">
  <div class="wrap">
    <p class="kicker mono">José Alejandro Gutiérrez · ${esc(UI.role)}</p>
    <h1 id="home-title" class="display"><span>${esc(h1a)}</span> <span>${esc(h1b.replace(/\.$/, ""))}<i>.</i></span></h1>
    <div class="home-hero-foot">
      <p class="lead">${_(
        "Diseño y desarrollo aplicaciones web, plataformas SaaS y APIs, y realizo pruebas de seguridad autorizadas basadas en OWASP.",
        "I design and build web applications, SaaS platforms and APIs, and run authorized security testing based on OWASP.",
      )}</p>
      <div class="actions">
        <a class="btn" href="${route("contact", lang)}">${_("Contactar", "Get in touch")}</a>
        <a class="btn btn-line" href="${route("projects", lang)}">${_("Ver portafolio", "View portfolio")}</a>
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
    <div class="sec-bar"><h2 id="h-work">${_("Proyectos destacados", "Featured projects")}</h2><a class="mono" href="${route("projects", lang)}">${_(`Los ${WORK.length} proyectos`, `All ${WORK.length} projects`)} →</a></div>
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
      <div><h3 class="mono">${_("Desarrollo full-stack", "Full-stack development")}</h3>${serviceList("engineering")}</div>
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
    <div class="sec-bar"><h2 id="h-research">${_("Artículos técnicos", "Technical articles")}</h2><a class="mono" href="${route("research", lang)}">${_("Todos los artículos", "All articles")} →</a></div>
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
