/**
 * Health check for the /cms-status page: is this website build connected to
 * WordPress, and does it receive the edited content? Always reads fresh data
 * (bypasses the one-minute cache) so it reflects WordPress right now.
 */
import { createServerFn } from "@tanstack/react-start";
import { wpBaseUrl, wpFetch } from "@/lib/wordpress/client";
import { loadPageFields, cmsRows, rowText } from "@/lib/wordpress/page-fields";

declare const __EP_BUILD__: { time: string; commit: string };

export type CmsStatus = {
  build: { time: string; commit: string };
  wordpressUrl: string;
  reachable: boolean;
  responseMs: number;
  plugin: {
    rev: string;
    acf_active: boolean;
    schema_pages: number;
    missing_pages: string[];
    images: { total: number; imported: number; failed: number; pending: number };
  } | null;
  samples: { label: string; value: string }[];
  checkedAt: string;
};

export const getCmsStatus = createServerFn({ method: "GET" }).handler(async (): Promise<CmsStatus> => {
  const started = Date.now();
  const plugin = await wpFetch<CmsStatus["plugin"]>("/eastpipes/v1/status");
  const responseMs = Date.now() - started;
  const [home, mission, site] = await Promise.all([
    loadPageFields("home", true),
    loadPageFields("our-story-mission-and-vision", true),
    loadPageFields("site-settings", true),
  ]);
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    build: typeof __EP_BUILD__ === "undefined" ? { time: "unknown", commit: "unknown" } : __EP_BUILD__,
    wordpressUrl: wpBaseUrl(),
    reachable: plugin !== null,
    responseMs,
    plugin,
    samples: [
      { label: "Home → Hero slider → Slide 1 → Title", value: rowText(cmsRows(home, "hero_slides")[0], "slide_title") },
      { label: "Mission & Vision → Vision → Text", value: text(mission?.vision_text) },
      { label: "Site Settings → Header → Button label", value: text(site?.header_cta_label) },
    ],
    checkedAt: new Date().toISOString(),
  };
});
