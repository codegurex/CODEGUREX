import { SITE, ROUTES, NAV, UI, STATUS, STATUS_TONE, LOCALE } from "../content/site.mjs";

export const ASSET_VERSION = "7";

/* ---------- Helpers ---------- */
export const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Resolve a { es, en } value (or plain value) for a language. */
export const tx = (value, lang) => (value && typeof value === "object" && "es" in value ? value[lang] : value);
/** Translate and escape. */
export const t = (value, lang) => esc(tx(value, lang));
export const other = (lang) => (lang === "es" ? "en" : "es");
export const route = (key, lang) => ROUTES[key][lang];
export const absolute = (path) => `${SITE.origin}${path}`;
export const both = (fn) => ({ es: fn("es"), en: fn("en") });
export const tr = (lang) => (es, en) => (lang === "es" ? es : en);

export const servicePath = (s, lang) => `${ROUTES.services[lang]}${s.slug}/`;
export const toolPath = (tool, lang) => `${ROUTES.openSource[lang]}${tool.slug}/`;
export const projectPath = (p, lang) => `${ROUTES.projects[lang]}${p.slug}/`;
export const articlePath = (a, lang) => `${ROUTES.research[lang]}${a.slug[lang]}/`;

export const dateLabel = (iso, lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "es" ? "es-EC" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** Status: a dot plus text (never colour alone). */
export const statusTag = (key, lang) => `<span class="status ${STATUS_TONE[key]}">${t(STATUS[key], lang)}</span>`;

export const external = (href, label, cls = "") =>
  `<a${cls ? ` class="${cls}"` : ""} href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;

/* ---------- Brand mark ----------
   The CodeGurex symbol (a "C" built from triangles inside a hexagon), drawn as geometry. */
function markPath() {
  const c = 50;
  const R = 46;
  const r = 23;
  const point = (radius, k) => {
    const a = ((-90 + 60 * k) * Math.PI) / 180;
    return [c + radius * Math.cos(a), c + radius * Math.sin(a)];
  };
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const shrink = (tri, f = 0.84) => {
    const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
    const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
    return tri.map(([x, y]) => [cx + (x - cx) * f, cy + (y - cy) * f]);
  };
  const tris = [];
  for (let k = 0; k < 6; k++) {
    if (k === 1) continue; // the opening of the C
    const o1 = point(R, k);
    const o2 = point(R, k + 1);
    const i1 = point(r, k);
    const i2 = point(r, k + 1);
    const m = mid(o1, o2);
    tris.push([o1, m, i1], [m, i2, i1], [m, o2, i2]);
  }
  return tris
    .map((tri) => shrink(tri))
    .map((tri) => `M${tri.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`)
    .join("");
}
export const MARK_PATH = markPath();
export const BRAND_BLUE = "#60A5FA";
export const mark = (fill = BRAND_BLUE) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path fill="${fill}" d="${MARK_PATH}"/></svg>`;

const brand = (lang) =>
  `<a class="brand" href="${route("home", lang)}" aria-label="CodeGurex — ${t(UI.home, lang)}">${mark()}<span>CodeGurex</span></a>`;

/* ---------- Header ---------- */
function header(lang, current, alternate) {
  const item = ([key, label], i) =>
    `<li><a href="${route(key, lang)}"${current === key ? ' aria-current="page"' : ""}><span class="mono">0${i + 1}</span>${t(label, lang)}</a></li>`;
  return `<header class="site-header">
  <div class="wrap header-row">
    ${brand(lang)}
    <nav class="primary-nav" aria-label="${t(UI.mainNav, lang)}"><ul>${NAV.map(item).join("")}</ul></nav>
    <div class="header-actions">
      <a class="lang-link mono" href="${alternate}" hreflang="${other(lang)}" lang="${other(lang)}" aria-label="${t(UI.langLabel, lang)}">${t(UI.langShort, lang)}</a>
      <a class="btn btn-small header-cta" href="${route("contact", lang)}"${current === "contact" ? ' aria-current="page"' : ""}>${t(UI.contact, lang)}</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" data-open-label="${t(UI.menuOpen, lang)}" data-close-label="${t(UI.menuClose, lang)}" aria-label="${t(UI.menuOpen, lang)}"><i></i><span>${t(UI.menu, lang)}</span></button>
    </div>
  </div>
  <nav class="mobile-nav" id="mobile-nav" aria-label="${t(UI.mainNav, lang)}" hidden>
    <ul>${NAV.map(item).join("")}</ul>
    <a class="btn" href="${route("contact", lang)}">${t(UI.contact, lang)}</a>
  </nav>
</header>`;
}

/* ---------- Footer ---------- */
function footer(lang) {
  const _ = tr(lang);
  const list = (items) => `<ul>${items.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>`;
  const nav = (keys) => keys.map((k) => [route(k, lang), t((NAV.find(([key]) => key === k) || [k, { es: k, en: k }])[1], lang)]);
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        ${brand(lang)}
        <p class="mono tagline">${esc(UI.tagline)}</p>
        <p>${t(UI.footerAbout, lang)}</p>
        <p class="mono muted">${t(UI.location, lang)}</p>
      </div>
      <div class="footer-cols">
        <div><h2 class="mono">${_("Práctica", "Practice")}</h2>${list([
          ...nav(["cybersecurity"]),
          [route("services", lang), _("Servicios", "Services")],
          ...nav(["engineering"]),
        ])}</div>
        <div><h2 class="mono">${_("Laboratorio", "Lab")}</h2>${list([
          ...nav(["openSource", "projects", "research"]),
          [route("labs", lang), _("Experimentos", "Experiments")],
        ])}</div>
        <div><h2 class="mono">${_("Contacto", "Contact")}</h2><ul>
          <li><a href="${route("contact", lang)}">${_("Escribirme", "Write to me")}</a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li>${external(SITE.github, "GitHub · gurexdev")}</li>
          <li>${external(SITE.linkedin, "LinkedIn")}</li>
          <li><a href="${route("about", lang)}">${_("Sobre mí", "About me")}</a></li>
        </ul></div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>${t(UI.footerNote, lang)}</p>
      <p class="mono">© 2026 ${esc(SITE.person)} · <a href="${route("privacy", lang)}">${t(UI.privacy, lang)}</a> · <button type="button" data-consent-open>${t(UI.privacyPrefs, lang)}</button></p>
    </div>
  </div>
</footer>`;
}

/* ---------- Document ---------- */
export const CSP =
  "default-src 'self'; img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com; style-src 'self'; script-src 'self' https://www.googletagmanager.com https://static.cloudflareinsights.com; font-src 'self'; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://cloudflareinsights.com; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests";

const OG_ALT = {
  es: "CodeGurex — Ciberseguridad, ingeniería y open source. José Alejandro Gutiérrez Guerrero, Manta, Ecuador",
  en: "CodeGurex — Cybersecurity, engineering and open source. José Alejandro Gutiérrez Guerrero, Manta, Ecuador",
};

/** Split any paragraph longer than ~45 words at sentence boundaries (readability guardrail). */
function splitLongParagraphs(html) {
  return html.replace(/<p(\s[^>]*)?>([\s\S]*?)<\/p>/g, (whole, attrs = "", inner) => {
    const words = inner.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words <= 45) return whole;
    const parts = inner.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡“"(<])/);
    if (parts.length < 2) return whole;
    const groups = [];
    let cur = [];
    let n = 0;
    for (const part of parts) {
      const w = part.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
      if (cur.length && n + w > 40) {
        groups.push(cur.join(" "));
        cur = [];
        n = 0;
      }
      cur.push(part);
      n += w;
    }
    if (cur.length) groups.push(cur.join(" "));
    return groups.map((g, i) => `<p${i === 0 ? attrs : ""}>${g}</p>`).join("");
  });
}

/**
 * Render a full HTML page.
 * paths: { es, en } — this page's path in both languages.
 */
export function page({ lang, paths, current, title, description, body, schema = [], robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1", ogType = "website", canonical = true, articleMeta = null }) {
  const self = paths[lang];
  const alternate = paths[other(lang)];
  const image = `${SITE.origin}/assets/og-${lang}.png`;
  const graph = schema.length
    ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": schema }).replace(/</g, "\\u003c")}</script>`
    : "";
  return `<!doctype html>
<html lang="${lang}">
<head>
<!-- Google tag (gtag.js) -->
<script src="/assets/analytics.js?v=${ASSET_VERSION}"></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.analyticsId}"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
<meta name="author" content="${esc(SITE.person)}">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0B1020">
${canonical ? `<link rel="canonical" href="${absolute(self)}">
<link rel="alternate" hreflang="es" href="${absolute(paths.es)}">
<link rel="alternate" hreflang="en" href="${absolute(paths.en)}">
<link rel="alternate" hreflang="x-default" href="${absolute(paths.en)}">` : ""}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/favicon-512.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="CodeGurex">
<meta property="og:locale" content="${LOCALE[lang]}">
<meta property="og:locale:alternate" content="${LOCALE[other(lang)]}">
<meta property="og:url" content="${absolute(self)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(OG_ALT[lang])}">${
    articleMeta
      ? `\n<meta property="article:published_time" content="${articleMeta.published}">\n<meta property="article:modified_time" content="${articleMeta.modified}">\n<meta property="article:author" content="${esc(articleMeta.author)}">\n<meta property="article:section" content="${esc(articleMeta.section)}">`
      : ""
  }
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${esc(OG_ALT[lang])}">
<link rel="stylesheet" href="/assets/site.css?v=${ASSET_VERSION}">
<script src="/assets/site.js?v=${ASSET_VERSION}" defer></script>
${graph}
</head>
<body>
<!--email_off-->
<a class="skip" href="#main">${t(UI.skip, lang)}</a>
${header(lang, current, alternate)}
<main id="main">
${splitLongParagraphs(body)}
</main>
${footer(lang)}
<!--/email_off-->
</body>
</html>
`;
}

/* ---------- Structured data ---------- */
export const PERSON_ID = `${SITE.origin}/#person`;
export const WEBSITE_ID = `${SITE.origin}/#website`;
export const personRef = { "@id": PERSON_ID };

export function personSchema(lang) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.person,
    alternateName: SITE.personShort,
    url: absolute(route("about", lang)),
    jobTitle: lang === "es" ? "Desarrollador de software · Seguridad de aplicaciones" : "Software developer · Application security",
    description: tx(UI.footerAbout, lang),
    email: `mailto:${SITE.email}`,
    image: `${SITE.origin}/favicon-512.png`,
    address: { "@type": "PostalAddress", addressLocality: "Manta", addressRegion: "Manabí", addressCountry: "EC" },
    knowsAbout: [
      "Application security",
      "API security",
      "OWASP Top 10",
      "Row Level Security",
      "PostgreSQL",
      "Supabase",
      "Next.js",
      "TypeScript",
      "Python",
      "Cloudflare",
    ],
    knowsLanguage: ["es", "en"],
    sameAs: [SITE.github, SITE.linkedin],
  };
}

export function websiteSchema(lang) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE.origin}/`,
    name: "CodeGurex",
    description: tx(UI.footerAbout, lang),
    inLanguage: ["es", "en"],
    author: personRef,
    publisher: personRef,
  };
}

export function breadcrumbSchema(lang, trail) {
  const items = [[route("home", lang), tx(UI.home, lang)], ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([href, name], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: String(name).replace(/<[^>]+>/g, ""),
      item: absolute(href),
    })),
  };
}

export const webPage = (type, lang, path, name, description) => ({
  "@type": type,
  "@id": `${absolute(path)}#page`,
  url: absolute(path),
  name,
  description,
  inLanguage: lang,
  isPartOf: { "@id": WEBSITE_ID },
  author: personRef,
});

/* ---------- Shared components ---------- */
export function crumbs(lang, trail) {
  const items = [[route("home", lang), t(UI.home, lang)], ...trail];
  return `<nav class="crumbs mono" aria-label="${t(UI.breadcrumb, lang)}"><ol>${items
    .map(([href, label], i) => (i === items.length - 1 ? `<li aria-current="page">${label}</li>` : `<li><a href="${href}">${label}</a></li>`))
    .join("")}</ol></nav>`;
}

/** Page hero: breadcrumb, kicker, h1, lead and an optional side block. */
export function hero({ lang, trail, kicker = "", h1, lead = "", side = "" }) {
  return `<section class="page-hero">
  <div class="wrap">
    ${crumbs(lang, trail)}
    <div class="hero-grid${side ? "" : " solo"}">
      <div>
        ${kicker ? `<p class="kicker mono">${kicker}</p>` : ""}
        <h1>${h1}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ""}
      </div>
      ${side}
    </div>
  </div>
</section>`;
}

/** Numbered section heading. */
export const secHead = (num, id, title, lead = "") =>
  `<div class="sec-head"><p class="sec-num mono" aria-hidden="true">${esc(num)}</p><div><h2 id="${id}">${title}</h2>${lead ? `<p class="sec-lead">${lead}</p>` : ""}</div></div>`;

/** Definition list "ficha" (metadata sheet). rows: [label, valueHtml]. */
export const ficha = (rows, cls = "") =>
  `<dl class="ficha${cls ? ` ${cls}` : ""}">${rows.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;

export const notice = (html, tone = "") => `<p class="notice${tone ? ` ${tone}` : ""}">${html}</p>`;

export const codeBlock = (code, caption = "", label = "") =>
  `<figure class="code">${caption ? `<figcaption class="mono">${caption}</figcaption>` : ""}<pre tabindex="0"${label ? ` aria-label="${esc(label)}"` : ""}><code>${esc(code)}</code></pre></figure>`;

export const bullets = (items, lang, cls = "list") => `<ul class="${cls}">${items.map((i) => `<li>${t(i, lang)}</li>`).join("")}</ul>`;

/** Render a long text as short paragraphs (≤ ~40 words each). */
export function paras(value, lang, cls = "") {
  const text = tx(value, lang) || "";
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡“"(])/);
  const groups = [];
  let current = [];
  let words = 0;
  for (const sentence of sentences) {
    const n = sentence.split(/\s+/).length;
    if (current.length && words + n > 40) {
      groups.push(current.join(" "));
      current = [];
      words = 0;
    }
    current.push(sentence);
    words += n;
  }
  if (current.length) groups.push(current.join(" "));
  return groups.map((g, i) => `<p${cls && i === 0 ? ` class="${cls}"` : ""}>${esc(g)}</p>`).join("");
}

/** Registry row: a numbered, full-width link with a title, a description and metadata. */
export const row = ({ href, num, title, text = "", meta = "", attrs = "" }) =>
  `<li${attrs}><a class="row" href="${href}"><span class="row-num mono">${esc(num)}</span><span class="row-main"><strong class="row-title">${title}</strong>${text ? `<span class="row-text">${text}</span>` : ""}</span>${meta ? `<span class="row-meta mono">${meta}</span>` : ""}<span class="row-go" aria-hidden="true">→</span></a></li>`;

export const pad = (i) => String(i + 1).padStart(2, "0");

export function picture(base, alt, { eager = false, sizes = "(min-width: 1024px) 60vw, 100vw" } = {}) {
  return `<img src="/assets/img/work/${base}-1600.webp" srcset="/assets/img/work/${base}-900.webp 900w, /assets/img/work/${base}-1600.webp 1600w" sizes="${sizes}" width="1600" height="830" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

/** Closing call to action shared by most pages. */
export function closing(lang, { track = "", service = "" } = {}) {
  const _ = tr(lang);
  const q = (tk, sv) => `${route("contact", lang)}${tk ? `?track=${tk}${sv ? `&amp;service=${sv}` : ""}` : ""}`;
  return `<section class="section closing" aria-labelledby="closing-title">
  <div class="wrap closing-grid">
    <div>
      <p class="kicker mono">${_("Siguiente paso", "Next step")}</p>
      <h2 id="closing-title">${_("Cuéntame qué necesitas revisar o construir.", "Tell me what you need reviewed or built.")}</h2>
      <p>${_("Respondo personalmente, en español o inglés, con un siguiente paso concreto o con un no claro si no es algo que pueda hacer bien.", "I reply personally, in Spanish or English, with a concrete next step — or a clear no if it is not something I can do well.")}</p>
    </div>
    <div class="closing-actions">
      <a class="btn" href="${q(track || "security", service)}">${track === "engineering" ? _("Proponer un proyecto", "Propose a project") : _("Solicitar una revisión de seguridad", "Request a security review")}</a>
      <a class="btn btn-line" href="${q(track === "engineering" ? "security" : "engineering")}">${track === "engineering" ? _("Solicitar una revisión de seguridad", "Request a security review") : _("Proponer un proyecto de software", "Propose a software project")}</a>
    </div>
  </div>
</section>`;
}

export { SITE, ROUTES, NAV, UI, STATUS };
