// Builds the site and copies it to the repository root, which is what Hostinger publishes.
import { execSync } from "node:child_process";
import { cpSync, readdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL(".", import.meta.url));
const root = fileURLToPath(new URL("..", import.meta.url));
const KEEP = new Set([".git", ".gitignore", "web", "README.md", "PANDUAN-WEBSITE.md"]);

execSync("npx next build", { cwd: web, stdio: "inherit" });
for (const f of readdirSync(root)) if (!KEEP.has(f)) rmSync(root + f, { recursive: true, force: true });
cpSync(web + "out/", root, { recursive: true });
