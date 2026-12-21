/** "/our-story/ceo-message" -> "our-story-ceo-message"; "/" -> "home". */
export function pathToSlug(pathname: string): string {
  const p = pathname.replace(/^\/+|\/+$/g, "");
  return p === "" ? "home" : p.replace(/\//g, "-");
}

/** WordPress page holding the global Header / Footer / Social content. */
export const SITE_SETTINGS_SLUG = "site-settings";

export const pageFieldsKey = (slug: string) => ["page-fields", slug] as const;

/** How long CMS content is considered fresh in the browser. */
export const CMS_STALE_MS = 60_000;
