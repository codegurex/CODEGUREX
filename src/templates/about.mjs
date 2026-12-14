import { PAGE_SEO, meta } from "../content/seo.mjs";
import { TRACKS, METHOD } from "../content/services.mjs";
import { METRICS, TECH, PIPELINE } from "../content/engineering.mjs";
import { LEARNING } from "../content/labs.mjs";
import { WORK } from "../content/work.mjs";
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
import { serviceRows } from "./security.mjs";

/* ---------- Engineering ---------- */
export function engineering(lang) {
  const _ = tr(lang);
  const trail = [[route("engineering", lang), t(PAGE_SEO.engineering.h1, lang)]];
  const metrics = METRICS.map(([n, label, where]) => `<li><strong>${esc(n)}</strong><span>${t(label, lang)}</span><small class="mono">${t(where, lang)}</small></li>`).join("");
  const groups = TECH.map(
    (g) => `<details class="tech"${g.code === "T2" ? " open" : ""}>
  <summary><span class="mono">${g.code}</span><strong>${t(g.name, lang)}</strong></summary>
  <p>${t(g.why, lang)}</p>
  <div class="table-scroll"><table class="spec"><thead><tr><th scope="col">${_("Tecnología", "Technology")}</th><th scope="col">${_("Cómo la uso", "How I use it")}</th><th scope="col">${_("Dónde", "Where")}</th></tr></thead><tbody>
  ${g.rows.map(([a, b, c]) => `<tr><th scope="row">${t(a, lang)}</th><td>${t(b, lang)}</td><td class="mono">${t(c, lang)}</td></tr>`).join("")}
  </tbody></table></div>
</details>`,
  ).join("");
  const local = WORK.filter((w) => ["adulam", "barbus", "crm", "costflow"].includes(w.id));

  const body = `
${hero({
  lang,
  trail,
  kicker: _("Servicio comercial", "Commercial service"),
  h1: _("Ingeniería de software con seguridad desde la base", "Software engineering, secure from the ground up"),
  lead: t(TRACKS.engineering.summary, lang),
  side: ficha([
    [_("Para quién", "For whom"), _("Pequeños y medianos negocios, profesionales y equipos sin área técnica propia", "Small and medium businesses, professionals and teams without an in-house tech team")],
    [_("Base", "Based in"), _("Manta, Ecuador · remoto", "Manta, Ecuador · remote")],
    [_("Código", "Code"), _("En un repositorio a nombre del cliente", "In a repository owned by the client")],
  ]),
})}
<section class="section" aria-labelledby="e-services">
  <div class="wrap">
    ${secHead("01", "e-services", _("Servicios de ingeniería", "Engineering services"))}
    ${serviceRows("engineering", lang)}
  </div>
</section>
<section class="section band" aria-labelledby="e-metrics">
  <div class="wrap">
    ${secHead("02", "e-metrics", _("Evidencia contada en los repositorios", "Evidence counted in the repositories"), _("Cifras contadas en el código de cada proyecto el 17 de noviembre de 2026. No son promedios ni estimaciones.", "Figures counted in each project's code on 17 November 2026. They are not averages or estimates."))}
    <ul class="metrics">${metrics}</ul>
  </div>
</section>
<section class="section" aria-labelledby="e-method">
  <div class="wrap">
    ${secHead("03", "e-method", _("Cómo trabajo un proyecto", "How I run a project"))}
    <ol class="steps">${METHOD.engineering.map(([name, text], i) => `<li><span class="mono">${pad(i)}</span><h3>${t(name, lang)}</h3><p>${t(text, lang)}</p></li>`).join("")}</ol>
  </div>
</section>
<section class="section band" aria-labelledby="e-pipeline">
  <div class="wrap">
    ${secHead("04", "e-pipeline", _("Lo que valida cada cambio en PREZ", "What validates every change in PREZ"), _("El pipeline de integración continua del proyecto más exigente. Si un paso falla, el cambio no se fusiona.", "The continuous-integration pipeline of the most demanding project. If a step fails, the change is not merged."))}
    <ol class="layers">${PIPELINE.map(([name, items], i) => `<li><span class="mono">CI ${i + 1}</span><h3>${t(name, lang)}</h3><ul>${items.map((x) => `<li>${t(x, lang)}</li>`).join("")}</ul></li>`).join("")}</ol>
  </div>
</section>
<section class="section" aria-labelledby="e-tech">
  <div class="wrap">
    ${secHead("05", "e-tech", _("Tecnología por disciplina", "Technology by discipline"), _("No es una lista de lenguajes: cada fila dice dónde se usa.", "Not a list of languages: every row says where it is used."))}
    <div class="tech-list">${groups}</div>
  </div>
</section>
<section class="section band" aria-labelledby="e-local">
  <div class="wrap split">
    <div>
      ${secHead("06", "e-local", _("Desarrollo de software en Manta, Ecuador", "Software development in Manta, Ecuador"))}
      <div class="prose"><p>${_(
        "Trabajo desde Manta, en la costa del Pacífico ecuatoriano, con negocios de la ciudad y de fuera. Muchos de mis proyectos nacieron aquí: un consultorio médico, barberías, un fabricante y pequeños comercios que vendían a crédito con cuaderno.",
        "I work from Manta, on Ecuador's Pacific coast, with businesses from the city and beyond. Many of my projects started here: a medical practice, barbershops, a manufacturer and small shops that sold on credit with a notebook.",
      )}</p><p>${_("Las reuniones pueden ser presenciales en Manta o remotas desde cualquier lugar.", "Meetings can be in person in Manta or remote from anywhere.")}</p></div>
    </div>
    <ul class="plain-rows">${local.map((w) => `<li><a href="${projectPath(w, lang)}"><strong>${esc(tx(w.name, lang))}</strong></a><span>${t(w.kind, lang)}</span></li>`).join("")}</ul>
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
    [_("Verificable", "Verifiable"), _("Lo que afirmo se puede comprobar: código, pruebas, capturas o documentación. Si no puedo demostrarlo, no lo publico.", "What I claim can be checked: code, tests, screenshots or documentation. If I cannot show it, I do not publish it.")],
    [_("Seguro desde el diseño", "Secure by design"), _("Permisos, datos y amenazas se piensan antes de escribir la interfaz.", "Permissions, data and threats are considered before the interface is written.")],
    [_("Autorizado", "Authorized"), _("Solo reviso sistemas cuyo propietario me lo permite por escrito.", "I only review systems whose owner allows it in writing.")],
    [_("Transparente", "Transparent"), _("El código y los accesos pertenecen al cliente. Explico lo técnico en lenguaje claro.", "Code and access belong to the client. I explain technical matters in plain language.")],
    [_("Honesto con los límites", "Honest about limits"), _("Digo qué no hago y qué todavía estoy aprendiendo.", "I say what I do not do and what I am still learning.")],
  ];

  const body = `
${hero({
  lang,
  trail,
  kicker: _("Sobre mí", "About me"),
  h1: esc(SITE.person),
  lead: _(
    "Desarrollador de software enfocado en seguridad de aplicaciones, en Manta, Ecuador. CodeGurex es el nombre de mi práctica independiente: no es una agencia y no tiene empleados.",
    "Software developer focused on application security, in Manta, Ecuador. CodeGurex is the name of my independent practice: it is not an agency and has no employees.",
  ),
  side: ficha([
    [_("Rol", "Role"), _("Desarrollador de software · Seguridad de aplicaciones", "Software developer · Application security")],
    [_("Formación", "Education"), _("Autodidacta", "Self-taught")],
    [_("Software para clientes", "Client software"), _("Desde 2022", "Since 2022")],
    [_("Idiomas", "Languages"), _("Español nativo · Inglés básico", "Native Spanish · Basic English")],
    [_("Base", "Based in"), "Manta, Manabí, Ecuador"],
  ]),
})}
<section class="section" aria-labelledby="a-story">
  <div class="wrap split">
    <div>${secHead("01", "a-story", _("Qué hago", "What I do"))}</div>
    <div class="prose">
      <p>${_(
        "Desarrollo software para negocios desde 2022: el sitio de un consultorio médico, BARBUS, el CRM de un fabricante y plataformas como PREZ. Me encargo del sistema completo: base de datos, permisos, servidor y pruebas.",
        "I have built software for businesses since 2022: a medical practice's website, BARBUS, a manufacturer's CRM and platforms such as PREZ. I handle the whole system: database, permissions, server and tests.",
      )}</p>
      <p>${_(
        "Construyendo esos sistemas entendí que la seguridad no es un servicio aparte, sino una propiedad del software. Hoy mi especialización principal es la seguridad de aplicaciones y APIs, y publico como código abierto las herramientas que escribo para aprender.",
        "Building those systems taught me that security is not a separate service but a property of software. Today my main specialization is application and API security, and I publish the tools I write to learn as open source.",
      )}</p>
      <p>${_(
        "Aplico primero en mis proyectos lo que recomiendo: Row Level Security, MFA para el personal, validación en el servidor, cabeceras de seguridad y pruebas de aislamiento.",
        "I first apply to my own projects what I recommend: Row Level Security, MFA for staff, server-side validation, security headers and isolation tests.",
      )}</p>
    </div>
  </div>
</section>
<section class="section band" aria-labelledby="a-principles">
  <div class="wrap">
    ${secHead("02", "a-principles", _("Cómo trabajo", "How I work"))}
    <ul class="grid-3 cards">${principles.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ul>
  </div>
</section>
<section class="section" aria-labelledby="a-learning">
  <div class="wrap split">
    <div>${secHead("03", "a-learning", _("Lo que estoy estudiando", "What I am studying"))}
      ${notice(_("Son estudios y preparación en curso. Ninguno se presenta como certificación obtenida.", "These are ongoing studies and preparation. None is presented as a certification held."))}
    </div>
    <ul class="tags">${LEARNING.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
  </div>
</section>
<section class="section band" aria-labelledby="a-links">
  <div class="wrap split">
    <div>${secHead("04", "a-links", _("Dónde encontrarme", "Where to find me"))}</div>
    ${ficha([
      ["GitHub", external(SITE.github, "github.com/gurexdev")],
      ["LinkedIn", external(SITE.linkedin, "linkedin.com/in/codegurex")],
      [_("Correo", "Email"), `<a href="mailto:${SITE.email}">${SITE.email}</a>`],
      [_("Contacto", "Contact"), `<a href="${route("contact", lang)}">${_("Formulario de contacto", "Contact form")}</a>`],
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
