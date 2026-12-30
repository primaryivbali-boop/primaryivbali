// Draws the three drip bags as original artwork and saves them as transparent WebP sources.
// Run: node art/bags.mjs  (needs Playwright; then python3 art/webp.py)
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
const { chromium } = createRequire("/")("playwright");

const BAGS = [
  { file: "infus-bali-belly", name: "Bali Belly", light: "#b9f1f3", mid: "#3fcbd6", deep: "#0a8fa3", ink: "#07677a" },
  { file: "infus-immune-booster", name: "Immune Booster", light: "#ffe9a8", mid: "#ffbf2e", deep: "#e08600", ink: "#9a5a00" },
  { file: "infus-hangover", name: "Hangover", light: "#ffd0d6", mid: "#ff7f93", deep: "#d93a5c", ink: "#a82443" },
];
const font = (f) => `data:font/woff2;base64,${readFileSync(new URL(`../fonts/${f}.woff2`, import.meta.url)).toString("base64")}`;

const BODY = "M118 40 C190 26 410 26 482 40 C512 46 524 66 520 96 C514 150 500 196 500 260 C500 400 516 500 524 600 C528 628 552 640 548 664 C544 690 512 700 470 700 C400 712 200 712 130 700 C88 700 56 690 52 664 C48 640 72 628 76 600 C84 500 100 400 100 260 C100 196 86 150 80 96 C76 66 88 46 118 40 Z";
const HOLE = "M250 74 C270 58 330 58 350 74 C366 88 352 106 330 108 C312 110 288 110 270 108 C248 106 234 88 250 74 Z";

// A port under the bag: collar, tube and tip
const port = (x, len, tip) => `
  <g>
    <rect x="${x - 27}" y="694" width="54" height="30" rx="7" fill="url(#plastic)" stroke="#8fb6c0" stroke-width="2"/>
    <rect x="${x - 18}" y="720" width="36" height="${len}" rx="8" fill="url(#plastic)" stroke="#8fb6c0" stroke-width="2"/>
    <rect x="${x - 23}" y="${720 + len - 6}" width="46" height="34" rx="7" fill="${tip}" stroke="#6f949d" stroke-width="2"/>
    ${[0, 1, 2].map((i) => `<rect x="${x - 23}" y="${720 + len + 2 + i * 8}" width="46" height="2.5" fill="#fff" opacity=".45"/>`).join("")}
    <rect x="${x - 11}" y="${720 + len + 26}" width="22" height="30" rx="6" fill="url(#plastic)" stroke="#8fb6c0" stroke-width="2"/>
    <rect x="${x - 12}" y="724" width="7" height="${len - 12}" rx="3.5" fill="#fff" opacity=".85"/>
  </g>`;

const svg = (b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 900" width="1200" height="1800">
<style>
@font-face{font-family:GS;src:url(${font("general-sans-600")})}
@font-face{font-family:SA;src:url(${font("satoshi-500")})}
</style>
<defs>
  <clipPath id="bag"><path d="${BODY}"/></clipPath>
  <linearGradient id="liq" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="${b.deep}"/><stop offset=".13" stop-color="${b.mid}"/><stop offset=".45" stop-color="${b.light}"/>
    <stop offset=".62" stop-color="${b.mid}" stop-opacity=".92"/><stop offset=".9" stop-color="${b.mid}"/><stop offset="1" stop-color="${b.deep}"/>
  </linearGradient>
  <linearGradient id="depth" x1="0" x2="0" y1="0" y2="1">
    <stop offset=".55" stop-color="${b.deep}" stop-opacity="0"/><stop offset="1" stop-color="${b.deep}" stop-opacity=".55"/>
  </linearGradient>
  <linearGradient id="skin" x1="0" x2="1">
    <stop offset="0" stop-color="#cfe9ee" stop-opacity=".95"/><stop offset=".2" stop-color="#fff" stop-opacity=".7"/>
    <stop offset=".8" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#cfe9ee" stop-opacity=".95"/>
  </linearGradient>
  <linearGradient id="plastic" x1="0" x2="1">
    <stop offset="0" stop-color="#9cc3cc"/><stop offset=".3" stop-color="#f4fdff"/><stop offset=".7" stop-color="#d4eef2"/><stop offset="1" stop-color="#85adb7"/>
  </linearGradient>
  <filter id="b4" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="b12" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>
</defs>
${port(212, 92, "url(#plastic)")}${port(300, 64, "#24404a")}${port(388, 78, "#24404a")}
<path d="${BODY} ${HOLE}" fill="url(#skin)" fill-rule="evenodd"/>
<g clip-path="url(#bag)">
  <path d="M40 200 Q170 188 300 200 T560 198 V760 H40 Z" fill="url(#liq)"/>
  <path d="M40 200 Q170 188 300 200 T560 198 V760 H40 Z" fill="url(#depth)"/>
  <path d="M40 200 Q170 188 300 200 T560 198" fill="none" stroke="#fff" stroke-width="7" opacity=".85"/>
  <path d="M40 209 Q170 197 300 209 T560 207" fill="none" stroke="${b.deep}" stroke-width="3" opacity=".55"/>
  <path d="M124 120 C112 260 128 420 108 640" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" opacity=".7" filter="url(#b12)"/>
  <path d="M112 236 C114 340 122 420 108 560" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".95"/>
  <path d="M482 230 C478 360 500 480 500 630" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".55" filter="url(#b4)"/>
  <path d="M150 672 C240 686 360 686 450 672" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".55" filter="url(#b4)"/>
  <path d="M130 70 C240 56 360 56 470 70" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".9"/>
  ${[[150, 232, 7], [172, 222, 4], [444, 228, 9], [462, 250, 4], [426, 214, 3], [140, 610, 5], [470, 590, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="1.6"/>`).join("")}
</g>
<path d="${BODY}" fill="none" stroke="${b.deep}" stroke-opacity=".55" stroke-width="3"/>
<path d="${BODY}" fill="none" stroke="#fff" stroke-width="5" opacity=".75" transform="translate(9 7) scale(.97 .981)"/>
<path d="${HOLE}" fill="none" stroke="${b.deep}" stroke-opacity=".5" stroke-width="3"/>
<g stroke="${b.ink}" stroke-width="2" opacity=".55">${Array.from({ length: 6 }, (_, i) => `<path d="M448 ${262 + i * 22}h${i % 2 ? 12 : 22}"/>`).join("")}</g>
<g>
  <rect x="146" y="290" width="308" height="250" rx="22" fill="#fff" fill-opacity=".96"/>
  <g font-family="GS" font-size="40" letter-spacing="3" fill="#0a4a6b">
    <text x="221" y="364" text-anchor="middle">PR</text>
    <path d="M261 335v18" stroke="#0a4a6b" stroke-width="5"/>
    <path d="M261 349c0 0-8 10-8 15.500a8 8 0 0 0 16 0c0-5.500-8-15.500-8-15.500Z" fill="#2ba7bf"/>
    <text x="339" y="364" text-anchor="middle">MARY</text>
  </g>
  <text x="300" y="396" text-anchor="middle" font-family="SA" font-size="17" letter-spacing="7" fill="#0b6a94">IV BALI</text>
  <rect x="196" y="418" width="208" height="2" fill="#d5e6ec"/>
  <text x="300" y="${b.name.length > 10 ? 466 : 470}" text-anchor="middle" font-family="GS" font-size="${b.name.length > 10 ? 31 : 38}" fill="${b.ink}">${b.name}</text>
  <text x="300" y="508" text-anchor="middle" font-family="SA" font-size="19" fill="#4f6577">IV infusion</text>
</g>
</svg>`;

mkdirSync(new URL("./out/", import.meta.url), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 1800 }, deviceScaleFactor: 1.25 });
for (const b of BAGS) {
  await page.setContent(`<body style="margin:0">${svg(b)}</body>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: new URL(`./out/${b.file}.png`, import.meta.url).pathname, omitBackground: true });
}
await browser.close();
