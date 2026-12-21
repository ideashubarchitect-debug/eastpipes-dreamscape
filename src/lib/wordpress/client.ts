/**
 * Headless WordPress REST client — SERVER ONLY.
 *
 * This module is imported exclusively from server functions (see pages.ts), so
 * the WordPress credentials never reach the browser. It talks to the WordPress
 * REST API of the CMS hosted on Kloudbean.
 *
 * Configuration (env; see .env.example and .dev.vars):
 *   WP_URL           Base URL of the WordPress site, e.g.
 *                    https://wordpress-642200953.kloudbeansite.com
 *   WP_USER          WordPress username (optional — only needed to read drafts
 *                    / private content for preview).
 *   WP_APP_PASSWORD  Application Password for WP_USER (Users → Profile →
 *                    Application Passwords). Optional, see above.
 *
 * Requests use the canonical `/wp-json/...` path. The headless mu-plugin
 * enables pretty permalinks, so this is stable; if a lookup fails we retry with
 * the `?rest_route=` form, which also works before permalinks are flushed.
 *
 * Published content is public and needs no auth. When WP_URL is unset, every
 * call returns null so callers fall back to the site's built-in content.
 */

const REQUEST_TIMEOUT_MS = 5000;

// Live headless CMS on Kloudbean. Used when WP_URL is not set, so the feed
// works without deployment config (WP_URL still takes precedence). Published
// content is public; no credentials are needed to read it.
const DEFAULT_WP_URL = "https://wordpress-642200953.kloudbeansite.com";

type WpConfig = {
  base: string | null;
  user?: string;
  appPassword?: string;
};

function config(): WpConfig {
  const raw = process.env.WP_URL?.trim() || DEFAULT_WP_URL;
  return {
    base: raw.replace(/\/+$/, ""),
    user: process.env.WP_USER?.trim(),
    appPassword: process.env.WP_APP_PASSWORD?.trim(),
  };
}

/** True when a WordPress base URL is configured. */
export function wpConfigured(): boolean {
  return Boolean(config().base);
}

/** Basic-auth header for an Application Password (spaces are stripped). */
function authHeader(user?: string, appPassword?: string): Record<string, string> {
  if (!user || !appPassword) return {};
  const token = btoa(`${user}:${appPassword.replace(/\s+/g, "")}`);
  return { Authorization: `Basic ${token}` };
}

export type WpParams = Record<string, string | number | boolean>;

function queryString(params: WpParams): string {
  const parts: string[] = [];
  for (const [k, v] of Object.entries(params)) {
    parts.push(`${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`);
  }
  return parts.length ? `?${parts.join("&")}` : "";
}

/** Canonical pretty-permalink URL: `${base}/wp-json/wp/v2/...?k=v`. */
function prettyUrl(base: string, route: string, params: WpParams): string {
  return `${base}/wp-json${route}${queryString(params)}`;
}

/** Fallback URL for installs without pretty permalinks: `${base}/?rest_route=...`. */
function restRouteUrl(base: string, route: string, params: WpParams): string {
  const extra = Object.entries(params)
    .map(([k, v]) => `&${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join("");
  return `${base}/?rest_route=${route}${extra}`;
}

/**
 * GETs a WordPress REST route and returns parsed JSON, or null on any failure
 * (unconfigured, network error, timeout, non-2xx). Tries the canonical
 * /wp-json path first, then the ?rest_route= fallback.
 *
 * @param route  REST route path, e.g. "/wp/v2/pages"
 * @param params query parameters, e.g. { slug: "about", _embed: 1 }
 * @param opts   auth: send Application Password credentials (for drafts/preview)
 */
export async function wpFetch<T>(
  route: string,
  params: WpParams = {},
  opts: { auth?: boolean } = {},
): Promise<T | null> {
  const { base, user, appPassword } = config();
  if (!base) return null;

  const headers = {
    Accept: "application/json",
    "User-Agent": "EastPipesSite/1.0",
    ...(opts.auth ? authHeader(user, appPassword) : {}),
  };

  try {
    const res = await fetch(prettyUrl(base, route, params), {
      headers,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (res.ok) return (await res.json()) as T;
    // Only a "not found" means pretty permalinks may be off — then try the
    // ?rest_route= form. Timeouts/outages return immediately so a down CMS
    // can't double the page's waiting time.
    if (res.status !== 404) return null;
  } catch {
    return null;
  }
  try {
    const res = await fetch(restRouteUrl(base, route, params), {
      headers,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

/** The WordPress base URL the site is using (for the status page). */
export function wpBaseUrl(): string {
  return config().base ?? "";
}
