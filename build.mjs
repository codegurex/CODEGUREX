// Static site generator for codegurex.com — zero dependencies.
// src/content (bilingual data) + src/templates → dist/
import { cp, copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { SITE, LANGS, ROUTES, LEGACY_MAP } from "./src/content/site.mjs";
import { SERVICES } from "./src/content/services.mjs";
import { WORK } from "./src/content/work.mjs";
import { TOOLS, repoUrl } from "./src/content/opensource.mjs";
import { ARTICLES } from "./src/content/articles.mjs";
import { MARK_PATH, BRAND_BLUE, CSP, both, servicePath, toolPath, projectPath, articlePath } from "./src/templates/base.mjs";
import { home } from "./src/templates/home.mjs";
import { cybersecurity, servicesIndex, serviceDetail } from "./src/templates/security.mjs";
import { openSourceIndex, toolDetail, labs } from "./src/templates/opensource.mjs";
import { projectsIndex, projectDetail } from "./src/templates/projects.mjs";
import { researchIndex, article, rssPage } from "./src/templates/research.mjs";
import { engineering, about } from "./src/templates/about.mjs";
import { contact, privacy, notFound, redirectStub, rootPage } from "./src/templates/contact.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");
const fileFor = (path) => (path.endsWith("/") ? join(dist, path, "index.html") : join(dist, path));

async function write(path, content) {
  const file = fileFor(path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

// ---------- Pages ----------
const pages = []; // { paths: {es,en}, priority, lastmod }
const real = new Set();
const add = (paths, priority, render, lastmod = SITE.updated) => {
  pages.push({ paths, priority, lastmod });
  LANGS.forEach((lang) => real.add(paths[lang]));
  return Promise.all(LANGS.map((lang) => write(paths[lang], render(lang))));
};

await add(ROUTES.home, "1.0", home);
await add(ROUTES.cybersecurity, "0.9", cybersecurity);
await add(ROUTES.services, "0.8", servicesIndex);
for (const s of SERVICES) await add(both((l) => servicePath(s, l)), s.track === "security" ? "0.8" : "0.7", (lang) => serviceDetail(s, lang));
await add(ROUTES.openSource, "0.9", openSourceIndex);
for (const x of TOOLS) await add(both((l) => toolPath(x, l)), "0.7", (lang) => toolDetail(x, lang), x.verified);
await add(ROUTES.projects, "0.8", projectsIndex);
for (const w of WORK) await add(both((l) => projectPath(w, l)), "0.7", (lang) => projectDetail(w, lang));
await add(ROUTES.research, "0.7", researchIndex);
for (const a of ARTICLES) await add(both((l) => articlePath(a, l)), "0.7", (lang) => article(a, lang), a.updated || a.published);
await add(both((l) => `${ROUTES.research[l]}rss/`), "0.3", rssPage);
await add(ROUTES.labs, "0.5", labs);
await add(ROUTES.engineering, "0.7", engineering);
await add(ROUTES.about, "0.7", about);
await add(ROUTES.contact, "0.6", contact);
await add(ROUTES.privacy, "0.2", privacy);
await write("404.html", notFound());
// Root: sends each visitor to their browser language (Spanish → /es/, anything else → /en/, the x-default).
await write("/", rootPage());

// ---------- Legacy URLs → new routes ----------
// GitHub Pages cannot send HTTP 301s, so every old URL gets a canonical + meta-refresh stub.
// The same map is exported for Cloudflare Bulk Redirects (real 301s at the edge) and as _redirects.
const redirects = Object.entries(LEGACY_MAP);
for (const [from, to] of redirects) {
  if (real.has(from)) throw new Error(`Legacy path ${from} collides with a real page`);
  if (!real.has(to)) throw new Error(`Legacy path ${from} points to missing page ${to}`);
  await write(from, redirectStub(to, from.startsWith("/en/") ? "en" : "es"));
}
await write("_redirects", redirects.map(([from, to]) => `${from} ${to} 301`).join("\n") + "\n");
await writeFile(
  join(root, "docs/cloudflare-redirects.csv"),
  "source_url,target_url,status_code\n" + redirects.map(([from, to]) => `https://codegurex.com${from},https://codegurex.com${to},301`).join("\n") + "\n",
);

// ---------- Sitemap (with hreflang alternates) ----------
const loc = (p) => `${SITE.origin}${p}`;
const urls = pages
  .flatMap(({ paths, priority, lastmod }) =>
    LANGS.map(
      (lang) => `  <url>
    <loc>${loc(paths[lang])}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${loc(paths.es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${loc(paths.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(paths.en)}"/>
  </url>`,
    ),
  )
  .join("\n");
await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
);

// ---------- llms.txt: a plain summary for AI search engines and assistants ----------
{
  const name = (v, lang) => (typeof v === "string" ? v : v[lang]);
  const list = (items, path, text, lang) => items.map((x) => `- [${name(x.name || x.h1, lang)}](${loc(path(x, lang))}): ${name(text(x), lang)}`).join("\n");
  await write(
    "llms.txt",
    `# CodeGurex

> CodeGurex is the professional site of ${SITE.person}, Full-Stack Developer & Cybersecurity, working remotely. Services: full-stack development of web applications, SaaS platforms and APIs (Next.js, TypeScript, Supabase, PostgreSQL) and authorized application and API security testing based on OWASP. Also publishes open-source security tools. It is not an agency and has no employees. Spanish and English. Contact: ${SITE.email}.

Everything on the site states its real status (in production, published, in development, experimental, private) and the evidence behind it. No invented clients, metrics or certifications. Security services are not certified penetration tests or compliance audits.

## Cybersecurity services
${list(SERVICES.filter((s) => s.track === "security"), servicePath, (s) => s.short, "en")}

## Software engineering services
${list(SERVICES.filter((s) => s.track === "engineering"), servicePath, (s) => s.short, "en")}

## Open-source tools (source of truth: GitHub)
${TOOLS.map((x) => `- [${x.name.en}](${loc(toolPath(x, "en"))}): ${x.summary.en} Status: ${x.status}. Repository: ${repoUrl(x)}. No release or LICENSE file yet.`).join("\n")}

## Projects
${list(WORK, projectPath, (w) => w.summary, "en")}

## Research
${list(ARTICLES, articlePath, (a) => a.description, "en")}

## About
- [About ${SITE.person}](${loc(ROUTES.about.en)})
- [Labs](${loc(ROUTES.labs.en)})
- [Contact](${loc(ROUTES.contact.en)})
- Spanish version: ${loc(ROUTES.home.es)}
`,
  );
}
// ---------- RSS feeds (one per language) for the articles ----------
{
  const { AUTHOR } = await import("./src/content/articles.mjs");
  const x = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const rfc = (d) => new Date(`${d}T12:00:00Z`).toUTCString();
  for (const lang of ["es", "en"]) {
    const items = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));
    const self = `${SITE.origin}${ROUTES.research[lang]}feed.xml`;
    await write(
      `${ROUTES.research[lang]}feed.xml`,
      `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${x(lang === "es" ? "CodeGurex — Artículos de desarrollo y ciberseguridad" : "CodeGurex — Development and cybersecurity articles")}</title>
<link>${SITE.origin}${ROUTES.research[lang]}</link>
<atom:link href="${self}" rel="self" type="application/rss+xml"/>
<description>${x(lang === "es" ? "Guías prácticas de Next.js, Supabase, APIs y ciberseguridad, con código probado." : "Practical guides on Next.js, Supabase, APIs and cybersecurity, with tested code.")}</description>
<language>${lang}</language>
<lastBuildDate>${rfc(items[0]?.updated || items[0]?.published || new Date().toISOString().slice(0, 10))}</lastBuildDate>
${items
  .map(
    (a) => `<item>
<title>${x(a.h1[lang])}</title>
<link>${loc(articlePath(a, lang))}</link>
<guid isPermaLink="true">${loc(articlePath(a, lang))}</guid>
<pubDate>${rfc(a.published)}</pubDate>
<category>${x(a.topic[lang])}</category>
<dc:creator>${x(AUTHOR.name)}</dc:creator>
<description>${x(a.description[lang])}</description>
</item>`,
  )
  .join("\n")}
</channel>
</rss>
`,
    );
  }
}
// IndexNow key file (public by design) so search engines can verify submissions.
{
  const { INDEXNOW_KEY } = await import("./scripts/indexnow.mjs");
  await write(`${INDEXNOW_KEY}.txt`, INDEXNOW_KEY);
}
await write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE.origin}/sitemap.xml\n`);

// ---------- Manifest, headers, brand mark ----------
await write(
  "site.webmanifest",
  JSON.stringify(
    {
      name: "CodeGurex",
      short_name: "CodeGurex",
      description: "Cybersecurity. Engineering. Open Source.",
      start_url: "/",
      display: "standalone",
      background_color: "#FFFFFF",
      theme_color: "#FFFFFF",
      icons: [
        { src: "/favicon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/assets/mark.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      ],
    },
    null,
    2,
  ),
);
await write("assets/mark.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="${BRAND_BLUE}"/><path fill="#FFFFFF" transform="translate(14 14) scale(.72)" d="${MARK_PATH}"/></svg>\n`);
// Applied by Cloudflare Pages-compatible edges; GitHub Pages ignores it (the CSP is also sent as <meta>).
await write(
  "_headers",
  `/*
  Content-Security-Policy: ${CSP}; frame-ancestors 'none'
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin-allow-popups

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=31536000, immutable

/assets/*.css
  Cache-Control: public, max-age=604800

/assets/*.js
  Cache-Control: public, max-age=604800
`,
);

// ---------- Static assets ----------
await cp(join(root, "src/assets"), join(dist, "assets"), { recursive: true });
// Minify CSS (comments and whitespace only; safe for this hand-written stylesheet).
{
  const cssPath = join(dist, "assets/site.css");
  const css = await readFile(cssPath, "utf8");
  const min = css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
  await writeFile(cssPath, min);
}
for (const file of ["favicon.ico", "favicon-512.png", "CNAME", ".nojekyll"]) {
  await copyFile(join(root, file), join(dist, file));
}

console.log(`Build completed: ${pages.length * LANGS.length} pages, ${redirects.length} redirects → dist/`);
