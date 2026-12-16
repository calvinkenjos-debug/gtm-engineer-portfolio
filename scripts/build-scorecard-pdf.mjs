// Builds public/downloads/gtm-engineer-interview-scorecard.pdf from the same
// content the page uses (src/content/products.ts), so the two never drift.
//
//   node scripts/build-scorecard-pdf.mjs
//
// Needs Node 23.6+ (imports the .ts content directly) and agent-browser on PATH
// to print the page. Rerun it whenever the scorecard copy changes.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { scorecard, scorecardPdf, scorecardScoring } from "../src/content/products.ts";
import { siteConfig } from "../src/lib/site-config.ts";

const root = resolve(import.meta.dirname, "..");
const font = (file) =>
  readFileSync(join(root, "node_modules/geist/dist/fonts/geist-sans", file)).toString("base64");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const host = new URL(siteConfig.siteUrl).host;

const row = (r, i) => `${i === 4 ? `
  <p class="running">GTM engineer interview scorecard, continued</p>` : ""}
  <section class="row${i === 4 ? " first" : ""}">
    <div class="num">${i + 1}</div>
    <div class="body">
      <h2>${esc(r.ask)}</h2>
      <div class="pair">
        <p><b class="strong">Strong</b> ${esc(r.strong)}</p>
        <p><b>Weak</b> ${esc(r.weak)}</p>
      </div>
      <div class="notes" aria-hidden="true"><i></i><i></i></div>
    </div>
    <div class="score">
      <span>1</span><span>2</span><span>3</span>
    </div>
  </section>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>GTM engineer interview scorecard</title>
<style>
@font-face { font-family: Geist; font-weight: 400; src: url(data:font/woff2;base64,${font("Geist-Regular.woff2")}) format("woff2"); }
@font-face { font-family: Geist; font-weight: 500; src: url(data:font/woff2;base64,${font("Geist-Medium.woff2")}) format("woff2"); }
@page { size: Letter; margin: 0.55in 0.6in 0.6in; }
* { box-sizing: border-box; margin: 0; }
:root { --ink: #14151a; --ink2: #5b5e66; --faint: #686b73; --line: #e3e3e0; --line2: #cdcdc8; --accent: #12805c; }
body { font-family: Geist, sans-serif; color: var(--ink); font-size: 9.6pt; line-height: 1.42; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
header { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 10pt; border-bottom: 1.2pt solid var(--ink); }
h1 { font-size: 17pt; font-weight: 500; letter-spacing: -0.02em; }
.src { color: var(--ink2); font-size: 8.4pt; text-align: right; }
.fields { display: grid; grid-template-columns: 1.4fr 1.4fr 1fr; gap: 0 18pt; margin-top: 12pt; }
.field { border-bottom: 0.8pt solid var(--line2); padding: 12pt 0 3pt; color: var(--faint); font-size: 8.4pt; }
.scale { margin-top: 10pt; color: var(--ink2); }
.row { display: grid; grid-template-columns: 14pt 1fr 84pt; gap: 0 10pt; padding: 11pt 0 10pt; border-bottom: 0.8pt solid var(--line); break-inside: avoid; }
.running { break-before: page; color: var(--faint); font-size: 8.4pt; padding-bottom: 6pt; border-bottom: 1.2pt solid var(--ink); }
.num { font-size: 11pt; font-weight: 500; color: var(--faint); font-variant-numeric: tabular-nums; }
h2 { font-size: 11.2pt; font-weight: 500; line-height: 1.3; letter-spacing: -0.01em; max-width: 46ch; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 0 14pt; margin-top: 6pt; }
.pair p { color: var(--ink2); }
.pair b { font-weight: 500; color: var(--ink); }
.pair b.strong { color: var(--accent); }
.notes { margin-top: 4pt; }
.notes i { display: block; height: 15pt; border-bottom: 0.8pt solid var(--line); }
.score { display: flex; gap: 4pt; align-self: start; justify-content: flex-end; }
.score span { width: 24pt; height: 24pt; border: 0.8pt solid var(--line2); border-radius: 5pt; display: grid; place-items: center; color: var(--faint); font-size: 9pt; font-variant-numeric: tabular-nums; }
.close { display: grid; grid-template-columns: 1fr 120pt; gap: 0 18pt; margin-top: 14pt; break-inside: avoid; }
.close h3 { font-size: 10pt; font-weight: 500; margin-top: 8pt; }
.close h3:first-child { margin-top: 0; }
.close p { color: var(--ink2); margin-top: 2pt; }
.total { border: 1.2pt solid var(--ink); border-radius: 8pt; padding: 10pt 12pt; align-self: start; }
.total p { color: var(--ink2); font-size: 8.4pt; }
.total div { font-size: 20pt; font-weight: 500; margin-top: 12pt; color: var(--faint); letter-spacing: -0.02em; text-align: right; }
.verdict { display: flex; gap: 14pt; margin-top: 12pt; color: var(--ink2); }
.verdict span::before { content: ""; display: inline-block; width: 8pt; height: 8pt; border: 0.8pt solid var(--line2); border-radius: 2pt; margin-right: 5pt; vertical-align: -1pt; }
footer { margin-top: 14pt; padding-top: 8pt; border-top: 0.8pt solid var(--line); color: var(--faint); font-size: 8pt; }
footer span { display: block; }
</style></head>
<body>
<header>
  <h1>GTM engineer interview scorecard</h1>
  <p class="src">From &ldquo;Before you hire a GTM engineer&rdquo;<br>${esc(siteConfig.name)}, ${esc(host)}</p>
</header>
<div class="fields">
  <div class="field">Candidate</div><div class="field">Interviewer</div><div class="field">Date</div>
</div>
<p class="scale">${esc(scorecardScoring.scale)} Mark one box per row.</p>
${scorecard.map(row).join("")}
<div class="close">
  <div>
    <h3>Reading the score</h3>
    <p>${esc(scorecardScoring.rule)}</p>
    <h3>Leave the tool list out</h3>
    <p>${esc(scorecardScoring.tools)}</p>
    <div class="verdict"><span>Hire</span><span>Second interview</span><span>No</span></div>
  </div>
  <div class="total"><p>Total, to compare candidates</p><div>/ ${scorecard.length * 3}</div></div>
</div>
<footer><span>Questions written from the builder&rsquo;s side by ${esc(siteConfig.name)}.</span><span>${esc(host)}/digital-products/before-you-hire-a-gtm-engineer</span></footer>
</body></html>`;

const work = mkdtempSync(join(tmpdir(), "scorecard-"));
const htmlPath = join(work, "scorecard.html");
writeFileSync(htmlPath, html);

const out = join(root, "public", scorecardPdf);
mkdirSync(resolve(out, ".."), { recursive: true });
execFileSync("agent-browser", ["open", `file://${htmlPath}`], { stdio: "inherit" });
execFileSync("agent-browser", ["pdf", out], { stdio: "inherit" });
console.log(`Wrote ${out}\nHTML kept at ${htmlPath} for a visual check.`);
