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
  es: [["Desarrollo tecnología", "Investigo seguridad", "Construyo herramientas"], "Seguridad de aplicaciones · Ingeniería · Open source"],
  en: [["I build technology", "I research security", "I create tools"], "Application security · Engineering · Open source"],
};

// "Paper & Ink": warm paper, black ink, one vermilion accent (same tokens as site.css).
const html = (lang) => `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${archivo}) format("woff2");font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format("woff2");font-weight:100 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#F5F4F0;color:#111110;font-family:A;position:relative;overflow:hidden}
.frame{position:absolute;inset:52px 64px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;justify-content:space-between;align-items:center;font-family:M;font-size:17px;letter-spacing:.06em;color:#5F5C55;text-transform:uppercase}
.brand{display:flex;align-items:center;gap:14px;font-family:A;letter-spacing:-.02em;text-transform:none;font-weight:700;font-stretch:112%;font-size:30px;color:#111110}
h1{font-size:86px;font-weight:650;letter-spacing:-.055em;line-height:.95}
h1 span{display:block}
h1 i{color:#E3461D;font-style:normal}
.foot{font-family:M;font-size:17px;letter-spacing:.06em;text-transform:uppercase;color:#5F5C55;display:flex;justify-content:space-between;border-top:2px solid #111110;padding-top:20px}
.foot b{color:#111110;font-weight:500}
</style></head><body><div class="frame">
<div class="top"><div class="brand"><svg width="36" height="36" viewBox="0 0 100 100"><path fill="#111110" d="${MARK_PATH}"/></svg>CodeGurex</div><span>codegurex.com</span></div>
<h1>${copy[lang][0].map((l) => `<span>${l}<i>.</i></span>`).join("")}</h1>
<div class="foot"><b>José Gutiérrez</b><span>${copy[lang][1]}</span></div>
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
