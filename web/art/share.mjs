// The picture shown when the site is shared in WhatsApp or social media. Run after bags.mjs.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire("/")("playwright");
const b64 = (p, type) => `data:${type};base64,${readFileSync(new URL(p, import.meta.url)).toString("base64")}`;
const bag = (n, h) => `<img src="${b64(`./out/infus-${n}-v2.png`, "image/png")}" style="height:${h}px;margin:0 -14px;filter:drop-shadow(0 24px 30px #0006)">`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>@font-face{font-family:GS;src:url(${b64("../fonts/general-sans-600.woff2", "font/woff2")})}
body{margin:0;width:1200px;height:630px;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(125deg,#06324a,#0b6a94 62%,#139fb4);font-family:GS;color:#fff}
div{padding-left:70px;width:470px}h1{font-size:66px;line-height:1.08;margin:0 0 28px;letter-spacing:-.02em}
p{display:inline-block;background:#25d366;color:#06250f;border-radius:99px;padding:16px 30px;font-size:28px;margin:0}small{display:block;letter-spacing:.18em;font-size:20px;color:#9ff0f5;margin-bottom:22px}
section{display:flex;align-items:center;padding-right:44px}</style>
<div><small>PRIMARY IV BALI</small><h1>IV drips at your villa in Bali</h1><p>Book on WhatsApp</p></div>
<section>${bag("immune-booster", 380)}${bag("bali-belly", 480)}${bag("hangover", 380)}</section>`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: new URL("../public/images/share-infus-v2.jpg", import.meta.url).pathname, quality: 86 });
await browser.close();
