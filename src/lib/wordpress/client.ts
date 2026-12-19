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
 * Requests use the `?rest_route=` form rather than `/wp-json/...` so they work
 * even before pretty permalinks are enabled on a fresh WordPress install.
 *
 * Published content is public and needs no auth. When WP_URL is unset, every
 * call returns null so callers fall back to the site's built-in content.
 */

const REQUEST_TIMEOUT_MS = 6000;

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

/** Builds `${base}/?rest_route=/wp/v2/...&k=v` (rest_route path kept raw). */
function buildUrl(base: string, route: string, params: WpParams): string {
  const parts = [`rest_route=${route}`];
  for (const [k, v] of Object.entries(params)) {
    parts.push(`${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`);
  }
  return `${base}/?${parts.join("&")}`;
}

/**
 * GETs a WordPress REST route and returns parsed JSON, or null on any failure
 * (unconfigured, network error, timeout, non-2xx).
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

  try {
    const res = await fetch(buildUrl(base, route, params), {
      headers: {
        Accept: "application/json",
        "User-Agent": "EastPipesSite/1.0",
        ...(opts.auth ? authHeader(user, appPassword) : {}),
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
