/**
 * Parser for East Pipes' official disclosures feed.
 *
 * East Pipes republishes every announcement it files on the Saudi Exchange
 * (Tadawul, ticker 1321) on its corporate site, which exposes them as a
 * WordPress RSS feed:
 *   EN: https://www.eastpipes.com/announcements/feed/?paged=N
 *   AR: https://www.eastpipes.com/ar/announcements/feed/?paged=N
 *
 * saudiexchange.sa itself blocks automated requests (Akamai 403), so this feed
 * is the most reliable machine-readable copy of the official disclosures.
 *
 * IMPORTANT: this file must stay dependency-free (no "@/" imports, no DOM) —
 * it is shared by the server runtime AND by `scripts/sync-disclosures.ts`,
 * which runs under plain Node (native TypeScript type-stripping).
 */

export type DisclosureLang = "en" | "ar";

export type DisclosureCategory =
  | "Financial Results"
  | "Contracts"
  | "Dividends"
  | "General Assembly"
  | "Investor Relations"
  | "Corporate";

export type DisclosureBlock =
  | { type: "p"; text: string }
  | { type: "table"; head: string[]; rows: string[][]; foot?: string }
  | { type: "image"; src: string; alt: string; href?: string }
  | { type: "link"; text: string; href: string };

export type Disclosure = {
  /** WordPress post id — stable identifier. */
  id: number;
  /** URL slug used on this site (/news/<slug>). */
  slug: string;
  lang: DisclosureLang;
  title: string;
  /** ISO date (YYYY-MM-DD, Riyadh time). */
  iso: string;
  category: DisclosureCategory;
  excerpt: string;
  blocks: DisclosureBlock[];
  /** Permalink on eastpipes.com (or the Saudi Exchange page when that is the post link). */
  sourceUrl: string;
  /** Saudi Exchange announcement page, when the post links to it. */
  exchangeUrl?: string;
};

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
};

export function decodeEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m);
}

/** Strips tags and collapses whitespace. */
function text(html: string): string {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/br>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .normalize("NFKC") // folds Arabic presentation forms (e.g. "ﺗدﻋو") to standard letters
    .replace(/\s+/g, " ")
    .trim();
}

function tag(xml: string, name: string): string {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  if (!m) return "";
  return m[1]
    .trim()
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "");
}

function attr(html: string, name: string): string | undefined {
  const m = html.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, "i"));
  return m ? decodeEntities(m[1]) : undefined;
}

/** "Mon, 26 Oct 2026 12:22:09 +0000" -> "2026-10-26" in Riyadh time (UTC+3). */
function toIso(pubDate: string): string {
  const d = new Date(pubDate);
  if (Number.isNaN(d.getTime())) return "";
  return new Date(d.getTime() + 3 * 3600 * 1000).toISOString().slice(0, 10);
}

export function categorize(title: string): DisclosureCategory {
  const t = title.toLowerCase();
  if (/dividend|توزيع|أرباح نقدية/.test(t)) return "Dividends";
  if (/financial results|financial statements|النتائج المالية|القوائم المالية/.test(t))
    return "Financial Results";
  // "عقد اجتماع" = "holding a meeting" (earnings calls), not a contract.
  if (/earnings call|conference call|اجتماع عبر الاتصال|مؤتمر/.test(t)) return "Investor Relations";
  if (/contract|award|agreement|عقد|عقود|ترسية|اتفاقي/.test(t)) return "Contracts";
  if (/general assembly|الجمعية العامة/.test(t)) return "General Assembly";
  if (/earnings call|conference call|investor|analyst|مؤتمر|المستثمرين/.test(t))
    return "Investor Relations";
  return "Corporate";
}

const EXCHANGE_RE = /https?:\/\/(?:www\.)?saudiexchange\.sa\/[^"'<\s]+/i;

/** Converts announcement HTML into a small, safe block model (no raw HTML is kept). */
export function htmlToBlocks(html: string): DisclosureBlock[] {
  // Drop the WordPress RSS footer ("The post … appeared first on East Pipes.").
  const cleaned = html.replace(/<p>\s*The post[\s\S]*?appeared first on[\s\S]*?<\/p>/gi, "");
  const blocks: DisclosureBlock[] = [];
  const re = /<table\b[\s\S]*?<\/table>|<p\b[^>]*>[\s\S]*?<\/p>|<img\b[^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(cleaned))) {
    const chunk = m[0];
    if (/^<table/i.test(chunk)) {
      const head = [...chunk.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((c) => text(c[1]));
      const body = chunk.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i)?.[1] ?? chunk;
      const rows = [...body.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
        .map((r) => [...r[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => text(c[1])))
        .filter((r) => r.length > 0 && r.some(Boolean));
      const footHtml = chunk.match(/<tfoot\b[^>]*>([\s\S]*?)<\/tfoot>/i)?.[1];
      if (rows.length)
        blocks.push({ type: "table", head, rows, foot: footHtml ? text(footHtml) : undefined });
    } else if (/^<img/i.test(chunk)) {
      const src = attr(chunk, "src");
      if (src) blocks.push({ type: "image", src, alt: attr(chunk, "alt") ?? "" });
    } else {
      const inner = chunk.replace(/^<p\b[^>]*>|<\/p>$/gi, "");
      const img = inner.match(/<img\b[^>]*>/i)?.[0];
      if (img) {
        const src = attr(img, "src");
        const href = inner.match(/<a\b[^>]*href="([^"]+)"/i)?.[1];
        if (src)
          blocks.push({
            type: "image",
            src,
            alt: attr(img, "alt") ?? "",
            href: href ? decodeEntities(href) : undefined,
          });
        continue;
      }
      const t = text(inner);
      if (!t) continue;
      const onlyLink = inner.trim().match(/^<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>$/i);
      if (onlyLink) blocks.push({ type: "link", text: t, href: decodeEntities(onlyLink[1]) });
      else blocks.push({ type: "p", text: t });
    }
  }
  return blocks;
}

function excerptFrom(blocks: DisclosureBlock[], title: string): string {
  for (const b of blocks) {
    if (b.type === "p" && b.text.length > 20) return clip(b.text);
    if (b.type === "table") {
      // Tadawul tables start with an "Introduction" row — use it when present.
      const intro = b.rows.find((r) => /introduction|مقدمة/i.test(r[0] ?? ""));
      if (intro?.[1]) return clip(intro[1]);
    }
  }
  return title;
}

function clip(s: string): string {
  return s.length > 220 ? `${s.slice(0, 217).trimEnd()}…` : s;
}

/** Stable 31-bit FNV-1a hash (kept positive so it is a safe number id). */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h & 0x7fffffff || 1;
}

function slugFor(link: string, id: number, lang: DisclosureLang): string {
  const m = link.match(/\/announcements\/([^/?#]+)\/?$/);
  if (lang === "en" && m && /^[a-z0-9-]+$/.test(m[1])) return m[1].slice(0, 120);
  return `${lang === "ar" ? "ar-" : ""}disclosure-${id}`;
}

/** Parses one RSS page into disclosures. */
export function parseFeed(xml: string, lang: DisclosureLang): Disclosure[] {
  const out: Disclosure[] = [];
  for (const item of xml.match(/<item>[\s\S]*?<\/item>/g) ?? []) {
    const title = text(tag(item, "title"));
    const link = decodeEntities(tag(item, "link").trim());
    const guid = tag(item, "guid");
    // Some posts carry "?p=<id>" in the guid; others use the permalink — hash it.
    // (Arabic permalinks are truncated and collide, so date + title are mixed in.)
    const id =
      Number(guid.match(/[?&;]p=(\d+)/)?.[1] ?? 0) ||
      hash(`${guid || link}|${tag(item, "pubDate")}|${title}`);
    const content = tag(item, "content:encoded");
    const blocks = htmlToBlocks(content);
    const exchange = (link.match(EXCHANGE_RE) ?? content.match(EXCHANGE_RE))?.[0];
    if (!title || !id) continue;
    out.push({
      id,
      slug: slugFor(link, id, lang),
      lang,
      title,
      iso: toIso(tag(item, "pubDate")),
      category: categorize(title),
      excerpt: excerptFrom(blocks, title),
      blocks,
      sourceUrl: link,
      exchangeUrl: exchange ? decodeEntities(exchange) : undefined,
    });
  }
  return out;
}

/** Merges lists by id (newer copy wins) and sorts newest first. */
export function mergeDisclosures(...lists: Disclosure[][]): Disclosure[] {
  const byId = new Map<number, Disclosure>();
  for (const list of lists) for (const d of list) byId.set(d.id, d);
  const sorted = [...byId.values()].sort((a, b) =>
    a.iso < b.iso ? 1 : a.iso > b.iso ? -1 : b.id - a.id,
  );
  // Guarantee unique slugs. The OLDEST post keeps the plain slug and later
  // duplicates get "-<id>", so existing URLs never change when new posts arrive.
  const seen = new Set<string>();
  const unique = new Map<number, string>();
  for (const d of [...sorted].reverse()) {
    const slug = seen.has(d.slug) ? `${d.slug}-${d.id}` : d.slug;
    seen.add(slug);
    unique.set(d.id, slug);
  }
  return sorted.map((d) => (unique.get(d.id) === d.slug ? d : { ...d, slug: unique.get(d.id)! }));
}

export const FEED_URLS: Record<DisclosureLang, string> = {
  en: "https://www.eastpipes.com/announcements/feed/",
  ar: "https://www.eastpipes.com/ar/announcements/feed/",
};
