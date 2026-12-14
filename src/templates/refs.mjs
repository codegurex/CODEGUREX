// Resolve cross-references ([kind, id]) between services, projects, tools and articles.
import { WORK } from "../content/work.mjs";
import { TOOLS } from "../content/opensource.mjs";
import { ARTICLES } from "../content/articles.mjs";
import { SERVICES } from "../content/services.mjs";
import { t, tx, esc, servicePath, projectPath, toolPath, articlePath } from "./base.mjs";

const KIND = {
  service: { es: "Servicio", en: "Service" },
  project: { es: "Proyecto", en: "Project" },
  tool: { es: "Herramienta", en: "Tool" },
  research: { es: "Artículo", en: "Article" },
};

export function resolve([kind, id], lang) {
  if (kind === "service") {
    const s = SERVICES.find((x) => x.id === id);
    return s && { kind, href: servicePath(s, lang), name: tx(s.name, lang), text: tx(s.short, lang) };
  }
  if (kind === "project" || kind === "work") {
    const w = WORK.find((x) => x.id === id);
    return w && { kind: "project", href: projectPath(w, lang), name: tx(w.name, lang), text: tx(w.summary, lang) };
  }
  if (kind === "tool") {
    const x = TOOLS.find((y) => y.slug === id);
    return x && { kind, href: toolPath(x, lang), name: tx(x.name, lang), text: tx(x.summary, lang) };
  }
  if (kind === "research") {
    const a = ARTICLES.find((y) => y.id === id);
    return a && { kind, href: articlePath(a, lang), name: tx(a.h1, lang), text: tx(a.description, lang) };
  }
  return null;
}

/** A compact list of related links, labelled by kind. Throws on dangling references. */
export function related(refs, lang) {
  const items = refs.map((r) => {
    const x = resolve(r, lang);
    if (!x) throw new Error(`Unknown reference ${r.join(":")}`);
    return x;
  });
  return `<ul class="related">${items
    .map((x) => `<li><a href="${x.href}"><span class="mono">${t(KIND[x.kind], lang)}</span><strong>${esc(x.name)}</strong><span>${esc(x.text)}</span></a></li>`)
    .join("")}</ul>`;
}
