/**
 * Headless WordPress pages for the site.
 *
 * Fetches WordPress "pages" by slug via the REST API and converts their HTML
 * into a small, safe block model (no raw HTML is ever rendered). This lets
 * editors manage marketing/body copy in WordPress while the React site renders
 * it natively.
 *
 * Resilience: results are cached briefly and every call degrades gracefully —
 * when WordPress is unconfigured or unreachable, server functions return null
 * and the consuming route falls back to its built-in content.
 *
 * NOTE: the News section is intentionally NOT sourced from WordPress — it is
 * driven solely by East Pipes' official Saudi Exchange disclosures
 * (see src/lib/disclosures). WordPress drives editable *pages* only.
 */
import { createServerFn } from "@tanstack/react-start";
import { wpFetch } from "@/lib/wordpress/client";

export type WpLang = "en" | "ar";

/** A safe, render-ready content block (raw HTML is never kept). */
export type WpBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "p"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string; href?: string }
  | { type: "link"; text: string; href: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type WpPage = {
  id: number;
  slug: string;
  lang: WpLang;
  title: string;
  excerpt: string;
  blocks: WpBlock[];
  featuredImage?: string;
  /** ACF "Page Content" hero fields (optional overrides for the route). */
  heroHeading?: string;
  heroSubheading?: string;
  heroImage?: string;
  /** ISO timestamp of the last WordPress edit. */
  modified: string;
};

/** Lightweight shape for listings / sitemaps. */
export type WpPageSummary = { id: number; slug: string; title: string; modified: string };

type WpRawPage = {
  id: number;
  slug: string;
  modified: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  acf?: {
    hero_heading?: string;
    hero_subheading?: string;
    hero_image?: string;
    body?: string;
  };
  _embedded?: { "wp:featuredmedia"?: Array<{ source_url?: string; alt_text?: string }> };
};

/* ----------------------------- HTML -> blocks ----------------------------- */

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

function decodeEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m);
}

/** Strips tags, decodes entities, collapses whitespace. */
function text(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function attr(html: string, name: string): string | undefined {
  const m = html.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, "i"));
  return m ? decodeEntities(m[1]) : undefined;
}

function imageBlock(html: string): WpBlock | null {
  const img = html.match(/<img\b[^>]*>/i)?.[0];
  if (!img) return null;
  const src = attr(img, "src");
  if (!src) return null;
  const href = html.match(/<a\b[^>]*href="([^"]+)"/i)?.[1];
  return { type: "image", src, alt: attr(img, "alt") ?? "", href: href ? decodeEntities(href) : undefined };
}

/** Converts WordPress page HTML into the safe block model. */
export function wpHtmlToBlocks(html: string): WpBlock[] {
  const blocks: WpBlock[] = [];
  const re =
    /<h([23])\b[^>]*>([\s\S]*?)<\/h\1>|<table\b[\s\S]*?<\/table>|<ul\b[^>]*>[\s\S]*?<\/ul>|<ol\b[^>]*>[\s\S]*?<\/ol>|<blockquote\b[^>]*>[\s\S]*?<\/blockquote>|<figure\b[^>]*>[\s\S]*?<\/figure>|<p\b[^>]*>[\s\S]*?<\/p>|<img\b[^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const chunk = m[0];

    if (/^<h[23]/i.test(chunk)) {
      const t = text(chunk);
      if (t) blocks.push({ type: "heading", level: chunk[2] === "3" ? 3 : 2, text: t });
      continue;
    }
    if (/^<table/i.test(chunk)) {
      const head = [...chunk.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((c) => text(c[1]));
      const body = chunk.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i)?.[1] ?? chunk;
      const rows = [...body.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
        .map((r) => [...r[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => text(c[1])))
        .filter((r) => r.length > 0 && r.some(Boolean));
      if (rows.length) blocks.push({ type: "table", head, rows });
      continue;
    }
    if (/^<(ul|ol)/i.test(chunk)) {
      const ordered = /^<ol/i.test(chunk);
      const items = [...chunk.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
        .map((c) => text(c[1]))
        .filter(Boolean);
      if (items.length) blocks.push({ type: "list", ordered, items });
      continue;
    }
    if (/^<blockquote/i.test(chunk)) {
      const t = text(chunk);
      if (t) blocks.push({ type: "quote", text: t });
      continue;
    }
    if (/^<figure/i.test(chunk)) {
      const img = imageBlock(chunk);
      if (img) blocks.push(img);
      continue;
    }
    if (/^<img/i.test(chunk)) {
      const img = imageBlock(chunk);
      if (img) blocks.push(img);
      continue;
    }
    // Paragraph: may wrap an image or be a lone link.
    const inner = chunk.replace(/^<p\b[^>]*>|<\/p>$/gi, "");
    if (/<img\b/i.test(inner)) {
      const img = imageBlock(inner);
      if (img) blocks.push(img);
      continue;
    }
    const t = text(inner);
    if (!t) continue;
    const onlyLink = inner.trim().match(/^<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>$/i);
    if (onlyLink) blocks.push({ type: "link", text: t, href: decodeEntities(onlyLink[1]) });
    else blocks.push({ type: "p", text: t });
  }
  return blocks;
}

/* ------------------------------ data loading ------------------------------ */

function mapPage(raw: WpRawPage, lang: WpLang): WpPage {
  const acf = raw.acf ?? {};
  // Prefer the ACF body (WYSIWYG) when present; else the page's main content.
  const bodyHtml = acf.body?.trim() ? acf.body : (raw.content?.rendered ?? "");
  return {
    id: raw.id,
    slug: raw.slug,
    lang,
    title: text(raw.title?.rendered ?? ""),
    excerpt: text(raw.excerpt?.rendered ?? ""),
    blocks: wpHtmlToBlocks(bodyHtml),
    featuredImage: raw._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
    heroHeading: acf.hero_heading?.trim() || undefined,
    heroSubheading: acf.hero_subheading?.trim() || undefined,
    heroImage: acf.hero_image?.trim() || undefined,
    modified: raw.modified,
  };
}

const PAGE_TTL_MS = 5 * 60 * 1000;
const pageCache = new Map<string, { at: number; value: WpPage | null }>();

/** One REST lookup of a page by slug. auth:true lets editors preview drafts. */
function fetchRawBySlug(slug: string, extra: Record<string, string> = {}) {
  return wpFetch<WpRawPage[]>("/wp/v2/pages", { slug, _embed: 1, ...extra }, { auth: true });
}

/**
 * Resolves a page in the requested language. For Arabic, tries three sources in
 * order so it works with OR without a translation plugin:
 *   1. ?lang=ar filter     — Polylang / WPML translation of the same slug
 *   2. "<slug>-ar" page     — plain convention, no plugin required
 *   3. the English page     — graceful fallback
 */
async function fetchPage(slug: string, lang: WpLang): Promise<WpPage | null> {
  if (lang === "ar") {
    let arr = await fetchRawBySlug(slug, { lang: "ar" });
    if (!arr || arr.length === 0) arr = await fetchRawBySlug(`${slug}-ar`);
    if (!arr || arr.length === 0) arr = await fetchRawBySlug(slug);
    const raw = arr?.[0];
    return raw ? mapPage(raw, "ar") : null;
  }
  const arr = await fetchRawBySlug(slug);
  const raw = arr?.[0];
  return raw ? mapPage(raw, "en") : null;
}

async function loadPage(slug: string, lang: WpLang): Promise<WpPage | null> {
  if (!slug) return null;
  const key = `${lang}:${slug}`;
  const hit = pageCache.get(key);
  if (hit && Date.now() - hit.at < PAGE_TTL_MS) return hit.value;
  const value = await fetchPage(slug, lang);
  pageCache.set(key, { at: Date.now(), value });
  return value;
}

/** Fetch a single WordPress page by slug (null when missing/unavailable). */
export const getWpPage = createServerFn({ method: "GET" })
  .validator((input: unknown) => {
    const o = (input ?? {}) as { slug?: unknown; lang?: unknown };
    return { slug: String(o.slug ?? ""), lang: (o.lang === "ar" ? "ar" : "en") as WpLang };
  })
  .handler(async ({ data }): Promise<WpPage | null> => loadPage(data.slug, data.lang));

/** List published WordPress pages (for sitemaps / nav); empty when unavailable. */
export const listWpPages = createServerFn({ method: "GET" }).handler(
  async (): Promise<WpPageSummary[]> => {
    const arr = await wpFetch<WpRawPage[]>("/wp/v2/pages", {
      per_page: 100,
      status: "publish",
      orderby: "menu_order",
      order: "asc",
    });
    if (!arr) return [];
    return arr.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: text(p.title?.rendered ?? ""),
      modified: p.modified,
    }));
  },
);
