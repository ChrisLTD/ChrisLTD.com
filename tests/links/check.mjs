// External link checker for blog posts.
//
//   npm run links            # check every http(s) link in _posts/
//   npm run links -- 2017    # only posts whose path contains "2017"
//
// Internal links are covered by `npm run links:internal` (internal.mjs).
// Needs open network access. Prints links that look dead (404/410, or a
// domain that no longer resolves) and, separately, ones it could not judge
// (403/429, timeouts, refused connections: often bot protection rather
// than rot). Exits 1 if any are dead.
// For a dead link, look for a snapshot at https://web.archive.org/web/<url>.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const ROOT = "_posts";
const CONCURRENCY = 8;
const TIMEOUT_MS = 15000;
const UA = "Mozilla/5.0 (compatible; link-check)";
const filter = process.argv[2];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (path.endsWith(".md")) yield path;
  }
}

const links = new Map(); // url -> [files]
for await (const file of walk(ROOT)) {
  if (filter && !file.includes(filter)) continue;
  // Front matter and code samples hold URLs that are not links (localhost,
  // example hosts, API endpoints), so drop them before scanning.
  const text = (await readFile(file, "utf8"))
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, "")
    .replace(/^(?: {4}|\t).*$/gm, "")
    .replace(/`[^`\n]+`/g, "");
  for (const match of text.matchAll(/https?:\/\/[^\s)\]"'<>]+/g)) {
    const url = match[0].replace(/[.,;:]+$/, "");
    if (!links.has(url)) links.set(url, []);
    links.get(url).push(file);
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
    for (const file of new Set(links.get(url))) console.log(`      ${file}`);
  }
}

process.exit(results.dead.length ? 1 : 0);
