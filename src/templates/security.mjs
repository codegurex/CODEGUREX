import { PAGE_SEO, SERVICE_SEO, meta } from "../content/seo.mjs";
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

/** Method as a compact numbered strip: step names only, details on hover/focus via title-free markup. */
export const methodList = (track, lang) =>
  `<ol class="method">${METHOD[track].map(([name], i) => `<li><span class="mono">${pad(i)}</span>${t(name, lang)}</li>`).join("")}</ol>`;

/* ---------- Cybersecurity hub ---------- */
export function cybersecurity(lang) {
  const _ = tr(lang);
  const trail = [[route("cybersecurity", lang), t(PAGE_SEO.cybersecurity.h1, lang)]];
  const rules = [
    [_("Autorización escrita", "Written authorization"), _("Alcance, fechas y contactos firmados por el propietario.", "Scope, dates and contacts signed by the owner.")],
    [_("Nada fuera del alcance", "Nothing out of scope"), _("Si encuentro algo fuera, me detengo y lo informo.", "If I find something outside it, I stop and report it.")],
    [_("Datos mínimos", "Minimum data"), _("Cuentas de prueba y solo los datos necesarios.", "Test accounts and only the data needed.")],
    [_("Confidencialidad", "Confidentiality"), _("Los hallazgos son del cliente y no se publican.", "Findings belong to the client and stay private.")],
  ];
  const tools = TOOLS.filter((x) => x.category === "security" || x.category === "networking");
  const articles = ARTICLES.filter((a) => ["what-is-pentest", "supabase-rls", "website-security-checklist"].includes(a.id));

  const body = `
${hero({
  lang,
  trail,
  kicker: _("Ciberseguridad", "Cybersecurity"),
  h1: t(PAGE_SEO.cybersecurity.h1, lang),
  lead: _(
    "Evaluaciones autorizadas con alcance escrito, hallazgos reproducibles clasificados por riesgo y un plan de remediación priorizado.",
    "Authorized assessments with a written scope, reproducible findings rated by risk and a prioritized remediation plan.",
  ),
  side: ficha([
    [_("Referencias", "References"), "OWASP ASVS · WSTG · API Top 10 · LLM Top 10"],
    [_("Condición", "Condition"), _("Autorización escrita del propietario", "Written authorization from the owner")],
  ]),
})}
<section class="section" aria-labelledby="sec-services">
  <div class="wrap">
    ${secHead("01", "sec-services", _("Servicios de seguridad", "Security services"))}
    ${serviceRows("security", lang)}
  </div>
</section>
<section class="section" aria-labelledby="sec-method">
  <div class="wrap">
    ${secHead("02", "sec-method", _("Cómo trabajo una revisión", "How I run a review"))}
    ${methodList("security", lang)}
  </div>
</section>
<section class="section" aria-labelledby="sec-rules">
  <div class="wrap">
    ${secHead("03", "sec-rules", _("Reglas de trabajo", "Rules of engagement"))}
    <ul class="grid-4 cells">${rules.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ul>
    ${notice(`${t(UI.authorized, lang)} ${_("No es un pentest certificado ni una auditoría de cumplimiento.", "It is not a certified penetration test or a compliance audit.")}`, "warn")}
  </div>
</section>
<section class="section" aria-labelledby="sec-more">
  <div class="wrap two-col">
    <div>${secHead("04", "sec-more", _("Herramientas propias", "My own tools"))}
    <ul class="name-list">${tools.map((x) => `<li><a href="${toolPath(x, lang)}">${t(x.name, lang)}<span aria-hidden="true">→</span></a></li>`).join("")}</ul></div>
    <div>${secHead("05", "sec-research", _("Investigación", "Research"))}
    <ul class="name-list">${articles.map((a) => `<li><a href="${articlePath(a, lang)}">${t(a.h1, lang)}<span aria-hidden="true">→</span></a></li>`).join("")}</ul></div>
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
  h1: _("Servicios de desarrollo y ciberseguridad", "Development and cybersecurity services"),
  lead: _("Cada servicio con alcance, entregables y limitaciones por escrito.", "Every service with a written scope, deliverables and limitations."),
})}
<section class="section" aria-labelledby="sec-security">
  <div class="wrap">
    ${secHead("A", "sec-security", t(TRACKS.security.name, lang))}
    ${serviceRows("security", lang)}
    <p class="more"><a href="${route("cybersecurity", lang)}">${_("Cómo trabajo la ciberseguridad", "How I approach cybersecurity")}</a></p>
  </div>
</section>
<section class="section" aria-labelledby="sec-engineering">
  <div class="wrap">
    ${secHead("B", "sec-engineering", t(TRACKS.engineering.name, lang))}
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
  return tx(SERVICE_SEO[s.id], lang);
}

export function serviceDetail(s, lang) {
  const _ = tr(lang);
  const isSec = s.track === "security";
  const parent = isSec ? ["cybersecurity", t(PAGE_SEO.cybersecurity.h1, lang)] : ["engineering", t(PAGE_SEO.engineering.h1, lang)];
  const trail = [[route("services", lang), t(PAGE_SEO.services.h1, lang)], [servicePath(s, lang), t(s.name, lang)]];
  const contactHref = `${route("contact", lang)}?track=${s.track}&amp;service=${s.id}`;
  let n = 0;
  const num = () => pad(n++);
  const block = (title, items, cls = "list") => `<div><h3 class="mono">${title}</h3>${bullets(items, lang, cls)}</div>`;
  const sections = [];
  sections.push(`<section class="section" aria-labelledby="s-scope"><div class="wrap">${secHead(num(), "s-scope", _("Alcance y entregables", "Scope and deliverables"))}
    <div class="grid-4 spec-grid">
      ${block(isSec ? _("Qué reviso", "What I review") : _("Qué incluye", "What it includes"), s.scope, "list checks")}
      ${block(_("Qué recibes", "What you receive"), s.deliverables)}
      ${block(_("Limitaciones", "Limitations"), s.limits, "list limits")}
      ${block(_("Qué necesito de ti", "What I need from you"), s.requirements)}
    </div></div></section>`);
  sections.push(`<section class="section" aria-labelledby="s-method"><div class="wrap">${secHead(num(), "s-method", _("Método", "Method"))}${methodList(s.track, lang)}${s.references?.length ? `<p class="refs mono">${_("Referencias", "References")}: ${s.references.map(esc).join(" · ")}</p>` : ""}</div></section>`);
  if (s.evidence.length)
    sections.push(`<section class="section" aria-labelledby="s-evidence"><div class="wrap">${secHead(num(), "s-evidence", _("Evidencia y trabajo relacionado", "Evidence and related work"))}${related(s.evidence, lang)}</div></section>`);
  if (s.faq?.length)
    sections.push(`<section class="section" aria-labelledby="s-faq"><div class="wrap">${secHead(num(), "s-faq", _("Preguntas frecuentes", "Frequently asked questions"))}<div class="faq">${s.faq
      .map(([q, a]) => `<details><summary>${t(q, lang)}</summary><p>${t(a, lang)}</p></details>`)
      .join("")}</div>
    <div class="actions"><a class="btn" href="${contactHref}">${isSec ? _("Solicitar esta revisión", "Request this review") : _("Proponer este proyecto", "Propose this project")}</a><a class="btn btn-line" href="${route(parent[0], lang)}">${parent[1]}</a></div></div></section>`);

  const body = `
${hero({
  lang,
  trail,
  kicker: `${t(TRACKS[s.track].name, lang)}`,
  h1: t(s.name, lang),
  lead: t(s.short, lang),
  side: ficha([
    ...(isSec ? [[_("Condición", "Condition"), _("Autorización escrita", "Written authorization")]] : []),
    [_("Casos publicados", "Published cases"), s.evidence.filter(([k]) => k === "project").length ? String(s.evidence.filter(([k]) => k === "project").length) : _("Ninguno todavía", "None yet")],
    [_("Modalidad", "Mode"), _("Remoto", "Remote")],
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
        areaServed: "Worldwide",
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
