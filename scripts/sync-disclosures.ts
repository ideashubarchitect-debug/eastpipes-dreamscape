/**
 * Crawls East Pipes' official disclosures (the copies of its Saudi Exchange
 * announcements published on eastpipes.com) and writes a bundled snapshot to
 * src/data/disclosures.<lang>.json.
 *
 * The site reads this snapshot as its baseline and tops it up with the live
 * feed at runtime, so the News page always has real content even if the live
 * fetch fails.
 *
 * Usage:  npm run sync:disclosures
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  parseFeed,
  mergeDisclosures,
  FEED_URLS,
  type DisclosureLang,
} from "../src/lib/disclosures/parse.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const UA = "Mozilla/5.0 (compatible; EastPipesSiteSync/1.0)";

async function crawl(lang: DisclosureLang) {
  const pages = [];
  for (let page = 1; page <= 50; page++) {
    const res = await fetch(`${FEED_URLS[lang]}?paged=${page}`, {
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(30_000),
    });
    if (res.status === 404) break;
    if (!res.ok) throw new Error(`${lang} page ${page}: HTTP ${res.status}`);
    const items = parseFeed(await res.text(), lang);
    if (!items.length) break;
    pages.push(items);
    await new Promise((r) => setTimeout(r, 400)); // be polite
  }
  return mergeDisclosures(...pages);
}

for (const lang of ["en", "ar"] as const) {
  const items = await crawl(lang);
  const file = resolve(root, `src/data/disclosures.${lang}.json`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    JSON.stringify({ syncedAt: new Date().toISOString(), items }, null, 2) + "\n",
  );
  console.log(`${lang}: ${items.length} disclosures -> ${file}`);
}
