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
  UI,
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
  kicker: _("Desarrollo de software", "Software development"),
  h1: _("Desarrollo full-stack de aplicaciones web, SaaS y APIs", "Full-stack development of web apps, SaaS and APIs"),
  lead: _("Next.js, React, TypeScript, Supabase y PostgreSQL, con Row Level Security, pruebas automatizadas y CI/CD en cada proyecto.", "Next.js, React, TypeScript, Supabase and PostgreSQL, with Row Level Security, automated testing and CI/CD on every project."),
  side: ficha([
    [_("Para quién", "For whom"), _("Negocios y profesionales sin equipo técnico propio", "Businesses and professionals without an in-house tech team")],
    [_("Código", "Code"), _("En un repositorio a nombre del cliente", "In a repository owned by the client")],
    [_("Modalidad", "Mode"), _("Remoto", "Remote")],
  ]),
})}
<section class="section" aria-labelledby="e-services">
  <div class="wrap">
    ${secHead("01", "e-services", _("Servicios de desarrollo", "Development services"))}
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
    [_("Seguridad por diseño", "Security by design"), _("Modelado de amenazas, permisos y validación antes de la interfaz.", "Threat modeling, permissions and validation before the interface.")],
    [_("Evidencia verificable", "Verifiable evidence"), _("Código, pruebas y capturas que respaldan cada afirmación.", "Code, tests and screenshots behind every claim.")],
    [_("Pruebas autorizadas", "Authorized testing"), _("Solo sistemas con autorización escrita del propietario.", "Only systems with the owner's written authorization.")],
    [_("Propiedad del cliente", "Client ownership"), _("Repositorio, accesos y documentación a nombre del cliente.", "Repository, access and documentation in the client's name.")],
  ];
  const stack = [
    [_("Frontend", "Frontend"), ["Next.js", "React", "TypeScript", "Astro", "Tailwind CSS"]],
    [_("Backend y datos", "Backend & data"), ["Node.js", "Supabase", "PostgreSQL", "Row Level Security", "Prisma", "Zod"]],
    [_("Calidad y DevOps", "Quality & DevOps"), ["Vitest", "Playwright", "pgTAP", "GitHub Actions", "Cloudflare", "Vercel"]],
    [_("Seguridad", "Security"), ["OWASP ASVS", "OWASP WSTG", "API Security Top 10", "LLM Top 10", "STRIDE", "Python"]],
  ];

  const body = `
${hero({
  lang,
  trail,
  kicker: esc(UI.role),
  h1: esc(SITE.person),
  lead: _(
    "Desarrollo aplicaciones web, plataformas SaaS y APIs de extremo a extremo, y realizo pruebas de seguridad de aplicaciones basadas en OWASP. Desarrollo software para clientes desde 2022.",
    "I build web applications, SaaS platforms and APIs end to end, and run OWASP-based application security testing. I have been building software for clients since 2022.",
  ),
  side: ficha([
    [_("Rol", "Role"), esc(UI.role)],
    [_("Especialidad", "Focus"), _("Seguridad de aplicaciones y APIs", "Application and API security")],
    [_("Experiencia", "Experience"), _("Software para clientes desde 2022", "Client software since 2022")],
    [_("Modalidad", "Work mode"), _("Remoto · Proyectos en cualquier país", "Remote · Projects worldwide")],
    [_("Práctica", "Practice"), _("CodeGurex, práctica profesional independiente", "CodeGurex, independent professional practice")],
  ]),
})}
<section class="section" aria-labelledby="a-story">
  <div class="wrap split">
    <div>${secHead("01", "a-story", _("Perfil", "Profile"))}</div>
    <div class="prose">
      <p class="big">${_(
        "Trabajo en todo el ciclo: arquitectura, base de datos, backend, interfaz, despliegue y pruebas de seguridad. Esa visión completa es la que aplico al auditar aplicaciones de terceros.",
        "I work across the whole lifecycle: architecture, database, backend, interface, deployment and security testing. That end-to-end view is what I bring to auditing other teams' applications.",
      )}</p>
      <p>${_(
        "Proyectos recientes: PREZ (SaaS de entrenamiento con Next.js, Supabase y Row Level Security), un CRM comercial a medida, BARBUS y CostFlow. Publico herramientas de seguridad open source en GitHub.",
        "Recent projects: PREZ (a training SaaS built with Next.js, Supabase and Row Level Security), a custom sales CRM, BARBUS and CostFlow. I publish open-source security tools on GitHub.",
      )}</p>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="a-stack">
  <div class="wrap">
    ${secHead("02", "a-stack", _("Stack técnico", "Tech stack"))}
    <div class="grid-4 spec-grid">${stack.map(([h, items]) => `<div><h3 class="mono">${h}</h3><ul class="tags">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
  </div>
</section>
<section class="section" aria-labelledby="a-principles">
  <div class="wrap">
    ${secHead("03", "a-principles", _("Principios de trabajo", "Working principles"))}
    <ul class="grid-4 cells">${principles.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ul>
  </div>
</section>
<section class="section" aria-labelledby="a-learning">
  <div class="wrap split">
    <div>${secHead("04", "a-learning", _("Formación en curso", "Ongoing training"))}
      <p class="muted"><small>${_("Preparación en curso; no se presentan como certificaciones obtenidas.", "In progress; not presented as certifications held.")}</small></p>
    </div>
    <ul class="tags">${LEARNING.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
  </div>
</section>
<section class="section" aria-labelledby="a-links">
  <div class="wrap split">
    <div>${secHead("05", "a-links", _("Perfiles y contacto", "Profiles and contact"))}</div>
    ${ficha([
      ["GitHub", external(SITE.github, "github.com/gurexdev")],
      ["LinkedIn", external(SITE.linkedin, "linkedin.com/in/gurexdev")],
      ["Facebook", external(SITE.facebook, "facebook.com/CodeGurex")],
      ["Instagram", external(SITE.instagram, "@codegurex.co")],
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
