// Flattens the site scene into self-contained animated SVG banners for the GitHub profile README.
// Usage: node scripts/build-banners.mjs <output folder>
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { W, defs, sky, cloudsFar, cloudsNear, land, tree, boxes, person, grass, motionCss, paletteCss } from "../lib/scene.mjs";

const out = process.argv[2];
if (!out) throw new Error("Pass an output folder");
mkdirSync(out, { recursive: true });

const top = 130, height = 730;
const drift = `.drift{animation:drift 60s ease-in-out infinite alternate}.drift.near{animation-duration:38s}@keyframes drift{from{transform:translateX(-26px)}to{transform:translateX(26px)}}`;
const label = "Animated illustration: a person photographs an oil palm with a phone, and four fruit bunches are boxed and graded B1 to B4";

for (const mode of ["day", "night"]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${W} ${height}" width="${W}" height="${height}" role="img" aria-label="${label}" style="${paletteCss(mode)}">
<style>${motionCss}${drift}</style>
${defs()}${sky()}<g class="drift">${cloudsFar()}</g><g class="drift near">${cloudsNear()}</g>${land()}${tree()}${boxes()}${person()}${grass()}
<g font-family="'Dela Gothic One','Arial Black',Impact,sans-serif" font-weight="900" fill="#fff"><text x="80" y="300" font-size="76">M. Zainal</text><text x="80" y="386" font-size="76">Muttaqin</text></g>
<text x="82" y="440" font-family="'Zen Kaku Gothic New',Verdana,'Segoe UI',sans-serif" font-weight="700" font-size="27" fill="#fff">Computer vision for oil palm fields</text>
</svg>`;
  writeFileSync(join(out, `banner-${mode}.svg`), svg);
  console.log(`banner-${mode}.svg`, Math.round(svg.length / 1024), "KB");
}
