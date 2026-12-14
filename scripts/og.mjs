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
  es: [["Desarrollo tecnología.", "Investigo seguridad.", "Construyo herramientas."], "Práctica técnica independiente · Manta, Ecuador"],
  en: [["I build technology.", "I research security.", "I create tools."], "Independent technology practice · Manta, Ecuador"],
};

const html = (lang) => `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${archivo}) format("woff2");font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format("woff2");font-weight:100 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0B1020;color:#E5E7EB;font-family:A;position:relative;overflow:hidden}
.cols{position:absolute;inset:0;background:linear-gradient(90deg,rgba(46,59,87,.35) 1px,transparent 1px) 0 0/100px 100%}
.frame{position:absolute;inset:48px 56px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;justify-content:space-between;align-items:center;font-family:M;font-size:17px;letter-spacing:.08em;color:#9CA3AF;text-transform:uppercase}
.brand{display:flex;align-items:center;gap:14px;font-family:A;letter-spacing:-.01em;text-transform:none;font-weight:700;font-stretch:118%;font-size:30px;color:#F8FAFC}
h1{font-size:80px;font-weight:750;font-stretch:116%;letter-spacing:-.045em;line-height:1;color:#F8FAFC}
h1 span{display:block}
h1 span:nth-child(2){color:#60A5FA}
.foot{font-family:M;font-size:17px;letter-spacing:.08em;text-transform:uppercase;color:#9CA3AF;display:flex;justify-content:space-between;border-top:1px solid #2E3B57;padding-top:20px}
.foot b{color:#60A5FA;font-weight:500}
</style></head><body><div class="cols"></div><div class="frame">
<div class="top"><div class="brand"><svg width="40" height="40" viewBox="0 0 100 100"><path fill="#60A5FA" d="${MARK_PATH}"/></svg>CodeGurex</div><span>codegurex.com</span></div>
<h1>${copy[lang][0].map((l) => `<span>${l}</span>`).join("")}</h1>
<div class="foot"><b>Cybersecurity. Engineering. Open Source.</b><span>${copy[lang][1]}</span></div>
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
