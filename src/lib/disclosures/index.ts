/**
 * Official East Pipes disclosures (copies of its Saudi Exchange / Tadawul
 * announcements) for the News pages.
 *
 * Source of truth, in order:
 *   1. Live feed — first page of https://www.eastpipes.com/(ar/)announcements/feed/,
 *      fetched server-side and cached for 15 minutes, so new announcements
 *      appear without a redeploy.
 *   2. Bundled snapshot — src/data/disclosures.<lang>.json, produced by
 *      `npm run sync:disclosures`. Always available, even offline.
 *
 * The two are merged by post id, so the live feed only ever adds/refreshes.
 * Nothing on the News pages is invented: every item links back to its source.
 */
import { createServerFn } from "@tanstack/react-start";
import {
  FEED_URLS,
  mergeDisclosures,
  parseFeed,
  type Disclosure,
  type DisclosureLang,
} from "@/lib/disclosures/parse";
import { extractContracts, type ContractAward } from "@/lib/disclosures/contracts";

export type { ContractAward } from "@/lib/disclosures/contracts";

export type {
  Disclosure,
  DisclosureBlock,
  DisclosureCategory,
  DisclosureLang,
} from "@/lib/disclosures/parse";

/** Lightweight shape for lists (no body blocks). */
export type DisclosureSummary = Omit<Disclosure, "blocks">;

const LIVE_TTL_MS = 15 * 60 * 1000;
const liveCache: Partial<Record<DisclosureLang, { at: number; items: Disclosure[] }>> = {};

async function loadSnapshot(lang: DisclosureLang): Promise<Disclosure[]> {
  // Dynamic import keeps the JSON out of the client bundle.
  const mod =
    lang === "en"
      ? await import("@/data/disclosures.en.json")
      : await import("@/data/disclosures.ar.json");
  return (mod.default as { items: Disclosure[] }).items;
}

async function loadLive(lang: DisclosureLang): Promise<Disclosure[]> {
  const cached = liveCache[lang];
  if (cached && Date.now() - cached.at < LIVE_TTL_MS) return cached.items;
  try {
    const res = await fetch(FEED_URLS[lang], {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; EastPipesSite/1.0)" },
      signal: AbortSignal.timeout(5000),
    });
    const items = res.ok ? parseFeed(await res.text(), lang) : [];
    liveCache[lang] = { at: Date.now(), items };
    return items;
  } catch {
    // Remember the failure briefly so a slow upstream doesn't stall every request.
    liveCache[lang] = { at: Date.now() - LIVE_TTL_MS + 60_000, items: [] };
    return [];
  }
}

async function all(lang: DisclosureLang): Promise<Disclosure[]> {
  const [snapshot, live] = await Promise.all([loadSnapshot(lang), loadLive(lang)]);
  return mergeDisclosures(snapshot, live);
}

function summarize({ blocks: _blocks, ...rest }: Disclosure): DisclosureSummary {
  return rest;
}

export const listDisclosures = createServerFn({ method: "GET" }).handler(
  async (): Promise<Record<DisclosureLang, DisclosureSummary[]>> => {
    const [en, ar] = await Promise.all([all("en"), all("ar")]);
    return { en: en.map(summarize), ar: ar.map(summarize) };
  },
);

export const getDisclosure = createServerFn({ method: "GET" })
  .validator((slug: unknown) => String(slug ?? ""))
  .handler(async ({ data: slug }) => {
    const lang: DisclosureLang = slug.startsWith("ar-") ? "ar" : "en";
    const items = await all(lang);
    const index = items.findIndex((d) => d.slug === slug);
    if (index === -1) return null;
    const item = items[index];
    const related = items
      .filter((d) => d.id !== item.id)
      .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
      .slice(0, 3)
      .map(summarize);
    return { item, related };
  });

/** Contract awards parsed from the official "Contract Sign Off" disclosures. */
export const listContracts = createServerFn({ method: "GET" }).handler(
  async (): Promise<Record<DisclosureLang, ContractAward[]>> => {
    const [en, ar] = await Promise.all([all("en"), all("ar")]);
    return { en: extractContracts(en), ar: extractContracts(ar) };
  },
);
