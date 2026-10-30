/**
 * News helpers.
 *
 * The News section shows ONLY official East Pipes disclosures (its Saudi
 * Exchange / Tadawul announcements) — see src/lib/disclosures. The previous
 * sample articles were removed at EPIC's request (feedback V2, item 3): a
 * listed company must not publish contracts, results or dividends that it has
 * not officially disclosed.
 */
import type { DisclosureCategory, DisclosureLang } from "@/lib/disclosures/parse";

export const CATEGORY_LABELS: Record<DisclosureCategory, { en: string; ar: string }> = {
  "Financial Results": { en: "Financial Results", ar: "النتائج المالية" },
  Contracts: { en: "Contracts", ar: "العقود" },
  Dividends: { en: "Dividends", ar: "توزيعات الأرباح" },
  "General Assembly": { en: "General Assembly", ar: "الجمعية العامة" },
  "Investor Relations": { en: "Investor Relations", ar: "علاقات المستثمرين" },
  Corporate: { en: "Corporate", ar: "الشركة" },
};

export function categoryLabel(c: DisclosureCategory, lang: DisclosureLang): string {
  return CATEGORY_LABELS[c]?.[lang] ?? c;
}

/** "2026-06-12" -> "12 Jun 2026" (or Arabic month names). */
export function formatDisplayDate(iso: string, lang: DisclosureLang = "en"): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Official Saudi Exchange pages for East Pipes (ticker 1321). */
export const SAUDI_EXCHANGE = {
  profile:
    "https://www.saudiexchange.sa/wps/portal/saudiexchange/hidden/company-profile-main/?companySymbol=1321",
  announcements:
    "https://www.saudiexchange.sa/wps/portal/saudiexchange/newsandreports/issuer-news/issuer-announcements?locale=en",
};
