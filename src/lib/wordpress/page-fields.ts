/**
 * Generic per-page field reader. Returns ALL ACF fields for a mirrored page
 * from the uncached /eastpipes/v1/page endpoint, so any page's sections can be
 * made editable by (1) registering its field group in the backend and
 * (2) reading the fields here with cmsStr / cmsRows and a fallback.
 */
import { createServerFn } from "@tanstack/react-start";
import { wpFetch } from "@/lib/wordpress/client";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
export type PageFields = Record<string, JsonValue>;

// Short server-side cache so a burst of page views doesn't hammer WordPress;
// admin edits still show up within a minute.
const TTL_MS = 60_000;
const cache = new Map<string, { at: number; value: PageFields | null }>();

export const getPageFields = createServerFn({ method: "GET" })
  .validator((slug: unknown) => String(slug ?? ""))
  .handler(async ({ data: slug }): Promise<PageFields | null> => {
    if (!slug) return null;
    const hit = cache.get(slug);
    if (hit && Date.now() - hit.at < TTL_MS) return hit.value;
    const d = await wpFetch<PageFields>("/eastpipes/v1/page", { slug });
    const value = d ?? null;
    cache.set(slug, { at: Date.now(), value });
    return value;
  });

/** CMS string for `key`, or the fallback when empty/missing. */
export function cmsStr(fields: PageFields | null, key: string, fallback: string): string {
  const v = fields?.[key];
  return typeof v === "string" && v.trim() ? v : fallback;
}

/** CMS repeater rows for `key` (empty array when missing). */
export function cmsRows(fields: PageFields | null, key: string): Record<string, unknown>[] {
  const v = fields?.[key];
  return Array.isArray(v) ? (v as Record<string, unknown>[]) : [];
}

/** Reads a string sub-field from a repeater row. */
export function rowStr(row: Record<string, unknown> | undefined, key: string, fallback = ""): string {
  const v = row?.[key];
  return typeof v === "string" && v.trim() ? v : fallback;
}
