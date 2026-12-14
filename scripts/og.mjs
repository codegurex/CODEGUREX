// Renders the Open Graph images (1200×630) with the site's own fonts and mark.
// Usage: node scripts/og.mjs   (requires Playwright; output is committed in src/assets)
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { MARK_PATH } from "../src/templates/base.mjs";

// CommonJS require honours NODE_PATH, so a globally installed Playwright also works.
const { chromium } = createRequire(import.meta.url)("playwright");

const font = (f) => readFile(fileURLToPath(new URL(`../src/assets/fonts/${f}`, import.meta.url))).then((b) => b.toString("base64"));
const [archivo, mono] = await Promise.all([font("archivo.woff2"), font("jetbrains-mono.woff2")]);

const copy = {
  es: [["Desarrollo full-stack", "y ciberseguridad"], "Aplicaciones web · SaaS · APIs · OWASP"],
  en: [["Full-stack development", "and cybersecurity"], "Web apps · SaaS · APIs · OWASP"],
};

// Same tokens as site.css: white, ink #0D1117, muted #59636E and the logo blue #2350F5.
const html = (lang) => `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${archivo}) format("woff2");font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format("woff2");font-weight:100 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#FFFFFF;color:#0D1117;font-family:A;position:relative;overflow:hidden;border-top:10px solid #2350F5}
.frame{position:absolute;inset:48px 64px 52px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;justify-content:space-between;align-items:center;font-family:M;font-size:17px;letter-spacing:.04em;color:#59636E}
.brand{display:flex;align-items:center;gap:14px;font-family:A;letter-spacing:-.02em;font-weight:700;font-stretch:112%;font-size:30px;color:#0D1117}
.role{font-family:M;font-size:20px;letter-spacing:.04em;text-transform:uppercase;color:#2350F5;margin-bottom:22px}
h1{font-size:92px;font-weight:650;letter-spacing:-.045em;line-height:1}
h1 span{display:block}
h1 span+span{color:#59636E}
h1 i{color:#2350F5;font-style:normal}
.foot{font-family:M;font-size:17px;letter-spacing:.04em;text-transform:uppercase;color:#59636E;display:flex;justify-content:space-between;border-top:1px solid #D1D9E0;padding-top:20px}
.foot b{color:#0D1117;font-weight:500}
</style></head><body><div class="frame">
<div class="top"><div class="brand"><svg width="36" height="36" viewBox="0 0 100 100"><path fill="#2350F5" d="${MARK_PATH}"/></svg>CodeGurex</div><span>codegurex.com</span></div>
<div><p class="role">Full-Stack Developer &amp; Cybersecurity</p><h1><span>${copy[lang][0][0]}</span><span>${copy[lang][0][1]}<i>.</i></span></h1></div>
<div class="foot"><b>José Alejandro Gutiérrez</b><span>${copy[lang][1]}</span></div>
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const lang of ["es", "en"]) {
  await page.setContent(html(lang));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL(`../src/assets/og-${lang}.png`, import.meta.url)) });
}
await browser.close();
console.log("OG images written to src/assets/");
