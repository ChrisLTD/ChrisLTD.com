// External link checker. Needs open network access.
//
//   bundle exec jekyll build && npm run links
//   npm run links -- blog/2017      # only pages whose path contains "blog/2017"
//
// Reads the built site in _site/ and checks every external <a href>,
// <img src> and <iframe src>. Working from rendered HTML rather than the
// Markdown source means URLs are exactly what a reader would click, and
// code samples (<pre>, <code>) are easy to leave out.
//
// Prints links that look dead (404/410, or a domain that no longer
// resolves) and, separately, ones it could not judge (403/429, timeouts,
// refused connections: often bot protection rather than rot). Exits 1 if
// any are dead. For a dead link, look for a snapshot at
// https://web.archive.org/web/<url>.
//
// Internal links are covered by `npm run links:internal` (internal.mjs).

import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const SITE = "_site";
const OWN_HOSTS = new Set(["chrisltd.com", "www.chrisltd.com"]);
const CONCURRENCY = 8;
const TIMEOUT_MS = 15000;
const UA = "Mozilla/5.0 (compatible; link-check)";
const MAX_PAGES_SHOWN = 3;
const filter = process.argv[2];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (path.endsWith(".html")) yield path;
  }
}

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

if (!existsSync(SITE)) {
  console.error(`${SITE}/ not found. Run "bundle exec jekyll build" first.`);
  process.exit(2);
}

const links = new Map(); // url -> Set of pages
for await (const file of walk(SITE)) {
  const page = relative(SITE, file);
  if (filter && !page.includes(filter)) continue;
  const html = (await readFile(file, "utf8")).replace(/<(pre|code|script|style)\b[\s\S]*?<\/\1>/gi, "");
  for (const match of html.matchAll(/<(?:a|img|iframe)\b[^>]*?\s(?:href|src)=(?:"([^"]*)"|'([^']*)')/gi)) {
    const url = decode(match[1] ?? match[2]).trim();
    if (!/^https?:\/\//i.test(url)) continue;
    let host;
    try {
      host = new URL(url).hostname;
    } catch {
      continue; // not a usable URL
    }
    if (OWN_HOSTS.has(host)) continue;
    if (!links.has(url)) links.set(url, new Set());
    links.get(url).add(page);
  }
}

async function request(url, method) {
  const response = await fetch(url, {
    method,
    redirect: "follow",
    headers: { "user-agent": UA },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  await response.body?.cancel();
  return response.status;
}

async function check(url) {
  try {
    let status = await request(url, "HEAD");
    if (status >= 400) status = await request(url, "GET"); // some servers reject HEAD
    if (status === 404 || status === 410) return { verdict: "dead", detail: status };
    if (status >= 400) return { verdict: "unsure", detail: status };
    return { verdict: "ok" };
  } catch (error) {
    const code = error.cause?.code ?? error.name;
    // Only a missing domain is treated as dead. Refused connections and
    // temporary DNS failures (EAI_AGAIN) can be a host having a bad day.
    return { verdict: code === "ENOTFOUND" ? "dead" : "unsure", detail: code };
  }
}

const queue = [...links.keys()];
const results = { dead: [], unsure: [] };
let done = 0;

await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (let url; (url = queue.pop());) {
      const { verdict, detail } = await check(url);
      if (verdict !== "ok") results[verdict].push({ url, detail });
      process.stderr.write(`\r${++done}/${links.size}`);
    }
  }),
);
process.stderr.write("\n");

for (const [verdict, heading] of [
  ["dead", "Dead"],
  ["unsure", "Could not verify"],
]) {
  console.log(`\n${heading}: ${results[verdict].length}`);
  for (const { url, detail } of results[verdict].sort((a, b) => a.url.localeCompare(b.url))) {
    console.log(`  [${detail}] ${url}`);
    // Post pages first: the same link also appears on index and category pages.
    const pages = [...links.get(url)].sort((a, b) => b.split("/").length - a.split("/").length);
    for (const page of pages.slice(0, MAX_PAGES_SHOWN)) console.log(`      ${page}`);
    if (pages.length > MAX_PAGES_SHOWN) console.log(`      … and ${pages.length - MAX_PAGES_SHOWN} more`);
  }
}

process.exit(results.dead.length ? 1 : 0);
