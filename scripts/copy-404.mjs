import { copyFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "dist/index.html");
const destination = resolve(root, "dist/404.html");

if (!existsSync(source)) {
  throw new Error("dist/index.html was not found. Run vite build first.");
}

copyFileSync(source, destination);
console.log("Created dist/404.html for GitHub Pages SPA fallback");
