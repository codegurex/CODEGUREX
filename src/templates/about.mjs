import { PAGE_SEO, meta } from "../content/seo.mjs";
import { TRACKS, METHOD } from "../content/services.mjs";
import { METRICS, TECH } from "../content/engineering.mjs";
import { LEARNING } from "../content/labs.mjs";
import {
  t,
  tx,
  esc,
  tr,
  route,
  hero,
  secHead,
  ficha,
  notice,
  pad,
  page,
  closing,
  breadcrumbSchema,
  webPage,
  personSchema,
  personRef,
  projectPath,
  external,
  ROUTES,
  SITE,
  absolute,
} from "./base.mjs";
import { serviceRows, methodList } from "./security.mjs";

/* ---------- Engineering ---------- */
export function engineering(lang) {
  const _ = tr(lang);
  const trail = [[route("engineering", lang), t(PAGE_SEO.engineering.h1, lang)]];
  const metrics = METRICS.map(([n, label, where]) => `<li><strong>${esc(n)}</strong><span>${t(label, lang)}</span><small class="mono">${t(where, lang)}</small></li>`).join("");
  const groups = TECH.map(
    (g) => `<details class="tech">
  <summary><span class="mono">${g.code}</span><strong>${t(g.name, lang)}</strong></summary>
  <p>${t(g.why, lang)}</p>
  <div class="table-scroll"><table class="spec"><thead><tr><th scope="col">${_("Tecnología", "Technology")}</th><th scope="col">${_("Cómo la uso", "How I use it")}</th><th scope="col">${_("Dónde", "Where")}</th></tr></thead><tbody>
  ${g.rows.map(([a, b, c]) => `<tr><th scope="row">${t(a, lang)}</th><td>${t(b, lang)}</td><td class="mono">${t(c, lang)}</td></tr>`).join("")}
  </tbody></table></div>
</details>`,
  ).join("");

  const body = `
${hero({
  lang,
  trail,
  kicker: _("Servicio comercial", "Commercial service"),
  h1: _("Ingeniería de software con seguridad desde la base", "Software engineering, secure from the ground up"),
  lead: _("Sitios, aplicaciones SaaS y sistemas a medida con permisos en la base de datos y pruebas automatizadas.", "Websites, SaaS applications and custom systems with database-level permissions and automated tests."),
  side: ficha([
    [_("Para quién", "For whom"), _("Negocios y profesionales sin equipo técnico propio", "Businesses and professionals without an in-house tech team")],
    [_("Código", "Code"), _("En un repositorio a nombre del cliente", "In a repository owned by the client")],
    [_("Modalidad", "Mode"), _("Remoto", "Remote")],
  ]),
})}
<section class="section" aria-labelledby="e-services">
  <div class="wrap">
    ${secHead("01", "e-services", _("Servicios de ingeniería", "Engineering services"))}
    ${serviceRows("engineering", lang)}
  </div>
</section>
<section class="section" aria-labelledby="e-metrics">
  <div class="wrap">
    ${secHead("02", "e-metrics", _("Evidencia contada en el código", "Evidence counted in the code"), _("Contado en los repositorios el 17 de noviembre de 2026.", "Counted in the repositories on 17 November 2026."))}
    <ul class="metrics">${metrics}</ul>
  </div>
</section>
<section class="section" aria-labelledby="e-method">
  <div class="wrap">
    ${secHead("03", "e-method", _("Cómo trabajo un proyecto", "How I run a project"))}
    ${methodList("engineering", lang)}
  </div>
</section>
<section class="section" aria-labelledby="e-tech">
  <div class="wrap">
    ${secHead("04", "e-tech", _("Tecnología por disciplina", "Technology by discipline"))}
    <div class="tech-list">${groups}</div>
  </div>
</section>
${closing(lang, { track: "engineering" })}`;

  return page({
    lang,
    paths: ROUTES.engineering,
    current: "engineering",
    ...meta("engineering", lang),
    body,
    schema: [webPage("WebPage", lang, route("engineering", lang), tx(PAGE_SEO.engineering.h1, lang), tx(PAGE_SEO.engineering.description, lang)), breadcrumbSchema(lang, trail)],
  });
}

/* ---------- About ---------- */
export function about(lang) {
  const _ = tr(lang);
  const trail = [[route("about", lang), t(PAGE_SEO.about.h1, lang)]];
  const principles = [
    [_("Verificable", "Verifiable"), _("Si no puedo demostrarlo, no lo publico.", "If I cannot show it, I do not publish it.")],
    [_("Seguro por diseño", "Secure by design"), _("Permisos y amenazas antes que la interfaz.", "Permissions and threats before the interface.")],
    [_("Autorizado", "Authorized"), _("Solo sistemas con permiso escrito del propietario.", "Only systems with the owner's written permission.")],
    [_("Transparente", "Transparent"), _("El código y los accesos son del cliente.", "Code and access belong to the client.")],
    [_("Honesto", "Honest"), _("Digo qué no hago y qué estoy aprendiendo.", "I say what I do not do and what I am learning.")],
  ];

  const body = `
${hero({
  lang,
  trail,
  kicker: _("Sobre mí", "About me"),
  h1: esc(SITE.person),
  lead: _(
    "Desarrollador de software enfocado en seguridad de aplicaciones. CodeGurex es mi práctica independiente: no es una agencia y no tiene empleados.",
    "Software developer focused on application security. CodeGurex is my independent practice: not an agency, no employees.",
  ),
  side: ficha([
    [_("Rol", "Role"), _("Desarrollo de software · Seguridad de aplicaciones", "Software development · Application security")],
    [_("Software para clientes", "Client software"), _("Desde 2022", "Since 2022")],
    [_("Formación", "Education"), _("Autodidacta", "Self-taught")],
    [_("Idiomas", "Languages"), _("Español nativo · Inglés básico", "Native Spanish · Basic English")],
  ]),
})}
<section class="section" aria-labelledby="a-story">
  <div class="wrap split">
    <div>${secHead("01", "a-story", _("Qué hago", "What I do"))}</div>
    <div class="prose">
      <p class="big">${_(
        "Construyendo software para negocios entendí que la seguridad no es un servicio aparte, sino una propiedad del sistema. Por eso hoy reviso aplicaciones y APIs, y publico como código abierto las herramientas que escribo para aprender.",
        "Building software for businesses taught me that security is not a separate service but a property of the system. So today I review applications and APIs, and publish the tools I write to learn as open source.",
      )}</p>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="a-principles">
  <div class="wrap">
    ${secHead("02", "a-principles", _("Cómo trabajo", "How I work"))}
    <ul class="grid-5 cells">${principles.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ul>
  </div>
</section>
<section class="section" aria-labelledby="a-learning">
  <div class="wrap split">
    <div>${secHead("03", "a-learning", _("Lo que estoy estudiando", "What I am studying"))}
      <p class="muted"><small>${_("Estudios en curso; ninguno se presenta como certificación obtenida.", "Ongoing studies; none is presented as a certification held.")}</small></p>
    </div>
    <ul class="tags">${LEARNING.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
  </div>
</section>
<section class="section" aria-labelledby="a-links">
  <div class="wrap split">
    <div>${secHead("04", "a-links", _("Dónde encontrarme", "Where to find me"))}</div>
    ${ficha([
      ["GitHub", external(SITE.github, "github.com/gurexdev")],
      ["LinkedIn", external(SITE.linkedin, "linkedin.com/in/codegurex")],
      [_("Correo", "Email"), `<a href="mailto:${SITE.email}">${SITE.email}</a>`],
    ])}
  </div>
</section>
${closing(lang)}`;

  return page({
    lang,
    paths: ROUTES.about,
    current: "about",
    ...meta("about", lang),
    body,
    schema: [
      { ...webPage("ProfilePage", lang, route("about", lang), tx(PAGE_SEO.about.title, lang), tx(PAGE_SEO.about.description, lang)), mainEntity: personRef },
      personSchema(lang),
      breadcrumbSchema(lang, trail),
    ],
  });
}

export { absolute };
