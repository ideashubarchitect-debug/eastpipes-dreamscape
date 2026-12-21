/**
 * Reads all editable content of one WordPress page from the uncached
 * /eastpipes/v1/page endpoint (texts, Arabic twins, image URLs, list items).
 *
 * Called on the server during page rendering (so the HTML already contains the
 * CMS content) and from the browser on client-side navigation.
 */
import { createServerFn } from "@tanstack/react-start";
import { wpFetch } from "@/lib/wordpress/client";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
export type PageFields = Record<string, JsonValue>;

// Short server-side cache so a burst of visitors doesn't hammer WordPress.
// Admin edits appear within a minute; failures are retried after 10 seconds.
const OK_TTL_MS = 60_000;
const FAIL_TTL_MS = 10_000;
const cache = new Map<string, { at: number; ttl: number; value: PageFields | null }>();

export async function loadPageFields(slug: string, fresh = false): Promise<PageFields | null> {
  if (!slug) return null;
  const hit = cache.get(slug);
  if (!fresh && hit && Date.now() - hit.at < hit.ttl) return hit.value;
  const d = await wpFetch<PageFields>("/eastpipes/v1/page", { slug });
  const value = d && typeof d === "object" && !Array.isArray(d) ? d : null;
  cache.set(slug, { at: Date.now(), ttl: value ? OK_TTL_MS : FAIL_TTL_MS, value });
  return value;
}

export const getPageFields = createServerFn({ method: "GET" })
  .validator((slug: unknown) => String(slug ?? ""))
  .handler(async ({ data: slug }): Promise<PageFields | null> => loadPageFields(slug));

/** CMS string for `key` (trimmed), or "" when missing/empty. */
export function cmsText(fields: PageFields | null | undefined, key: string): string {
  const v = fields?.[key];
  return typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "";
}

/** CMS list items for `key` (one object per numbered box, empty boxes included). */
export function cmsRows(
  fields: PageFields | null | undefined,
  key: string,
): Record<string, JsonValue>[] {
  const v = fields?.[key];
  return Array.isArray(v)
    ? (v.filter((r) => r && typeof r === "object" && !Array.isArray(r)) as Record<string, JsonValue>[])
    : [];
}

/** Reads a string sub-field of a list item. */
export function rowText(row: Record<string, JsonValue> | undefined, key: string): string {
  const v = row?.[key];
  return typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "";
}
