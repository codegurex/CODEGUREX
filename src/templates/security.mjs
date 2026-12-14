import { PAGE_SEO, meta } from "../content/seo.mjs";
import { SERVICES, TRACKS, METHOD } from "../content/services.mjs";
import { TOOLS } from "../content/opensource.mjs";
import { ARTICLES } from "../content/articles.mjs";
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
  row,
  pad,
  page,
  closing,
  breadcrumbSchema,
  webPage,
  personRef,
  servicePath,
  toolPath,
  articlePath,
  statusTag,
  UI,
  ROUTES,
  SITE,
  absolute,
} from "./base.mjs";
import { related } from "./refs.mjs";

const byTrack = (track) => SERVICES.filter((s) => s.track === track);

export const serviceRows = (track, lang) =>
  `<ol class="rows">${byTrack(track)
    .map((s, i) => row({ href: servicePath(s, lang), num: pad(i), title: t(s.name, lang), text: t(s.short, lang) }))
    .join("")}</ol>`;

const methodList = (track, lang) =>
  `<ol class="steps">${METHOD[track]
    .map(([name, text], i) => `<li><span class="mono">${pad(i)}</span><h3>${t(name, lang)}</h3><p>${t(text, lang)}</p></li>`)
    .join("")}</ol>`;

/* ---------- Cybersecurity hub ---------- */
export function cybersecurity(lang) {
  const _ = tr(lang);
  const trail = [[route("cybersecurity", lang), t(PAGE_SEO.cybersecurity.h1, lang)]];
  const rules = [
    [_("Autorización escrita", "Written authorization"), _("Solo pruebo sistemas cuyo propietario lo autoriza por escrito, con alcance, fechas y contactos definidos.", "I only test systems whose owner authorizes it in writing, with a defined scope, dates and contacts.")],
    [_("Nada fuera del alcance", "Nothing out of scope"), _("Si encuentro algo fuera del alcance, me detengo y lo informo. No lo exploto.", "If I find something out of scope, I stop and report it. I do not exploit it.")],
    [_("Datos mínimos", "Minimum data"), _("Uso cuentas de prueba, no accedo a más datos de los necesarios para demostrar un hallazgo y borro la evidencia al cierre si así se acuerda.", "I use test accounts, access no more data than needed to prove a finding and delete evidence at closing when agreed.")],
    [_("Confidencialidad", "Confidentiality"), _("Los hallazgos son del cliente. No publico nombres, datos ni detalles de un sistema sin permiso.", "Findings belong to the client. I do not publish names, data or system details without permission.")],
  ];
  const tools = TOOLS.filter((x) => x.category === "security" || x.category === "networking");
  const articles = ARTICLES.filter((a) => ["what-is-pentest", "supabase-rls", "website-security-checklist"].includes(a.id));

  const body = `
${hero({
  lang,
  trail,
  kicker: _("01 · Especialización principal", "01 · Main specialization"),
  h1: t(PAGE_SEO.cybersecurity.h1, lang),
  lead: _(
    "Reviso la seguridad de aplicaciones web, APIs, infraestructura web y funciones con IA. Trabajo con alcance escrito, evidencia reproducible y un informe que tu equipo puede convertir en correcciones.",
    "I review the security of web applications, APIs, web infrastructure and AI features. I work with a written scope, reproducible evidence and a report your team can turn into fixes.",
  ),
  side: ficha([
    [_("Enfoque", "Focus"), _("Seguridad de aplicaciones", "Application security")],
    [_("Referencias", "References"), "OWASP ASVS · WSTG · API Top 10 · LLM Top 10"],
    [_("Condición", "Condition"), _("Autorización escrita del propietario", "Written authorization from the owner")],
    [_("Idiomas", "Languages"), _("Español · Inglés básico", "Spanish · Basic English")],
  ]),
})}
<section class="section" aria-labelledby="sec-services">
  <div class="wrap">
    ${secHead("01", "sec-services", _("Servicios de seguridad", "Security services"), t(TRACKS.security.summary, lang))}
    ${serviceRows("security", lang)}
  </div>
</section>
<section class="section band" aria-labelledby="sec-method">
  <div class="wrap">
    ${secHead("02", "sec-method", _("Cómo trabajo una revisión", "How I run a review"), _("El mismo proceso para cualquier alcance. Lo que cambia es la superficie, no el rigor.", "The same process for every scope. What changes is the surface, not the rigour."))}
    ${methodList("security", lang)}
  </div>
</section>
<section class="section" aria-labelledby="sec-rules">
  <div class="wrap">
    ${secHead("03", "sec-rules", _("Reglas de trabajo", "Rules of engagement"), _("No son letra pequeña: son la condición para empezar.", "Not fine print: they are the condition for starting."))}
    <ul class="grid-2 cards">${rules.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ul>
    ${notice(`<strong>${_("Importante.", "Important.")}</strong> ${t(UI.authorized, lang)} ${_("Ningún servicio de esta página es un pentest certificado ni una auditoría de cumplimiento.", "None of the services on this page is a certified penetration test or a compliance audit.")}`, "warn")}
  </div>
</section>
<section class="section band" aria-labelledby="sec-tools">
  <div class="wrap">
    ${secHead("04", "sec-tools", _("Herramientas propias", "My own tools"), _("Construir herramientas es parte de entender los controles. Son educativas y lo digo en cada una.", "Building tools is part of understanding controls. They are educational, and each one says so."))}
    <ol class="rows">${tools
      .map((x, i) => row({ href: toolPath(x, lang), num: pad(i), title: t(x.name, lang), text: t(x.summary, lang), meta: `${statusTag(x.status, lang)} · ${x.languages.join(", ")}` }))
      .join("")}</ol>
  </div>
</section>
<section class="section" aria-labelledby="sec-research">
  <div class="wrap">
    ${secHead("05", "sec-research", _("Investigación relacionada", "Related research"))}
    <ol class="rows">${articles
      .map((a, i) => row({ href: articlePath(a, lang), num: pad(i), title: t(a.h1, lang), text: t(a.description, lang) }))
      .join("")}</ol>
  </div>
</section>
${closing(lang, { track: "security" })}`;

  return page({
    lang,
    paths: ROUTES.cybersecurity,
    current: "cybersecurity",
    ...meta("cybersecurity", lang),
    body,
    schema: [
      webPage("CollectionPage", lang, route("cybersecurity", lang), tx(PAGE_SEO.cybersecurity.h1, lang), tx(PAGE_SEO.cybersecurity.description, lang)),
      breadcrumbSchema(lang, trail),
    ],
  });
}

/* ---------- Services index ---------- */
export function servicesIndex(lang) {
  const _ = tr(lang);
  const trail = [[route("services", lang), t(PAGE_SEO.services.h1, lang)]];
  const body = `
${hero({
  lang,
  trail,
  h1: _("Servicios de seguridad e ingeniería", "Security and engineering services"),
  lead: _(
    "Cada servicio tiene un alcance, un método, entregables y limitaciones escritas. Si algo no aparece aquí, probablemente no es algo que haga bien.",
    "Every service has a written scope, method, deliverables and limitations. If something is not listed here, it is probably not something I do well.",
  ),
})}
<section class="section" aria-labelledby="sec-security">
  <div class="wrap">
    ${secHead("A", "sec-security", t(TRACKS.security.name, lang), t(TRACKS.security.summary, lang))}
    ${serviceRows("security", lang)}
    <p class="more"><a href="${route("cybersecurity", lang)}">${_("Cómo trabajo la ciberseguridad", "How I approach cybersecurity")}</a></p>
  </div>
</section>
<section class="section band" aria-labelledby="sec-engineering">
  <div class="wrap">
    ${secHead("B", "sec-engineering", t(TRACKS.engineering.name, lang), t(TRACKS.engineering.summary, lang))}
    ${serviceRows("engineering", lang)}
    <p class="more"><a href="${route("engineering", lang)}">${_("Cómo trabajo la ingeniería", "How I approach engineering")}</a></p>
  </div>
</section>
${closing(lang)}`;
  return page({
    lang,
    paths: ROUTES.services,
    current: "",
    ...meta("services", lang),
    body,
    schema: [
      webPage("CollectionPage", lang, route("services", lang), tx(PAGE_SEO.services.h1, lang), tx(PAGE_SEO.services.description, lang)),
      {
        "@type": "ItemList",
        itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(servicePath(s, lang)), name: tx(s.name, lang) })),
      },
      breadcrumbSchema(lang, trail),
    ],
  });
}

/* ---------- Service detail ---------- */
export function serviceTitle(s, lang) {
  const name = tx(s.name, lang);
  const full = `${name} | CodeGurex`;
  if (full.length >= 30 && full.length <= 60) return full;
  const suffix = s.track === "security" ? (lang === "es" ? " — revisión autorizada | CodeGurex" : " — authorized review | CodeGurex") : (lang === "es" ? " a medida | CodeGurex" : " | CodeGurex, Ecuador");
  return `${name}${suffix}`;
}

export function serviceDetail(s, lang) {
  const _ = tr(lang);
  const isSec = s.track === "security";
  const parent = isSec ? ["cybersecurity", t(PAGE_SEO.cybersecurity.h1, lang)] : ["engineering", t(PAGE_SEO.engineering.h1, lang)];
  const trail = [[route("services", lang), t(PAGE_SEO.services.h1, lang)], [servicePath(s, lang), t(s.name, lang)]];
  const contactHref = `${route("contact", lang)}?track=${s.track}&amp;service=${s.id}`;
  let n = 0;
  const num = () => pad(n++);
  const sections = [];
  sections.push(`<section class="section" aria-labelledby="s-problem"><div class="wrap">${secHead(num(), "s-problem", _("El problema", "The problem"))}<div class="prose"><p>${t(s.problem, lang)}</p></div></div></section>`);
  sections.push(`<section class="section band" aria-labelledby="s-scope"><div class="wrap split">
    <div>${secHead(num(), "s-scope", _("Qué reviso", "What I review"))}${bullets(s.scope, lang, "list checks")}</div>
    <div>${secHead(num(), "s-deliver", _("Qué recibes", "What you receive"))}${bullets(s.deliverables, lang, "list")}</div>
  </div></section>`);
  sections.push(`<section class="section" aria-labelledby="s-method"><div class="wrap">${secHead(num(), "s-method", _("Método", "Method"))}<ol class="steps">${METHOD[s.track]
    .map(([name, text], i) => `<li><span class="mono">${pad(i)}</span><h3>${t(name, lang)}</h3><p>${t(text, lang)}</p></li>`)
    .join("")}</ol>${s.references?.length ? `<p class="refs mono">${_("Referencias", "References")}: ${s.references.map(esc).join(" · ")}</p>` : ""}</div></section>`);
  sections.push(`<section class="section band" aria-labelledby="s-limits"><div class="wrap split">
    <div>${secHead(num(), "s-limits", _("Limitaciones", "Limitations"))}${bullets(s.limits, lang, "list limits")}</div>
    <div>${secHead(num(), "s-reqs", _("Qué necesito de ti", "What I need from you"))}${bullets(s.requirements, lang, "list")}</div>
  </div></section>`);
  if (s.evidence.length)
    sections.push(`<section class="section" aria-labelledby="s-evidence"><div class="wrap">${secHead(num(), "s-evidence", _("Evidencia y trabajo relacionado", "Evidence and related work"))}${related(s.evidence, lang)}</div></section>`);
  else
    sections.push(`<section class="section" aria-labelledby="s-evidence"><div class="wrap">${secHead(num(), "s-evidence", _("Evidencia", "Evidence"))}${notice(_("Todavía no tengo un caso publicado de este servicio. Lo digo aquí en lugar de mostrar un ejemplo inventado.", "I do not have a published case for this service yet. I say so here instead of showing an invented example."))}</div></section>`);
  if (s.faq?.length)
    sections.push(`<section class="section band" aria-labelledby="s-faq"><div class="wrap">${secHead(num(), "s-faq", _("Preguntas frecuentes", "Frequently asked questions"))}<div class="faq">${s.faq
      .map(([q, a]) => `<details><summary>${t(q, lang)}</summary><p>${t(a, lang)}</p></details>`)
      .join("")}</div></div></section>`);
  sections.push(`<section class="section" aria-labelledby="s-process"><div class="wrap">${secHead(num(), "s-process", _("Cómo empezamos", "How we start"))}
    <ol class="steps steps-3">
      <li><span class="mono">01</span><h3>${_("Me escribes", "You write to me")}</h3><p>${_("Describes el sistema y lo que te preocupa. Sin credenciales ni datos sensibles.", "You describe the system and what worries you. No credentials or sensitive data.")}</p></li>
      <li><span class="mono">02</span><h3>${_("Acordamos el alcance", "We agree the scope")}</h3><p>${isSec ? _("Una llamada corta y un documento de alcance y autorización firmado por el propietario.", "A short call and a scope-and-authorization document signed by the owner.") : _("Una llamada corta y una propuesta escrita con fases, entregables y precio.", "A short call and a written proposal with phases, deliverables and price.")}</p></li>
      <li><span class="mono">03</span><h3>${_("Empiezo", "I start")}</h3><p>${isSec ? _("Solo después de tener la autorización por escrito.", "Only once the written authorization is in place.") : _("Con entregas por fases que puedes revisar.", "With phased deliveries you can review.")}</p></li>
    </ol>
    <div class="actions"><a class="btn" href="${contactHref}">${isSec ? _("Solicitar esta revisión", "Request this review") : _("Proponer este proyecto", "Propose this project")}</a><a class="btn btn-line" href="${route(parent[0], lang)}">${parent[1]}</a></div>
  </div></section>`);

  const body = `
${hero({
  lang,
  trail,
  kicker: `${t(TRACKS[s.track].name, lang)}`,
  h1: t(s.name, lang),
  lead: t(s.short, lang),
  side: ficha([
    [_("Tipo", "Type"), t(TRACKS[s.track].name, lang)],
    ...(isSec ? [[_("Condición", "Condition"), _("Autorización escrita", "Written authorization")]] : []),
    [isSec ? _("Referencias", "References") : _("Tecnologías habituales", "Usual technologies"), esc((s.references || []).join(" · "))],
    [_("Casos publicados", "Published cases"), s.evidence.filter(([k]) => k === "project").length ? String(s.evidence.filter(([k]) => k === "project").length) : _("Ninguno todavía", "None yet")],
  ]),
})}
${sections.join("\n")}`;

  const path = servicePath(s, lang);
  const description = tx(s.short, lang);
  return page({
    lang,
    paths: both((l) => servicePath(s, l)),
    current: isSec ? "cybersecurity" : "engineering",
    title: serviceTitle(s, lang),
    description: description.length >= 110 ? description : `${description} ${_("Alcance, método, entregables y limitaciones.", "Scope, method, deliverables and limitations.")}`,
    body,
    schema: [
      {
        "@type": "Service",
        "@id": `${absolute(path)}#service`,
        name: tx(s.name, lang),
        description,
        serviceType: tx(TRACKS[s.track].name, lang),
        provider: personRef,
        areaServed: [{ "@type": "Country", name: "Ecuador" }, "Remote"],
        availableLanguage: ["es", "en"],
        url: absolute(path),
      },
      ...(s.faq?.length
        ? [{ "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: tx(q, lang), acceptedAnswer: { "@type": "Answer", text: tx(a, lang) } })) }]
        : []),
      breadcrumbSchema(lang, trail),
    ],
  });
}

export { SITE };
