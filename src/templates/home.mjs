import { meta, PAGE_SEO } from "../content/seo.mjs";
import { SERVICES, TRACKS } from "../content/services.mjs";
import { TOOLS } from "../content/opensource.mjs";
import { WORK } from "../content/work.mjs";
import { ARTICLES } from "../content/articles.mjs";
import {
  t,
  tx,
  esc,
  tr,
  route,
  secHead,
  ficha,
  notice,
  row,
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
  external,
  UI,
  ROUTES,
  SITE,
} from "./base.mjs";
import { PROJECT_CATEGORIES } from "../content/site.mjs";

export function home(lang) {
  const _ = tr(lang);
  const security = SERVICES.filter((s) => s.track === "security");
  const engineering = SERVICES.filter((s) => s.track === "engineering");
  const featured = ["brisel", "prez", "adulam"].map((id) => WORK.find((w) => w.id === id));
  const latest = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3);
  const [l1, l2, l3] = UI.concept[lang];

  const pillars = [
    ["01", "cybersecurity", _("Ciberseguridad", "Cybersecurity"), _("Revisiones autorizadas de aplicaciones, APIs, infraestructura web e IA.", "Authorized reviews of applications, APIs, web infrastructure and AI.")],
    ["02", "openSource", "Open Source", _("Herramientas propias de seguridad y redes, publicadas en GitHub.", "My own security and networking tools, published on GitHub.")],
    ["03", "engineering", _("Ingeniería", "Engineering"), _("Sitios, SaaS y sistemas a medida construidos con seguridad desde la base.", "Websites, SaaS and custom systems built secure from the ground up.")],
  ];

  const body = `
<section class="home-hero" aria-labelledby="home-title">
  <div class="wrap">
    <p class="kicker mono">${_("Práctica técnica independiente y laboratorio open source", "Independent technology practice & open-source lab")} · Manta, Ecuador</p>
    <h1 id="home-title" class="display"><span>${esc(l1)}</span> <span>${esc(l2)}</span> <span>${esc(l3)}</span></h1>
    <div class="home-hero-grid">
      <div>
        <p class="lead">${_(
          "Soy José Alejandro Gutiérrez Guerrero. Reviso la seguridad de aplicaciones web y APIs, publico herramientas de código abierto y construyo software para negocios que necesitan que funcione y que sea seguro.",
          "I am José Alejandro Gutiérrez Guerrero. I review the security of web applications and APIs, publish open-source tools and build software for businesses that need it to work and to be secure.",
        )}</p>
        <div class="actions">
          <a class="btn" href="${route("cybersecurity", lang)}">${_("Ver servicios de seguridad", "See security services")}</a>
          <a class="btn btn-line" href="${route("openSource", lang)}">${_("Explorar el código abierto", "Explore the open source")}</a>
        </div>
      </div>
      <nav class="pillars" aria-label="${_("Áreas de trabajo", "Areas of work")}">
        <p class="mono tagline">${esc(UI.tagline)}</p>
        <ol>${pillars
          .map(([n, key, name, text]) => `<li><a href="${route(key, lang)}"><span class="mono">${n}</span><strong>${name}</strong><span>${text}</span></a></li>`)
          .join("")}</ol>
      </nav>
    </div>
    ${ficha(
      [
        [_("Proyectos publicados", "Published projects"), String(WORK.length)],
        [_("Herramientas open source", "Open-source tools"), String(TOOLS.length)],
        [_("Artículos técnicos", "Technical articles"), String(ARTICLES.length)],
        [_("Última verificación", "Last verified"), `<time datetime="${SITE.updated}">${SITE.updated}</time>`],
      ],
      "stats",
    )}
  </div>
</section>

<section class="section" aria-labelledby="h-security">
  <div class="wrap">
    ${secHead("01", "h-security", _("Ciberseguridad", "Cybersecurity"), t(TRACKS.security.summary, lang))}
    <ol class="rows">${security.map((s, i) => row({ href: servicePath(s, lang), num: pad(i), title: t(s.name, lang), text: t(s.short, lang) })).join("")}</ol>
    ${notice(`<strong>${_("Sin autorización no hay prueba.", "No authorization, no testing.")}</strong> ${_("Trabajo solo sobre sistemas del cliente, con alcance y permiso por escrito. No es un pentest certificado ni una auditoría de cumplimiento.", "I only work on the client's own systems, with a written scope and permission. It is not a certified pentest or a compliance audit.")}`, "warn")}
    <p class="more"><a href="${route("cybersecurity", lang)}">${_("Método y reglas de trabajo en seguridad", "Security method and rules of engagement")}</a></p>
  </div>
</section>

<section class="section band" aria-labelledby="h-oss">
  <div class="wrap">
    ${secHead("02", "h-oss", "Open Source", _("Herramientas que escribo para entender los controles por dentro. GitHub es la fuente de verdad; aquí no aparece nada que allí no exista.", "Tools I write to understand controls from the inside. GitHub is the source of truth; nothing appears here that does not exist there."))}
    <ol class="rows">${TOOLS.map((x, i) =>
      row({ href: toolPath(x, lang), num: pad(i), title: t(x.name, lang), text: t(x.summary, lang), meta: `${statusTag(x.status, lang)}<br>${esc(x.languages.join(", "))}` }),
    ).join("")}</ol>
    <p class="more"><a href="${route("openSource", lang)}">${_("Catálogo completo con búsqueda y filtros", "Full catalog with search and filters")}</a> · <a href="${route("labs", lang)}">${_("Experimentos del laboratorio", "Lab experiments")}</a></p>
  </div>
</section>

<section class="section" aria-labelledby="h-projects">
  <div class="wrap">
    ${secHead("03", "h-projects", _("Proyectos", "Projects"), _("Sistemas reales con estado verificable. Tres de ellos:", "Real systems with a verifiable status. Three of them:"))}
    <ol class="featured">${featured
      .map(
        (w, i) => `<li><a class="feature" href="${projectPath(w, lang)}">
        <span class="feature-img">${picture(w.images[0][0], tx(w.images[0][1], lang), { sizes: "(min-width: 1024px) 33vw, 100vw" })}</span>
        <span class="project-meta mono"><span>${pad(i)} · ${t(PROJECT_CATEGORIES[w.category], lang)}</span>${statusTag(w.status, lang)}</span>
        <strong class="row-title">${esc(tx(w.name, lang))}</strong>
        <span class="row-text">${t(w.summary, lang)}</span>
      </a></li>`,
      )
      .join("")}</ol>
    <p class="more"><a href="${route("projects", lang)}">${_(`Los ${WORK.length} proyectos con su evidencia`, `All ${WORK.length} projects and their evidence`)}</a></p>
  </div>
</section>

<section class="section band" aria-labelledby="h-research">
  <div class="wrap">
    ${secHead("04", "h-research", _("Investigación", "Research"), _("Notas técnicas escritas desde proyectos reales.", "Technical notes written from real projects."))}
    <ol class="rows">${latest
      .map((a, i) => row({ href: articlePath(a, lang), num: pad(i), title: t(a.h1, lang), meta: `${t(a.topic, lang)}<br>${dateLabel(a.published, lang)}` }))
      .join("")}</ol>
    <p class="more"><a href="${route("research", lang)}">${_("Todos los artículos", "All articles")}</a></p>
  </div>
</section>

<section class="section" aria-labelledby="h-engineering">
  <div class="wrap">
    ${secHead("05", "h-engineering", _("Ingeniería de software", "Software engineering"), t(TRACKS.engineering.summary, lang))}
    <ul class="grid-5">${engineering
      .map((s) => `<li><a href="${servicePath(s, lang)}"><strong>${t(s.name, lang)}</strong><span>${t(s.short, lang)}</span></a></li>`)
      .join("")}</ul>
    <p class="more"><a href="${route("engineering", lang)}">${_("Cómo construyo y qué evidencia lo respalda", "How I build and the evidence behind it")}</a></p>
  </div>
</section>

<section class="section band" aria-labelledby="h-about">
  <div class="wrap split">
    <div>
      ${secHead("06", "h-about", _("Quién está detrás", "Who is behind it"))}
      <div class="prose">
        <p>${_(
          "CodeGurex no es una agencia ni una empresa con equipo: es mi práctica independiente. Soy desarrollador autodidacta, trabajo desde Manta, Ecuador, y construyo software para clientes desde 2022.",
          "CodeGurex is not an agency or a company with a team: it is my independent practice. I am a self-taught developer working from Manta, Ecuador, and I have built software for clients since 2022.",
        )}</p>
        <p>${_(
          "Todo lo que publico aquí se puede comprobar: código, capturas, sitios en línea o documentación. Lo que todavía no existe no aparece como si existiera.",
          "Everything I publish here can be checked: code, screenshots, live sites or documentation. What does not exist yet is not shown as if it did.",
        )}</p>
        <p><a href="${route("about", lang)}">${_("Más sobre mí y lo que estoy estudiando", "More about me and what I am studying")}</a></p>
      </div>
    </div>
    ${ficha([
      [_("Nombre", "Name"), esc(SITE.person)],
      [_("Base", "Based in"), _("Manta, Ecuador · trabajo remoto", "Manta, Ecuador · remote work")],
      [_("Idiomas", "Languages"), _("Español nativo · Inglés básico", "Native Spanish · Basic English")],
      ["GitHub", external(SITE.github, "gurexdev")],
    ])}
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
