import { PAGE_SEO, WORK_SEO, meta } from "../content/seo.mjs";
import { WORK, INDEX_ONLY } from "../content/work.mjs";
import { SERVICES } from "../content/services.mjs";
import { PROJECT_CATEGORIES } from "../content/site.mjs";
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
  paras,
  picture,
  page,
  closing,
  breadcrumbSchema,
  webPage,
  personRef,
  projectPath,
  servicePath,
  statusTag,
  external,
  pad,
  ROUTES,
  absolute,
} from "./base.mjs";

const projectCard = (w, lang, i) => {
  const img = w.images[0];
  return `<li data-item data-category="${w.category}">
  <a class="project" href="${projectPath(w, lang)}">
    ${img ? `<span class="project-img">${picture(img[0], tx(img[1], lang), { sizes: "(min-width: 1024px) 40vw, 100vw" })}</span>` : ""}
    <span class="project-body">
      <span class="project-meta mono"><span>${pad(i)} · ${t(PROJECT_CATEGORIES[w.category], lang)}</span>${statusTag(w.status, lang)}</span>
      <strong class="row-title">${esc(tx(w.name, lang))}</strong>
      <span class="row-text">${t(w.summary, lang)}</span>
      <span class="mono muted">${t(w.kind, lang)}</span>
    </span>
  </a>
</li>`;
};

/* ---------- Projects index ---------- */
export function projectsIndex(lang) {
  const _ = tr(lang);
  const trail = [[route("projects", lang), t(PAGE_SEO.projects.h1, lang)]];
  const categories = Object.keys(PROJECT_CATEGORIES).filter((c) => WORK.some((w) => w.category === c));
  const body = `
${hero({
  lang,
  trail,
  kicker: _("03 · Trabajo verificable", "03 · Verifiable work"),
  h1: _("Proyectos de software, SaaS y seguridad", "Software, SaaS and security projects"),
  lead: _(
    "Sistemas que construí, con su estado real y la evidencia que los respalda. Cada proyecto indica si está en producción, publicado, en desarrollo o si es una demo.",
    "Systems I built, with their real status and the evidence behind them. Each project states whether it is in production, published, in development or a demo.",
  ),
})}
<section class="section" aria-labelledby="p-all">
  <div class="wrap">
    ${secHead("01", "p-all", _("Todos los proyectos", "All projects"))}
    <div class="chips" role="group" aria-label="${_("Filtrar por categoría", "Filter by category")}" data-chip-filters>
      <button type="button" aria-pressed="true" data-chip="">${_("Todos", "All")}</button>
      ${categories.map((c) => `<button type="button" aria-pressed="false" data-chip="${c}">${t(PROJECT_CATEGORIES[c], lang)}</button>`).join("")}
    </div>
    <p class="filter-status mono" aria-live="polite" data-filter-status>${WORK.length} ${_("proyectos", "projects")}</p>
    <ol class="projects" data-catalog>${WORK.map((w, i) => projectCard(w, lang, i)).join("")}</ol>
  </div>
</section>
<section class="section band" aria-labelledby="p-other">
  <div class="wrap">
    ${secHead("02", "p-other", _("Otros proyectos sin caso publicado", "Other projects without a published case"))}
    <ul class="plain-rows">${INDEX_ONLY.map(
      (p) => `<li><strong>${esc(p.name)}</strong><span>${t(p.kind, lang)}</span><span class="mono muted">${esc(p.stack)} · ${statusTag(p.status, lang)}</span><span class="muted">${t(p.note, lang)}${p.link ? ` · ${external(p.link, "GitHub")}` : ""}</span></li>`,
    ).join("")}</ul>
  </div>
</section>
${closing(lang)}`;
  return page({
    lang,
    paths: ROUTES.projects,
    current: "projects",
    ...meta("projects", lang),
    body,
    schema: [
      webPage("CollectionPage", lang, route("projects", lang), tx(PAGE_SEO.projects.h1, lang), tx(PAGE_SEO.projects.description, lang)),
      { "@type": "ItemList", itemListElement: WORK.map((w, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(projectPath(w, lang)), name: tx(w.name, lang) })) },
      breadcrumbSchema(lang, trail),
    ],
  });
}

/* ---------- Project detail ---------- */
export function projectDetail(w, lang) {
  const _ = tr(lang);
  const name = esc(tx(w.name, lang));
  const trail = [[route("projects", lang), t(PAGE_SEO.projects.h1, lang)], [projectPath(w, lang), name]];
  const idx = WORK.indexOf(w);
  const next = WORK[(idx + 1) % WORK.length];
  let n = 0;
  const num = () => pad(n++);
  const linkLabel = /github\.com/.test(w.link || "") ? _("Ver el código", "View the code") : _("Visitar el sitio", "Visit the site");
  const services = SERVICES.filter((s) => s.evidence.some(([k, id]) => k === "project" && id === w.id));

  const figure = ([base, alt], i) =>
    `<figure class="shot"><figcaption class="mono"><span>FIG. ${pad(i)}</span><span>${t(alt, lang)}</span></figcaption>${picture(base, tx(alt, lang), { eager: i === 0, sizes: "(min-width: 1320px) 1232px, 100vw" })}</figure>`;

  const body = `
${hero({
  lang,
  trail,
  kicker: `${t(PROJECT_CATEGORIES[w.category], lang)} · ${t(w.sector, lang)}`,
  h1: t(WORK_SEO[w.id].h1, lang),
  lead: `${t(w.summary, lang)}${w.link ? `</p><p class="actions">${external(w.link, linkLabel, "btn btn-line")}` : ""}`,
  side: ficha([
    [_("Estado", "Status"), statusTag(w.status, lang)],
    [_("Tipo", "Type"), t(w.kind, lang)],
    [_("Año", "Year"), esc(w.year)],
    [_("Mi papel", "My role"), t(w.contribution, lang)],
    [_("Base de evidencia", "Evidence basis"), t(w.basis, lang)],
  ]),
})}
${w.images.length ? `<section class="section shots" aria-label="${_("Capturas", "Screenshots")}"><div class="wrap">${figure(w.images[0], 0)}</div></section>` : ""}
<section class="section" aria-labelledby="c-context">
  <div class="wrap split">
    <div>${secHead(num(), "c-context", _("Contexto y reto", "Context and challenge"))}<div class="prose">${paras(w.context, lang)}${paras(w.challenge, lang)}</div></div>
    <div>${secHead(num(), "c-solution", _("Solución", "Solution"))}<div class="prose">${paras(w.solution, lang)}</div></div>
  </div>
</section>
<section class="section band" aria-labelledby="c-arch">
  <div class="wrap">
    ${secHead(num(), "c-arch", _("Arquitectura", "Architecture"))}
    <ol class="layers">${w.architecture
      .map(([layer, items], i) => `<li><span class="mono">L${i + 1}</span><h3>${t(layer, lang)}</h3><ul>${items.map((x) => `<li>${t(x, lang)}</li>`).join("")}</ul></li>`)
      .join("")}</ol>
  </div>
</section>
<section class="section" aria-labelledby="c-features">
  <div class="wrap split">
    <div>${secHead(num(), "c-features", _("Funciones", "Features"))}${bullets(w.features, lang, "list checks")}</div>
    <div>${secHead(num(), "c-stack", _("Stack", "Stack"))}
      <table class="spec"><thead><tr><th scope="col">${_("Tecnología", "Technology")}</th><th scope="col">${_("Uso", "Purpose")}</th></tr></thead><tbody>
      ${w.stack.map(([a, b]) => `<tr><th scope="row">${t(a, lang)}</th><td>${t(b, lang)}</td></tr>`).join("")}
      </tbody></table>
    </div>
  </div>
</section>
${w.images[1] ? `<section class="section shots" aria-label="${_("Más capturas", "More screenshots")}"><div class="wrap">${figure(w.images[1], 1)}</div></section>` : ""}
<section class="section band" aria-labelledby="c-results">
  <div class="wrap split">
    <div>${secHead(num(), "c-results", _("Resultados verificables", "Verifiable results"))}${bullets(w.results, lang, "list checks")}${w.pending ? notice(t(w.pending, lang), "warn") : ""}</div>
    <div>${secHead(num(), "c-evidence", _("Evidencia", "Evidence"))}${ficha(w.evidence.map(([a, b]) => [t(a, lang), t(b, lang)]))}${w.code ? codeBlock(w.code, t(w.codeCaption, lang)) : ""}</div>
  </div>
</section>
${services.length ? `<section class="section" aria-labelledby="c-services"><div class="wrap">${secHead(num(), "c-services", _("Servicios relacionados", "Related services"))}<ol class="rows">${services
  .map((s, i) => `<li><a class="row" href="${servicePath(s, lang)}"><span class="row-num mono">${pad(i)}</span><span class="row-main"><strong class="row-title">${t(s.name, lang)}</strong><span class="row-text">${t(s.short, lang)}</span></span><span class="row-go" aria-hidden="true">→</span></a></li>`)
  .join("")}</ol></div></section>` : ""}
<section class="section next" aria-label="${_("Siguiente proyecto", "Next project")}">
  <div class="wrap"><a class="next-link" href="${projectPath(next, lang)}"><span class="mono">${_("Siguiente proyecto", "Next project")} →</span><strong>${esc(tx(next.name, lang))}</strong><span class="muted">${t(next.kind, lang)}</span></a></div>
</section>
${closing(lang, { track: w.category === "security" ? "security" : "engineering" })}`;

  return page({
    lang,
    paths: both((l) => projectPath(w, l)),
    current: "projects",
    title: tx(WORK_SEO[w.id].title, lang),
    description: tx(w.summary, lang),
    body,
    schema: [
      {
        "@type": "CreativeWork",
        "@id": `${absolute(projectPath(w, lang))}#work`,
        name: tx(w.name, lang),
        description: tx(w.summary, lang),
        genre: tx(w.kind, lang),
        creator: personRef,
        dateCreated: w.year,
        url: absolute(projectPath(w, lang)),
        inLanguage: lang,
        ...(w.images[0] ? { image: absolute(`/assets/img/work/${w.images[0][0]}-1600.webp`) } : {}),
        ...(w.link ? { sameAs: w.link } : {}),
      },
      breadcrumbSchema(lang, trail),
    ],
  });
}
