import * as esbuild from "esbuild";
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL("..", import.meta.url));
const out = web + "preview/dist/";
rmSync(out, { recursive: true, force: true });
await esbuild.build({
  absWorkingDir: web, entryPoints: ["preview/entry.jsx"], bundle: true, minify: true, format: "iife",
  outfile: "preview/dist/app.js", jsx: "automatic", loader: { ".woff2": "file" }, assetNames: "fonts/[name]",
  alias: { "next/link": "./preview/link.jsx", "@": "." },
  define: { "process.env.ASSET_BASE": '""', "process.env.NODE_ENV": '"production"' },
});
cpSync(web + "public/images", out + "images", { recursive: true });
const css = readFileSync(out + "app.css", "utf8");
const js = readFileSync(out + "app.js", "utf8").replace(/<\/script/gi, "<\\/script");
rmSync(out + "app.css"); rmSync(out + "app.js");
writeFileSync(out + "index.html", `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Pratinjau website Primary IV Bali</title><meta name="claude:search" content="Preview of the new Primary IV Bali website before it goes live. Ocean-blue design with Primary IV Bali drip bag pictures, a price currency switcher and one-tap WhatsApp booking."><meta name="viewport" content="width=device-width, initial-scale=1"><style>:root{color-scheme:light}${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
