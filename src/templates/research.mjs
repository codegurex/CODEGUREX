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
} from "./base.mjs";
import { related } from "./refs.mjs";

const wordCount = (a, lang) =>
  a.body
    .map((b) => (b[0] === "ul" || b[0] === "ol" ? b[1].map((i) => i[lang]).join(" ") : b[0] === "code" ? "" : tx(b[1], lang)))
    .join(" ")
    .split(/\s+/).length;

function renderBlock(block, lang) {
  const [type, a, b] = block;
  if (type === "p") return `<p>${t(a, lang)}</p>`;
  if (type === "h2") return `<h2>${t(a, lang)}</h2>`;
  if (type === "ul") return `<ul>${a.map((i) => `<li>${t(i, lang)}</li>`).join("")}</ul>`;
  if (type === "ol") return `<ol>${a.map((i) => `<li>${t(i, lang)}</li>`).join("")}</ol>`;
  if (type === "note") return `<p class="notice">${t(a, lang)}</p>`;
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
  kicker: _("04 · Notas técnicas", "04 · Technical notes"),
  h1: _("Investigación en seguridad y software", "Security and software research"),
  lead: _(
    "Notas técnicas escritas desde proyectos reales: cómo se aísla un SaaS en la base de datos, qué incluye un pentest web y qué revisar antes de publicar un sitio.",
    "Technical notes written from real projects: how to isolate a SaaS in the database, what a web pentest includes and what to check before publishing a site.",
  ),
})}
<section class="section" aria-labelledby="r-list">
  <div class="wrap">
    ${secHead("01", "r-list", _("Artículos", "Articles"))}
    <ol class="rows articles">${sorted
      .map(
        (a, i) => `<li><a class="row" href="${articlePath(a, lang)}"><span class="row-num mono">${pad(i)}</span><span class="row-main"><strong class="row-title">${t(a.h1, lang)}</strong><span class="row-text">${t(a.description, lang)}</span></span><span class="row-meta mono">${t(a.topic, lang)}<br><time datetime="${a.published}">${dateLabel(a.published, lang)}</time></span><span class="row-go" aria-hidden="true">→</span></a></li>`,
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
  <div class="wrap"><div class="prose article-body">${a.body.map((b) => renderBlock(b, lang)).join("")}</div></div>
</section>
</article>
<section class="section band" aria-labelledby="related-title">
  <div class="wrap">
    ${secHead("→", "related-title", _("Relacionado con este artículo", "Related to this article"))}
    ${related(a.related, lang)}
  </div>
</section>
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
