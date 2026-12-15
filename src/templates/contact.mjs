import { PAGE_SEO, meta } from "../content/seo.mjs";
import { SERVICES, TRACKS } from "../content/services.mjs";
import { t, tx, esc, tr, route, hero, secHead, ficha, notice, page, breadcrumbSchema, webPage, external, SITE, UI, ROUTES, ASSET_VERSION } from "./base.mjs";

const L = (es, en) => ({ es, en });

export function contact(lang) {
  const _ = tr(lang);
  const trail = [[route("contact", lang), t(PAGE_SEO.contact.h1, lang)]];
  const options = (track) =>
    SERVICES.filter((s) => s.track === track)
      .map((s) => `<option value="${s.id}" data-track="${track}">${t(s.name, lang)}</option>`)
      .join("");

  const body = `
${hero({
  lang,
  trail,
  kicker: esc(UI.role),
  h1: _("Solicita un proyecto o una evaluación de seguridad", "Request a project or a security assessment"),
  lead: _("Describe el sistema o el proyecto. Respondo personalmente con una propuesta de alcance y los siguientes pasos.", "Describe the system or project. I reply personally with a proposed scope and next steps."),
  side: ficha([
    [_("Modalidad", "Mode"), _("Remoto", "Remote")],
    [_("Respuesta", "Reply"), _("Personal, por el canal que elijas", "Personal, through the channel you choose")],
  ]),
})}
<section class="section">
  <div class="wrap contact-grid">
    <form class="form" id="inquiry" method="post" action="${route("contact", lang)}" novalidate data-form data-lang="${lang}" data-email="${SITE.email}" data-whatsapp="${SITE.phone.replace("+", "")}">
      <noscript><p class="notice warn">${_(
        `El formulario necesita JavaScript para preparar tu mensaje. Puedes escribirme directamente a ${SITE.email}.`,
        `The form needs JavaScript to prepare your message. You can write to me directly at ${SITE.email}.`,
      )}</p></noscript>
      <fieldset class="field">
        <legend>${_("¿Qué necesitas?", "What do you need?")}</legend>
        <div class="track-switch">
          <label><input type="radio" name="track" value="security" checked><strong>${_("Revisión de seguridad", "Security review")}</strong><span>${_("Aplicación, API, infraestructura o IA", "Application, API, infrastructure or AI")}</span></label>
          <label><input type="radio" name="track" value="engineering"><strong>${_("Proyecto de software", "Software project")}</strong><span>${_("Sitio, aplicación, sistema o automatización", "Website, application, system or automation")}</span></label>
        </div>
      </fieldset>
      <div class="field">
        <label for="f-service">${_("Servicio", "Service")}</label>
        <select id="f-service" name="service">
          <optgroup label="${t(TRACKS.security.name, lang)}" data-group="security">${options("security")}<option value="other-security" data-track="security">${_("Otro / aún no lo sé", "Other / not sure yet")}</option></optgroup>
          <optgroup label="${t(TRACKS.engineering.name, lang)}" data-group="engineering">${options("engineering")}<option value="other-engineering" data-track="engineering">${_("Otro / aún no lo sé", "Other / not sure yet")}</option></optgroup>
        </select>
      </div>
      <div class="field">
        <label for="f-message">${_("Describe el contexto", "Describe the context")} <small>${_("obligatorio", "required")}</small></label>
        <textarea id="f-message" name="message" required minlength="20" maxlength="1500" aria-describedby="f-message-hint f-message-error" data-hint-engineering="${_("Qué quieres construir, para quién y qué existe hoy.", "What you want to build, for whom, and what exists today.")}" data-hint-security="${_("Qué sistema quieres revisar, qué datos maneja y qué te preocupa. No incluyas credenciales.", "Which system you want reviewed, what data it handles and what worries you. Do not include credentials.")}"></textarea>
        <span class="hint" id="f-message-hint">${_("Qué sistema quieres revisar, qué datos maneja y qué te preocupa. No incluyas credenciales.", "Which system you want reviewed, what data it handles and what worries you. Do not include credentials.")} <span data-count>0</span>/1500</span>
        <span class="error" id="f-message-error" aria-live="polite"></span>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="f-name">${_("Nombre", "Name")} <small>${_("obligatorio", "required")}</small></label>
          <input id="f-name" name="name" autocomplete="name" required maxlength="80" aria-describedby="f-name-error">
          <span class="error" id="f-name-error" aria-live="polite"></span>
        </div>
        <div class="field">
          <label for="f-company">${_("Organización", "Organization")} <small>${_("opcional", "optional")}</small></label>
          <input id="f-company" name="company" autocomplete="organization" maxlength="100">
        </div>
      </div>
      <div class="field">
        <label for="f-email">${_("Correo electrónico", "Email")} <small data-email-required>${_("opcional", "optional")}</small></label>
        <input id="f-email" name="email" type="email" autocomplete="email" maxlength="120" aria-describedby="f-email-error">
        <span class="error" id="f-email-error" aria-live="polite"></span>
      </div>
      <fieldset class="field">
        <legend>${_("¿Por dónde prefieres que te responda?", "Where should I reply?")}</legend>
        <div class="choice-row">
          <label><input type="radio" name="channel" value="whatsapp" checked> WhatsApp</label>
          <label><input type="radio" name="channel" value="email"> ${_("Correo", "Email")}</label>
        </div>
      </fieldset>
      <div class="hp" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
      <label class="check" data-auth><input type="checkbox" name="authorized" id="f-auth"> <span>${_(
        "Confirmo que el sistema es de mi propiedad o que tengo autorización de su propietario para solicitar la revisión.",
        "I confirm that I own the system or have its owner's authorization to request the review.",
      )}</span></label>
      <label class="check"><input type="checkbox" name="privacy" id="f-privacy" required> <span>${_("Acepto la", "I accept the")} <a href="${route("privacy", lang)}">${_("política de privacidad", "privacy policy")}</a>.</span></label>
      <div class="actions"><button class="btn" type="submit">${_("Preparar mensaje", "Prepare message")}</button></div>
      <p class="form-status" role="status" aria-live="polite" data-status></p>
      <p class="muted"><small>${_(
        "El mensaje se prepara en tu dispositivo y se abre en WhatsApp o en tu correo para que lo revises antes de enviarlo. Este sitio no almacena lo que escribes.",
        "The message is prepared on your device and opened in WhatsApp or your email app so you can review it before sending. This site does not store what you type.",
      )}</small></p>
    </form>
    <aside class="contact-aside" aria-labelledby="direct-title">
      <h2 id="direct-title" class="mono small-title">${_("Contacto directo", "Direct contact")}</h2>
      ${ficha([
        [_("Correo", "Email"), `<a href="mailto:${SITE.email}">${SITE.email}</a>`],
        ["WhatsApp", external(SITE.whatsapp, _("Escribir por WhatsApp", "Message on WhatsApp"))],
        ["GitHub", external(SITE.github, "gurexdev")],
        ["LinkedIn", external(SITE.linkedin, "gurexdev")],
        ["Facebook", external(SITE.facebook, "CodeGurex")],
        ["Instagram", external(SITE.instagram, "@codegurex.co")],
      ])}
      ${notice(_("No envíes contraseñas, tokens, llaves privadas ni datos de pacientes o clientes en el primer mensaje.", "Do not send passwords, tokens, private keys or patient/customer data in the first message."), "warn")}
      <ol class="steps-mini mono">
        <li><span>01</span>${_("Leo tu mensaje", "I read your message")}</li>
        <li><span>02</span>${_("Llamada corta", "Short call")}</li>
        <li><span>03</span>${_("Propuesta escrita", "Written proposal")}</li>
      </ol>
      <p class="muted"><small>${t(UI.authorized, lang)}</small></p>
    </aside>
  </div>
</section>`;

  return page({
    lang,
    paths: ROUTES.contact,
    current: "contact",
    ...meta("contact", lang),
    body,
    schema: [webPage("ContactPage", lang, route("contact", lang), tx(PAGE_SEO.contact.h1, lang), tx(PAGE_SEO.contact.description, lang)), breadcrumbSchema(lang, trail)],
  });
}

export function privacy(lang) {
  const _ = tr(lang);
  const trail = [[route("privacy", lang), t(PAGE_SEO.privacy.h1, lang)]];
  const mail = (subject) => `<a href="mailto:${SITE.email}?subject=${encodeURIComponent(subject)}">${SITE.email}</a>`;
  const sections = [
    [
      L("Responsable", "Controller"),
      L(
        `${SITE.person}, persona natural que opera codegurex.com bajo el nombre CodeGurex, es responsable del tratamiento descrito aquí. Contacto: ${mail("Datos personales")}.`,
        `${SITE.person}, an individual who runs codegurex.com under the name CodeGurex, is the controller for the processing described here. Contact: ${mail("Personal data")}.`,
      ),
    ],
    [
      L("Qué datos trato", "What data I process"),
      L(
        "En el formulario puedes indicar nombre, organización, correo, el servicio que te interesa y una descripción. El formulario prepara el mensaje en tu dispositivo y abre WhatsApp o tu aplicación de correo: no recibo nada hasta que tú lo envías. Cloudflare y GitHub Pages procesan datos técnicos necesarios para entregar y proteger el sitio (IP, navegador, recursos solicitados, eventos de seguridad). Si aceptas la analítica, Google Analytics registra páginas visitadas y datos generales de navegación; nunca envío a Analytics lo que escribes en el formulario.",
        "In the form you can provide your name, organization, email, the service you are interested in and a description. The form prepares the message on your device and opens WhatsApp or your email app: I receive nothing until you send it. Cloudflare and GitHub Pages process technical data needed to deliver and protect the site (IP address, browser, requested resources, security events). If you accept analytics, Google Analytics records pages visited and general browsing data; I never send what you type in the form to Analytics.",
      ),
    ],
    [
      L("Para qué los uso", "Why I use it"),
      L(
        "Responder tu solicitud, preparar propuestas, mantener la seguridad y disponibilidad del sitio y, si lo aceptas, medir de forma agregada su uso. La base es tu consentimiento y, si existe una relación profesional, la ejecución de medidas precontractuales o contractuales. No vendo datos ni los uso para publicidad.",
        "To answer your request, prepare proposals, keep the site secure and available and, if you accept, measure its use in aggregate. The legal basis is your consent and, where a professional relationship exists, pre-contractual or contractual measures. I do not sell data or use it for advertising.",
      ),
    ],
    [
      L("Proveedores", "Providers"),
      L(
        "WhatsApp/Meta (canal de mensajes que eliges), GitHub Pages (alojamiento), Cloudflare (DNS, entrega y protección) y Google Analytics (medición, solo con consentimiento). Pueden procesar información fuera de tu país según sus propias políticas.",
        "WhatsApp/Meta (the messaging channel you choose), GitHub Pages (hosting), Cloudflare (DNS, delivery and protection) and Google Analytics (measurement, only with consent). They may process information outside your country under their own policies.",
      ),
    ],
    [
      L("Conservación", "Retention"),
      L(
        "Las consultas se conservan el tiempo necesario para responder y dar seguimiento, con un máximo de referencia de 12 meses desde el último contacto, salvo que exista una relación contractual u obligación legal. La evidencia de una revisión de seguridad se conserva según lo acordado por escrito con el cliente.",
        "Inquiries are kept as long as needed to reply and follow up, with a reference maximum of 12 months from the last contact, unless a contract or legal obligation requires otherwise. Evidence from a security review is kept as agreed in writing with the client.",
      ),
    ],
    [
      L("Tus derechos", "Your rights"),
      L(
        `Puedes solicitar acceso, rectificación, eliminación, oposición, suspensión o portabilidad, y retirar tu consentimiento, escribiendo a ${mail("Datos personales")} con el asunto “Datos personales”. También puedes reclamar ante la autoridad de protección de datos competente.`,
        `You may request access, rectification, erasure, objection, restriction or portability, and withdraw consent, by writing to ${mail("Personal data")} with the subject “Personal data”. You may also complain to the competent data protection authority.`,
      ),
    ],
    [
      L("Cookies y analítica", "Cookies and analytics"),
      L(
        `Uso Google Analytics 4 (${SITE.analyticsId}). La analítica empieza desactivada y solo se activa si la aceptas; la publicidad personalizada está siempre desactivada. Puedes cambiar tu decisión en cualquier momento desde “Preferencias de privacidad” en el pie de página.`,
        `I use Google Analytics 4 (${SITE.analyticsId}). Analytics starts disabled and is only enabled if you accept it; personalised advertising is always disabled. You can change your choice at any time from “Privacy preferences” in the footer.`,
      ),
    ],
    [
      L("Seguridad de este sitio", "Security of this site"),
      L(
        `El sitio usa HTTPS, una política de seguridad de contenido, restricción de permisos del navegador y protección de red. Ningún sistema es absolutamente seguro. Si encuentras un posible problema de seguridad en codegurex.com, escríbeme a ${mail("Seguridad")}; agradezco los reportes responsables.`,
        `The site uses HTTPS, a content security policy, browser-permission restrictions and network protection. No system is absolutely secure. If you find a possible security issue on codegurex.com, write to ${mail("Security")}; I appreciate responsible reports.`,
      ),
    ],
  ];

  const body = `
${hero({
  lang,
  trail,
  h1: t(PAGE_SEO.privacy.h1, lang),
  lead: _("Qué datos puedo recibir a través de este sitio, para qué y qué control tienes sobre ellos.", "What data I may receive through this site, why, and what control you have over it."),
  side: ficha([
    [_("Actualizada", "Updated"), `<time datetime="${SITE.updated}">${SITE.updated}</time>`],
    [_("Aplica a", "Applies to"), "codegurex.com"],
  ]),
})}
<section class="section"><div class="wrap legal">${sections
    .map(([h, p], i) => `<div class="legal-row"><h2><span class="mono">${String(i + 1).padStart(2, "0")}</span> ${t(h, lang)}</h2><div class="prose"><p>${tx(p, lang)}</p></div></div>`)
    .join("")}</div></section>`;

  return page({
    lang,
    paths: ROUTES.privacy,
    current: "privacy",
    ...meta("privacy", lang),
    body,
    schema: [webPage("WebPage", lang, route("privacy", lang), tx(PAGE_SEO.privacy.h1, lang), tx(PAGE_SEO.privacy.description, lang)), breadcrumbSchema(lang, trail)],
  });
}

export function notFound() {
  const body = `
<section class="section"><div class="wrap notfound">
  <p class="mono muted">ERROR · 404</p>
  <p class="code404" aria-hidden="true">404</p>
  <h1>Esta página no existe. <span class="muted" lang="en">This page does not exist.</span></h1>
  <p class="lead">La dirección pudo cambiar con la nueva estructura del sitio. <span lang="en">The address may have changed with the new site structure.</span></p>
  <div class="actions"><a class="btn" href="/es/">Ir al inicio</a><a class="btn btn-line" href="/en/" lang="en">Go to the English site</a></div>
</div></section>`;
  return page({
    lang: "es",
    paths: ROUTES.home,
    current: "",
    title: "404 — CodeGurex",
    description: "Página no encontrada. Page not found.",
    body,
    robots: "noindex, follow",
    canonical: false,
  });
}

export function redirectStub(target, lang = "es") {
  const url = `${SITE.origin}${target}`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CodeGurex</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${target}">
<link rel="stylesheet" href="/assets/site.css?v=${ASSET_VERSION}">
</head>
<body><p class="redirect">${lang === "es" ? "Esta página se movió a" : "This page moved to"} <a href="${target}">${url}</a>.</p></body>
</html>
`;
}

/** Root URL: Spanish browsers go to /es/, everyone else (and crawlers) to /en/, the x-default. */
export function rootPage() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="/assets/root.js?v=${ASSET_VERSION}"></script>
<noscript><meta http-equiv="refresh" content="0; url=/en/"></noscript>
<title>CodeGurex — Application Security &amp; Software Engineering</title>
<link rel="canonical" href="${SITE.origin}/en/">
<link rel="alternate" hreflang="es" href="${SITE.origin}/es/">
<link rel="alternate" hreflang="en" href="${SITE.origin}/en/">
<link rel="alternate" hreflang="x-default" href="${SITE.origin}/en/">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="stylesheet" href="/assets/site.css?v=${ASSET_VERSION}">
</head>
<body><p class="redirect"><a href="/en/">English</a> · <a href="/es/" lang="es">Español</a></p></body>
</html>
`;
}

export { secHead, esc };
