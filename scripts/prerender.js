// Turns the client build into one static HTML file per route.
// Runs after `vite build` and `vite build --ssr`; see the build script.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const serverDir = path.join(root, "dist-ssr");

const HEAD_MARKER = "<!--page-head-->";
const APP_MARKER = "<!--page-app-->";

const serverEntry = pathToFileURL(path.join(serverDir, "entry-server.js")).href;
const { renderHead, renderPage, renderSitemap, routePaths } = await import(serverEntry);

const template = await readFile(path.join(distDir, "index.html"), "utf8");
for (const marker of [HEAD_MARKER, APP_MARKER]) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`);
}

for (const route of routePaths) {
  const html = template
    .replace(HEAD_MARKER, () => renderHead(route))
    .replace(APP_MARKER, () => renderPage(route));
  const file = path.join(distDir, route, "index.html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${route} (${(html.length / 1024).toFixed(1)} kB)`);
}

await writeFile(path.join(distDir, "sitemap.xml"), renderSitemap());
await rm(serverDir, { recursive: true, force: true });
