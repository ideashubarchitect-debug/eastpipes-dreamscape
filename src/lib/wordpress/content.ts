/**
 * Global site content (the ACF "Site Settings" panel in WordPress).
 *
 * Reads GET /wp-json/eastpipes/v1/settings (see the eastpipes-headless
 * mu-plugin). Every field is optional — empty strings are returned when a field
 * is unset or WordPress is unreachable, so callers fall back to built-in copy.
 */
import { createServerFn } from "@tanstack/react-start";
import { wpFetch } from "@/lib/wordpress/client";

export type SiteSocial = { label: string; url: string };

export type SiteContent = {
  footerTagline: string;
  hqLine1: string;
  hqLine2: string;
  contactEmail: string;
  companyLegalName: string;
  headerCtaLabel: string;
  headerCtaUrl: string;
  socials: SiteSocial[];
};

export const EMPTY_SITE_CONTENT: SiteContent = {
  footerTagline: "",
  hqLine1: "",
  hqLine2: "",
  contactEmail: "",
  companyLegalName: "",
  headerCtaLabel: "",
  headerCtaUrl: "",
  socials: [],
};

type RawSettings = Partial<{
  footer_tagline: string;
  hq_line1: string;
  hq_line2: string;
  contact_email: string;
  company_legal_name: string;
  header_cta_label: string;
  header_cta_url: string;
  socials: Array<{ label?: string; url?: string }>;
}>;

const TTL_MS = 5 * 60 * 1000;
let cache: { at: number; value: SiteContent } | undefined;

export const getSiteContent = createServerFn({ method: "GET" }).handler(
  async (): Promise<SiteContent> => {
    if (cache && Date.now() - cache.at < TTL_MS) return cache.value;

    const raw = await wpFetch<RawSettings>("/eastpipes/v1/settings");
    const value: SiteContent = raw
      ? {
          footerTagline: raw.footer_tagline ?? "",
          hqLine1: raw.hq_line1 ?? "",
          hqLine2: raw.hq_line2 ?? "",
          contactEmail: raw.contact_email ?? "",
          companyLegalName: raw.company_legal_name ?? "",
          headerCtaLabel: raw.header_cta_label ?? "",
          headerCtaUrl: raw.header_cta_url ?? "",
          socials: Array.isArray(raw.socials)
            ? raw.socials
                .filter((s): s is { label?: string; url: string } => Boolean(s?.url))
                .map((s) => ({ label: s.label ?? "", url: s.url }))
            : [],
        }
      : EMPTY_SITE_CONTENT;

    cache = { at: Date.now(), value };
    return value;
  },
);
