// Internal link checker. Works offline against the built site.
//
//   bundle exec jekyll build && npm run links:internal
//
// Reads every HTML file in _site/, collects root-relative href/src values
// ("/blog/...", "/img/..."), and reports the ones that neither resolve to a
// file the way the host would serve it (path, path.html, path/index.html)
// nor match a rule in _redirects. Exits 1 if any are broken.

import { existsSync, statSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const SITE = "_site";

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (path.endsWith(".html")) yield path;
  }
}

const isFile = (path) => existsSync(path) && statSync(path).isFile();

const redirects = new Set(
  (await readFile("_redirects", "utf8"))
    .split("\n")
    .filter((line) => line.trim() && !line.startsWith("#"))
    .map((line) => line.trim().split(/\s+/)[0]),
);

function resolves(urlPath) {
  const path = decodeURIComponent(urlPath);
  if (redirects.has(path)) return true;
  const base = join(SITE, path);
  return isFile(base) || isFile(`${base}.html`) || isFile(join(base, "index.html"));
}

if (!existsSync(SITE)) {
  console.error(`${SITE}/ not found. Run "bundle exec jekyll build" first.`);
  process.exit(2);
}

const broken = new Map(); // target -> Set of pages
let checked = 0;

for await (const file of walk(SITE)) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(/\s(?:href|src)=["'](\/[^"'#?]*)/g)) {
    const target = match[1];
    if (target.startsWith("//")) continue; // protocol-relative, i.e. external
    checked++;
    if (resolves(target)) continue;
    if (!broken.has(target)) broken.set(target, new Set());
    broken.get(target).add(relative(SITE, file));
  }
}

console.log(`Checked ${checked} internal links; ${broken.size} broken target(s).`);
for (const [target, pages] of [...broken].sort()) {
  console.log(`\n  ${target}`);
  for (const page of [...pages].sort().slice(0, 5)) console.log(`      ${page}`);
  if (pages.size > 5) console.log(`      … and ${pages.size - 5} more`);
}

process.exit(broken.size ? 1 : 0);
