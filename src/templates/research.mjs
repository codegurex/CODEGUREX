import { PAGE_SEO, meta } from "../content/seo.mjs";
import { ARTICLES, AUTHOR } from "../content/articles.mjs";
import {
  t,
  tx,
  esc,
  tr,
  route,
  both,
  hero,
  crumbs,
  secHead,
  page,
  closing,
  breadcrumbSchema,
  webPage,
  personRef,
  articlePath,
  dateLabel,
  pad,
  ROUTES,
  SITE,
  absolute,
  WEBSITE_ID,
  external,
} from "./base.mjs";
import { related } from "./refs.mjs";

const wordCount = (a, lang) =>
  a.body
    .map((b) => (b[0] === "ul" || b[0] === "ol" ? b[1].map((i) => i[lang]).join(" ") : b[0] === "code" ? "" : tx(b[1], lang)))
    .join(" ")
    .split(/\s+/).length;

// Stable anchor ids for headings ("Cómo probar RLS" -> "como-probar-rls").
export const anchor = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

function renderBlock(block, lang) {
  const [type, a, b] = block;
  if (type === "p") return `<p>${t(a, lang)}</p>`;
  if (type === "h2") return `<h2 id="${anchor(tx(a, lang))}">${t(a, lang)}</h2>`;
  if (type === "ul") return `<ul>${a.map((i) => `<li>${t(i, lang)}</li>`).join("")}</ul>`;
  if (type === "ol") return `<ol>${a.map((i) => `<li>${t(i, lang)}</li>`).join("")}</ol>`;
  if (type === "note") return `<p class="notice">${t(a, lang)}</p>`;
  if (type === "sources")
    return `<h2 id="${lang === "es" ? "fuentes" : "sources"}">${lang === "es" ? "Fuentes" : "Sources"}</h2><ul class="sources">${a
      .map(([label, href]) => `<li>${external(href, t(label, lang), "src")}</li>`)
      .join("")}</ul>`;
  if (type === "code") return `<figure class="code"><figcaption class="mono">${lang === "es" ? "Ejemplo" : "Example"} · ${esc(a.toUpperCase())}</figcaption><pre tabindex="0"><code>${esc(b)}</code></pre></figure>`;
  return "";
}

/* ---------- Research index ---------- */
export function researchIndex(lang) {
  const _ = tr(lang);
  const trail = [[route("research", lang), t(PAGE_SEO.research.h1, lang)]];
  const sorted = [...ARTICLES].sort((a, b) => (b.updated || b.published).localeCompare(a.updated || a.published));
  const body = `
${hero({
  lang,
  trail,
  kicker: _("Artículos técnicos", "Technical articles"),
  h1: _("Artículos de ciberseguridad y desarrollo de software", "Cybersecurity and software development articles"),
  lead: _(
    "Guías prácticas de Next.js, Supabase, APIs y ciberseguridad, con código probado. Nuevos artículos cada martes y jueves.",
    "Practical guides on Next.js, Supabase, APIs and cybersecurity, with tested code. New articles every Tuesday and Thursday.",
  ),
  side: `<p class="actions"><a class="btn btn-line" href="${ROUTES.research[lang]}rss/">${_("Suscribirse por RSS", "Subscribe via RSS")}</a></p>`,
})}
<section class="section" aria-labelledby="r-list">
  <div class="wrap">
    ${secHead("01", "r-list", _("Artículos", "Articles"))}
    <ol class="rows articles">${sorted
      .map(
        (a, i) => `<li><a class="row" href="${articlePath(a, lang)}"><span class="row-num mono">${pad(i)}</span><span class="row-main"><strong class="row-title">${t(a.h1, lang)}</strong></span><span class="row-meta mono">${t(a.topic, lang)}<br><time datetime="${a.published}">${dateLabel(a.published, lang)}</time></span><span class="row-go" aria-hidden="true">→</span></a></li>`,
      )
      .join("")}</ol>
  </div>
</section>
${closing(lang)}`;
  return page({
    lang,
    paths: ROUTES.research,
    current: "research",
    ...meta("research", lang),
    body,
    schema: [
      webPage("CollectionPage", lang, route("research", lang), tx(PAGE_SEO.research.h1, lang), tx(PAGE_SEO.research.description, lang)),
      { "@type": "ItemList", itemListElement: sorted.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(articlePath(a, lang)), name: tx(a.h1, lang) })) },
      breadcrumbSchema(lang, trail),
    ],
  });
}

/* ---------- Article ---------- */
export function article(a, lang) {
  const _ = tr(lang);
  const paths = both((l) => articlePath(a, l));
  const trail = [[route("research", lang), t(PAGE_SEO.research.h1, lang)], [paths[lang], t(a.title, lang)]];
  const minutes = Math.max(3, Math.round(wordCount(a, lang) / 200));
  const heads = a.body.filter((b) => b[0] === "h2");
  const toc =
    heads.length >= 3
      ? `<nav class="toc" aria-labelledby="toc-title"><p class="toc-title mono" id="toc-title">${_("En este artículo", "In this article")}</p><ol>${heads
          .map((h) => `<li><a href="#${anchor(tx(h[1], lang))}">${t(h[1], lang)}</a></li>`)
          .join("")}</ol></nav>`
      : "";
  const more = ARTICLES.filter((x) => x.id !== a.id)
    .sort((x, y) => (tx(y.topic, lang) === tx(a.topic, lang)) - (tx(x.topic, lang) === tx(a.topic, lang)) || y.published.localeCompare(x.published))
    .slice(0, 3);
  const body = `
<article>
<section class="page-hero article-hero">
  <div class="wrap">
    ${crumbs(lang, trail)}
    <p class="kicker mono">${t(a.topic, lang)} · ${minutes} min</p>
    <h1>${t(a.h1, lang)}</h1>
    <p class="byline">${_("Por", "By")} <a href="${route("about", lang)}">${esc(AUTHOR.name)}</a> · <time datetime="${a.published}">${dateLabel(a.published, lang)}</time>${a.updated && a.updated !== a.published ? ` · ${_("actualizado", "updated")} <time datetime="${a.updated}">${dateLabel(a.updated, lang)}</time>` : ""}</p>
  </div>
</section>
<section class="section">
  <div class="wrap"><div class="prose article-body">${toc}${a.body.map((b) => renderBlock(b, lang)).join("")}</div></div>
</section>
</article>
<section class="section" aria-labelledby="related-title">
  <div class="wrap">
    ${secHead("→", "related-title", _("Relacionado con este artículo", "Related to this article"))}
    ${related(a.related, lang)}
  </div>
</section>
${more.length ? `<section class="section" aria-labelledby="more-title">
  <div class="wrap">
    ${secHead("+", "more-title", _("Más artículos", "More articles"))}
    <ol class="rows articles">${more
      .map(
        (x, i) => `<li><a class="row" href="${articlePath(x, lang)}"><span class="row-num mono">${pad(i)}</span><span class="row-main"><strong class="row-title">${t(x.h1, lang)}</strong></span><span class="row-meta mono">${t(x.topic, lang)}<br><time datetime="${x.published}">${dateLabel(x.published, lang)}</time></span><span class="row-go" aria-hidden="true">→</span></a></li>`,
      )
      .join("")}</ol>
  </div>
</section>` : ""}
${closing(lang)}`;
  return page({
    lang,
    paths,
    current: "research",
    title: `${tx(a.title, lang)}${tx(a.title, lang).length <= 47 ? " | CodeGurex" : ""}`,
    description: tx(a.description, lang),
    body,
    ogType: "article",
    articleMeta: { published: a.published, modified: a.updated || a.published, author: AUTHOR.name, section: tx(a.topic, lang) },
    schema: [
      {
        "@type": "Article",
        "@id": `${absolute(paths[lang])}#article`,
        headline: tx(a.h1, lang),
        description: tx(a.description, lang),
        datePublished: a.published,
        dateModified: a.updated || a.published,
        inLanguage: lang,
        mainEntityOfPage: absolute(paths[lang]),
        image: `${SITE.origin}/assets/og-${lang}.png`,
        wordCount: wordCount(a, lang),
        articleSection: tx(a.topic, lang),
        author: personRef,
        publisher: personRef,
        isPartOf: { "@id": WEBSITE_ID },
      },
      breadcrumbSchema(lang, trail),
    ],
  });
}

/* ---------- RSS subscription page (the XML feed itself is for feed readers) ---------- */
export const feedUrl = (lang) => absolute(`${ROUTES.research[lang]}feed.xml`);

export function rssPage(lang) {
  const _ = tr(lang);
  const paths = both((l) => `${ROUTES.research[l]}rss/`);
  const url = feedUrl(lang);
  const trail = [[route("research", lang), t(PAGE_SEO.research.h1, lang)], [paths[lang], "RSS"]];
  const body = `
${hero({
  lang,
  trail,
  kicker: "RSS",
  h1: _("Suscríbete a los artículos por RSS", "Subscribe to the articles via RSS"),
  lead: _(
    "Recibe cada artículo nuevo en tu lector de RSS, sin correos ni cuentas. Se publican los martes y jueves.",
    "Get every new article in your feed reader, with no emails or accounts. New articles every Tuesday and Thursday.",
  ),
})}
<section class="section" aria-labelledby="rss-how">
  <div class="wrap">
    ${secHead("01", "rss-how", _("Cómo suscribirte", "How to subscribe"))}
    <div class="prose article-body">
      <p>${_("Abre el feed directamente en uno de estos lectores:", "Open the feed directly in one of these readers:")}</p>
      <p class="actions">${external(`https://feedly.com/i/subscription/feed%2F${encodeURIComponent(url)}`, _("Abrir en Feedly", "Open in Feedly"), "btn")} ${external(`https://www.inoreader.com/?add_feed=${encodeURIComponent(url)}`, _("Abrir en Inoreader", "Open in Inoreader"), "btn btn-line")}</p>
      <p>${_("O copia esta dirección y pégala en cualquier lector de RSS (NetNewsWire, Thunderbird, Miniflux…):", "Or copy this address and paste it into any feed reader (NetNewsWire, Thunderbird, Miniflux…):")}</p>
      <figure class="code"><figcaption class="mono">${_("Dirección del feed", "Feed address")}</figcaption><pre tabindex="0"><code>${esc(url)}</code></pre></figure>
      <p>${_(
        "Si abres esa dirección en el navegador verás código XML: es normal, el formato está pensado para los lectores de RSS.",
        "If you open that address in a browser you will see XML code: that is expected, the format is meant for feed readers.",
      )}</p>
    </div>
  </div>
</section>
${closing(lang)}`;
  return page({
    lang,
    paths,
    current: "research",
    title: _("Suscribirse por RSS a los artículos | CodeGurex", "Subscribe to the articles via RSS | CodeGurex"),
    description: _(
      "Suscríbete por RSS a los artículos de CodeGurex sobre Next.js, Supabase, APIs y ciberseguridad. Nuevos artículos cada martes y jueves.",
      "Subscribe via RSS to CodeGurex articles on Next.js, Supabase, APIs and cybersecurity. New articles every Tuesday and Thursday.",
    ),
    body,
    schema: [breadcrumbSchema(lang, trail)],
  });
}
