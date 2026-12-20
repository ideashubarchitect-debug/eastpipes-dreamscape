/**
 * Blog — WordPress posts for the site's /blog section.
 *
 * Separate from the News section (which is reserved for official Saudi Exchange
 * disclosures). Posts are ordinary editorial content authored in wp-admin and
 * rendered via the shared safe block model. Graceful: empty/null when WordPress
 * is unavailable.
 */
import { createServerFn } from "@tanstack/react-start";
import { wpFetch } from "@/lib/wordpress/client";
import { wpHtmlToBlocks, type WpBlock } from "@/lib/wordpress/pages";

export type BlogSummary = {
  id: number;
  slug: string;
  title: string;
  date: string; // display, e.g. "12 Jun 2026"
  iso: string; // "2026-06-12"
  excerpt: string;
  image?: string;
};

export type BlogPost = BlogSummary & { blocks: WpBlock[] };

type WpRawPost = {
  id: number;
  slug: string;
  date?: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  _embedded?: { "wp:featuredmedia"?: Array<{ source_url?: string }> };
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#8217;|&#8216;/g, "’")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return "";
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function toSummary(raw: WpRawPost): BlogSummary {
  const iso = (raw.date ?? "").slice(0, 10);
  return {
    id: raw.id,
    slug: raw.slug,
    title: stripHtml(raw.title?.rendered ?? ""),
    iso,
    date: formatDate(iso),
    excerpt: stripHtml(raw.excerpt?.rendered ?? ""),
    image: raw._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
  };
}

export const listPosts = createServerFn({ method: "GET" }).handler(
  async (): Promise<BlogSummary[]> => {
    const arr = await wpFetch<WpRawPost[]>("/wp/v2/posts", { per_page: 24, _embed: 1 });
    return arr ? arr.map(toSummary) : [];
  },
);

export const getPost = createServerFn({ method: "GET" })
  .validator((slug: unknown) => String(slug ?? ""))
  .handler(async ({ data: slug }): Promise<{ post: BlogPost; related: BlogSummary[] } | null> => {
    if (!slug) return null;
    const arr = await wpFetch<WpRawPost[]>("/wp/v2/posts", { slug, _embed: 1 });
    const raw = arr?.[0];
    if (!raw) return null;
    const post: BlogPost = {
      ...toSummary(raw),
      blocks: wpHtmlToBlocks(raw.content?.rendered ?? ""),
    };
    const recent = await wpFetch<WpRawPost[]>("/wp/v2/posts", { per_page: 4, _embed: 1 });
    const related = (recent ?? []).map(toSummary).filter((p) => p.slug !== post.slug).slice(0, 3);
    return { post, related };
  });
